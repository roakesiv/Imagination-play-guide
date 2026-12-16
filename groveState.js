(() => {
  const trails = window.groveTrails;
  const key = 'islayQuest.amorGrove.v1';
  const empty = JSON.stringify({ version: 1, readyIds: [], activeVisitId: null, visits: [] });
  let lastSnapshot = empty;
  let persistent = true;
  let useLocks = !!window.navigator?.locks;

  function read() {
    if (persistent) {
      try {
        const raw = window.localStorage.getItem(key) ?? empty;
        const state = JSON.parse(raw);
        if (state.version !== 1 || !Array.isArray(state.visits) || !Array.isArray(state.readyIds)) {
          throw new Error('Unrecognized grove save');
        }
        lastSnapshot = raw;
        return state;
      } catch {
        // Keep the last readable visit, and preserve any unreadable save on disk.
        persistent = false;
      }
    }
    return JSON.parse(lastSnapshot);
  }

  async function change(edit) {
    function commit() {
      // Re-read inside the lock so another tab's confirmation or visit closure wins.
      const state = read();
      const result = edit(state);
      const snapshot = JSON.stringify(state);
      if (snapshot === lastSnapshot) return result;
      lastSnapshot = snapshot;
      if (persistent) {
        try {
          window.localStorage.setItem(key, snapshot);
        } catch {
          // The family can finish this visit in memory when storage is unavailable.
          persistent = false;
        }
      }
      return result;
    }
    if (useLocks && persistent) {
      try {
        return await window.navigator.locks.request(key, commit);
      } catch (error) {
        if (error.name !== 'SecurityError' && error.name !== 'InvalidStateError') throw error;
        useLocks = false;
      }
    }
    return commit();
  }

  function newId() {
    if (window.crypto.randomUUID) return window.crypto.randomUUID();
    const bytes = window.crypto.getRandomValues(new Uint8Array(16));
    return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
  }

  function activeVisit(state, id) {
    if (!id || state.activeVisitId !== id) return null;
    return state.visits.find(visit => visit.id === id && !visit.closed);
  }

  function setReady(activityId, ready) {
    return change(state => {
      const selected = state.readyIds.includes(activityId);
      if (ready && !selected) state.readyIds.push(activityId);
      if (!ready && selected) state.readyIds = state.readyIds.filter(id => id !== activityId);
    });
  }

  function startVisit() {
    return change(state => {
      const current = activeVisit(state, state.activeVisitId);
      if (current) return current.id;
      const id = newId();
      state.visits.push({ id, closed: false, resume: '#grove/' + id + '/welcome', attempts: [] });
      state.activeVisitId = id;
      return id;
    });
  }

  function setResume(visitId, hash) {
    return change(state => {
      const visit = activeVisit(state, visitId);
      if (visit && hash.startsWith('#grove/' + visit.id + '/')) visit.resume = hash;
    });
  }

  function journey(saved) {
    if (saved.journey && Object.hasOwn(trails.byId, saved.journey.placeId) &&
        Array.isArray(saved.journey.visited) && Array.isArray(saved.journey.walked)) {
      return { placeId: saved.journey.placeId, visited: [...saved.journey.visited], walked: [...saved.journey.walked] };
    }

    // Earlier saves record where the family played, but contain no trail history.
    let placeId = 'gate';
    const visited = new Set([placeId]);
    function locate(activityId) {
      const stop = trails.placeForActivity(activityId);
      if (stop) {
        placeId = stop;
        visited.add(stop);
      }
    }
    progress(saved, (_, attempt) => locate(attempt.activityId));
    const active = activeVisit(saved, saved.activeVisitId);
    const resume = active?.resume?.split('/') || [];
    if (resume[2] === 'activity') {
      const pending = active.attempts.find(attempt => attempt.id === resume[3] && !attempt.completed);
      if (pending) locate(pending.activityId);
    }
    return { placeId, visited: [...visited], walked: [] };
  }

  function move(saved, destination, expectedFrom) {
    const current = journey(saved);
    if (expectedFrom && expectedFrom !== current.placeId) return null;
    if (destination === current.placeId) {
      saved.journey = current;
      return [destination];
    }
    const route = trails.route(current.placeId, destination, progress(saved).landmarks);
    if (!route.length) return null;
    const walked = new Set(current.walked);
    for (let i = 1; i < route.length; i++) walked.add(trails.edge(route[i - 1], route[i]).id);
    saved.journey = { placeId: destination, visited: [...new Set([...current.visited, ...route])], walked: [...walked] };
    return route;
  }

  function travel(visitId, destination, expectedFrom) {
    return change(saved => {
      const visit = activeVisit(saved, visitId);
      if (!visit) return null;
      const route = move(saved, destination, expectedFrom);
      if (route) visit.resume = '#grove/' + visit.id + '/map';
      return route;
    });
  }

  function startAttempt(visitId, activityId, landmarkId) {
    return change(state => {
      const visit = activeVisit(state, visitId);
      if (!visit) return null;
      const destination = trails.placeForActivity(activityId);
      if (destination) move(state, destination);
      const id = newId();
      visit.attempts.push({ id, activityId, landmarkId, name: '', completed: false });
      visit.resume = '#grove/' + visit.id + '/activity/' + id;
      return id;
    });
  }

  function nameAttempt(visitId, attemptId, name) {
    return change(state => {
      const visit = activeVisit(state, visitId);
      const attempt = visit?.attempts.find(item => item.id === attemptId);
      if (attempt?.activityId === 'custom') attempt.name = name;
    });
  }

  function confirm(visitId, attemptId, name) {
    return change(state => {
      const visit = state.visits.find(item => item.id === visitId);
      const attempt = visit?.attempts.find(item => item.id === attemptId);
      if (!attempt) return false;
      if (attempt.completed) return true;
      if (!activeVisit(state, visitId)) return false;
      const destination = trails.placeForActivity(attempt.activityId);
      if (destination) move(state, destination);
      if (typeof name === 'string') attempt.name = name;
      attempt.name = attempt.name.trim();
      // An earlier preview may be completed after a later one via browser history.
      attempt.order = 1 + visit.attempts.filter(item => item.completed).length;
      attempt.completed = true;
      visit.resume = '#grove/' + visit.id + '/reward/' + attempt.id;
      return true;
    });
  }

  function finish(visitId) {
    return change(state => {
      const visit = activeVisit(state, visitId);
      if (!visit) return;
      visit.closed = true;
      state.activeVisitId = null;
    });
  }

  function progress(state, onCompletion) {
    let total = 0;
    const counts = Object.create(null);
    const landmarks = new Set();
    for (const visit of state.visits) {
      const completed = visit.attempts.filter(item => item.completed).sort((a, b) => a.order - b.order);
      for (const attempt of completed) {
        const first = !landmarks.has(attempt.landmarkId);
        landmarks.add(attempt.landmarkId);
        const count = (counts[attempt.activityId] || 0) + 1;
        counts[attempt.activityId] = count;
        total += 1;
        onCompletion?.(visit.id, attempt, first, count);
      }
    }
    return { total, counts, landmarks: Array.from(landmarks) };
  }

  // Visits are append-only. Older v1 saves start at visit zero without a rewrite.
  function quest(saved) {
    const history = saved.questHistory || [];
    const start = history.at(-1)?.endVisit ?? 0;
    const stories = window.groveCatalog.quests;
    const story = stories[history.length % stories.length];
    const { total, counts, landmarks } = progress({ visits: saved.visits.slice(start) });
    const remaining = story.tasks.filter(id => !counts[id]);
    const goal = 10;
    return {
      story, number: history.length + 1, gems: total, goal, landmarks, remaining,
      complete: total >= goal && remaining.length === 0
    };
  }

  function celebrate(number) {
    return change(saved => {
      const current = quest(saved);
      if (number !== current.number || !current.complete || saved.celebratedQuest === number) return false;
      saved.celebratedQuest = number;
      return true;
    });
  }

  function nextQuest(number) {
    return change(saved => {
      const current = quest(saved);
      if (number !== current.number || !current.complete) return false;
      const visit = activeVisit(saved, saved.activeVisitId);
      if (visit) visit.closed = true;
      saved.activeVisitId = null;
      saved.questHistory ??= [];
      saved.questHistory.push({
        title: current.story.title, gems: current.gems, endVisit: saved.visits.length
      });
      return true;
    });
  }

  function report(state, visitId) {
    const completions = [];
    const changes = [];
    progress(state, (id, attempt, first) => {
      if (id === visitId) {
        completions.push(attempt);
        if (first) changes.push(attempt.landmarkId);
      }
    });
    return { total: completions.length, completions, changes };
  }

  function reward(state, visitId, attemptId) {
    let result = null;
    progress(state, (id, attempt, first, count) => {
      if (id === visitId && attempt.id === attemptId) result = { first, count };
    });
    return result;
  }

  function suggestions(readyIds, defaultIds, allowedIds) {
    const allowed = new Set(allowedIds);
    const candidates = new Set([...readyIds, ...defaultIds]);
    return Array.from(candidates).filter(id => id !== 'custom' && allowed.has(id)).slice(0, 3);
  }

  window.groveState = {
    key, read, storageAvailable: () => persistent, setReady, startVisit, setResume,
    startAttempt, nameAttempt, confirm, finish, progress, quest, celebrate, nextQuest, report, reward, suggestions, journey, travel
  };
})();
