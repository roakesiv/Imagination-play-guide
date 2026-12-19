(() => {
  const { maps } = window.groveTrails;
  const grove = 'amor-grove';
  const catalog = window.groveCatalog;
  const { originalQuests } = catalog;
  const key = 'islayQuest.amorGrove.v1';
  const memoryKey = 'islayQuest.memories.v1';
  const backupKey = key + '.beforeQuestRuns';
  const mapBackupKey = key + '.beforeQuestMaps';
  const empty = JSON.stringify({ version: 2, readyIds: [], activeVisitId: null, activeRun: null, visits: [] });
  let lastSnapshot = empty;
  let legacyRaw = null;
  let persistent = true;
  let useLocks = !!window.navigator?.locks;

  const seasons = window.groveSeasons;
  const calendar = () => seasons.calendar(new Date());
  const side = window.createSideQuests({ change, newId, allAttempts, completeHoliday });
  const quick = window.createQuickState({ change, newId, completeCard, allAttempts });
  const winter = window.createWinterQuest?.({ change, newId, calendar, stamp });

  function snapshotRun(definition, startVisit, id, season) {
    const { title, intro, ending, tasks } = definition;
    return {
      id, startVisit, questId: definition.id, questVersion: definition.version,
      mapId: definition.mapId, seasonKey: season, goal: definition.goal,
      story: { title, intro, ending, tasks: [...tasks] }
    };
  }

  function nextDefinition(destination, previousId, replay = false) {
    const choices = catalog.quests.filter(story => story.mapId === destination);
    const index = choices.findIndex(story => story.id === previousId);
    if (replay) return choices[index];
    return choices[(index + 1) % choices.length];
  }

  function nextStory(saved, destination, seasonKey, replay = false) {
    if (!calendar().keys.includes(seasonKey) || !knownMap(destination)) return null;
    return seasons.story(nextDefinition(destination, saved.activeRun?.questId, replay), seasonKey);
  }

  function visitSeason(saved, visit) {
    if (!visit) return null;
    if (visit.runId === null) return visit.seasonKey ?? null;
    if (visit.runId) {
      if (saved.activeRun?.id === visit.runId) return saved.activeRun.seasonKey;
      return saved.questHistory?.find(item => item.run?.id === visit.runId)?.run.seasonKey ?? null;
    }
    // Pre-run visits use the original boundaries. Never relabel them with today's season.
    const index = saved.visits.findIndex(item => item.id === visit.id);
    if (index < 0) return null;
    const past = saved.questHistory?.find(item => item.endVisit > index);
    return (past ? past.run : saved.activeRun)?.seasonKey ?? 'winter-2026';
  }

  function legacyRun(saved) {
    const history = saved.questHistory ?? [];
    if (!saved.visits.length && !history.length) return null;
    // A closed visit can still have an unfinished quest. Advancement also
    // starts the next run before that run has a visit. v1 had no dates.
    const definition = originalQuests[history.length % 2];
    const start = history.at(-1)?.endVisit ?? 0;
    const id = 'legacy-' + saved.visits[0].id + '-' + (history.length + 1);
    return snapshotRun(definition, start, id, 'winter-2026');
  }

  const nonempty = value => typeof value === 'string' && value.length > 0;
  const positive = n => Number.isSafeInteger(n) && n > 0;
  const activity = id => nonempty(id) && Object.hasOwn(catalog.byId, id);
  const knownMap = id => nonempty(id) && Object.hasOwn(maps, id);
  const levelOrigin = id => ['map', 'stop', 'skills', 'world'].includes(id);
  const validStatus = value => ['seen', 'heard', 'unsure'].includes(value);
  const validNote = value => typeof value === 'string' && value.length <= 100;
  // In older saves every visit belonged to the Grove and only the run
  // boundary identified which adventure it belonged to.
  const visitMap = visit => visit?.mapId ?? grove;

  function mapId(saved) {
    return saved.activeRun?.mapId ?? visitMap(activeVisit(saved, saved.activeVisitId));
  }

  function validJourney(route, trails) {
    return route && Object.hasOwn(trails.byId, route.placeId) &&
      Array.isArray(route.visited) && route.visited.every(id => Object.hasOwn(trails.byId, id)) &&
      Array.isArray(route.walked) && route.walked.every(id => trails.edges.some(edge => edge.id === id));
  }

  function validRun(run, start, version) {
    const story = run?.story;
    return nonempty(run?.id) && run.startVisit === start && nonempty(run.questId) &&
      positive(run.questVersion) && knownMap(run.mapId) && (version === 3 || run.mapId === grove) &&
      nonempty(run.seasonKey) && positive(run.goal) &&
      nonempty(story?.title) && nonempty(story.intro) && nonempty(story.ending) &&
      Array.isArray(story.tasks) && story.tasks.length > 0 && story.tasks.every(activity) &&
      new Set(story.tasks).size === story.tasks.length;
  }

  // Keep saved observations readable if a future field guide retires a card.
  // Check the live catalog when starting a session, editing it or awarding credit.
  function validLevelAttempt(attempt) {
    if (attempt.levelId === undefined) return attempt.observations === undefined;
    const cards = attempt.observations;
    return nonempty(attempt.levelId) && positive(attempt.levelVersion) &&
      nonempty(attempt.challengeId) && levelOrigin(attempt.origin) &&
      nonempty(attempt.skillId) && !attempt.guided &&
      // An open V5.3.1 tab can confirm an attempt without this display flag.
      // Actual credit still comes from the completed activity and run boundary.
      (attempt.goalCredit === undefined || typeof attempt.goalCredit === 'boolean') &&
      Array.isArray(cards) && cards.every(item => nonempty(item?.cardId) &&
        validStatus(item.status) && validNote(item.note)) &&
      new Set(cards.map(item => item.cardId)).size === cards.length;
  }

  // A project may outlive its original guide, visit, map and adventure.
  // Validate the shape here and match the live guide only when editing.
  function validProject(project) {
    return nonempty(project?.id) && nonempty(project.visitId) && nonempty(project.levelId) &&
      positive(project.levelVersion) && nonempty(project.projectId) && knownMap(project.mapId) &&
      (project.runId === null || nonempty(project.runId)) && nonempty(project.skillId) &&
      levelOrigin(project.origin) && Array.isArray(project.checked) && project.checked.every(nonempty) &&
      new Set(project.checked).size === project.checked.length;
  }

  // Older tabs count every completed visit.attempts entry toward the quest.
  // Keep late family-only completions separate so those tabs cannot advance it.
  function allAttempts(visit) {
    return visit.familyAttempts ? visit.attempts.concat(visit.familyAttempts) : visit.attempts;
  }

  function validSave(saved) {
    if (![2, 3].includes(saved.version) || !Array.isArray(saved.readyIds) || !saved.readyIds.every(activity) ||
        !Array.isArray(saved.visits)) return false;
    const history = saved.questHistory ?? [];
    if (!Array.isArray(history)) return false;
    if (saved.celebratedQuest != null &&
        (!positive(saved.celebratedQuest) || saved.celebratedQuest > history.length + 1)) return false;
    if (saved.journey != null && !validJourney(saved.journey, maps[grove])) return false;
    if (saved.journeys != null) {
      if (saved.version !== 3 || typeof saved.journeys !== 'object' || Array.isArray(saved.journeys)) return false;
      for (const [id, route] of Object.entries(saved.journeys)) {
        if (id === grove || !knownMap(id) || !validJourney(route, maps[id])) return false;
      }
    }
    // Free visits precede the first quest. The first run begins at its
    // own visit, so earlier unassigned gems stay in the family total.
    let start = 0;
    if (saved.version === 3) {
      while (saved.visits[start]?.runId === null) start++;
    }
    const freeVisits = start;
    for (const item of history) {
      if (!nonempty(item?.title) || !positive(item.gems) || !positive(item.endVisit) ||
          item.endVisit <= start || item.endVisit > saved.visits.length) return false;
      if (item.run && !validRun(item.run, start, saved.version)) return false;
      start = item.endVisit;
    }
    const visits = new Set();
    const attempts = new Set();
    let past = 0;
    for (const [index, visit] of saved.visits.entries()) {
      if (!nonempty(visit?.id) || visits.has(visit.id) || !Array.isArray(visit.attempts) ||
          visit.closed !== (visit.id !== saved.activeVisitId) ||
          (!visit.closed && ((saved.activeRun && index < start) || index !== saved.visits.length - 1)) ||
          (visit.resume != null && (!nonempty(visit.resume) || !visit.resume.startsWith('#grove/' + visit.id + '/')))) return false;
      if (visit.mapId !== undefined && !knownMap(visit.mapId)) return false;
      if (visit.mapId !== undefined && visit.runId === undefined) return false;
      if (visit.runId !== undefined && visit.mapId === undefined) return false;
      if (history[past]?.endVisit === index) past++;
      if (index >= freeVisits) {
        const run = past < history.length ? history[past].run : saved.activeRun;
        if (visitMap(visit) !== (run?.mapId ?? grove) ||
            (visit.runId !== undefined && visit.runId !== run?.id)) return false;
      }
      visits.add(visit.id);
      if (visit.familyAttempts !== undefined && (!Array.isArray(visit.familyAttempts) ||
          index < freeVisits || !visit.familyAttempts.every(item => item?.project?.credit === 'family'))) return false;
      for (const attempt of allAttempts(visit)) {
        if (!nonempty(attempt?.id) || attempts.has(attempt.id) || !activity(attempt.activityId) ||
            !nonempty(attempt.landmarkId) || typeof attempt.completed !== 'boolean' ||
            (attempt.skillId !== undefined && !nonempty(attempt.skillId)) ||
            (attempt.guided !== undefined && typeof attempt.guided !== 'boolean') ||
            !validLevelAttempt(attempt) ||
            (attempt.name != null && typeof attempt.name !== 'string') ||
            (attempt.memoryId !== undefined && (!nonempty(attempt.memoryId) || attempt.activityId !== 'custom')) ||
            (attempt.order != null && !positive(attempt.order))) return false;
        if (attempt.holidayId !== undefined && (!nonempty(attempt.holidayId) || !nonempty(attempt.holidayTitle) ||
            !attempt.completed || attempt.project || attempt.levelId || attempt.guided || attempt.memoryId)) return false;
        if (attempt.quickId !== undefined && (!nonempty(attempt.quickId) || !nonempty(attempt.quickTitle) ||
            attempt.quickTitle.length > 150 || !attempt.completed || attempt.project || attempt.levelId ||
            attempt.guided || attempt.memoryId || (attempt.holidayId && (attempt.quickId !== 'chain' ||
            attempt.holidayId !== 'wish-chain')))) return false;
        if (attempt.project !== undefined) {
          const project = attempt.project;
          const family = index < freeVisits || visit.familyAttempts?.includes(attempt);
          if (!validProject(project) || !nonempty(project.title) || !attempt.completed || !positive(attempt.order) ||
              project.id !== attempt.id || project.visitId !== visit.id || project.skillId !== attempt.skillId ||
              project.credit !== (family ? 'family' : 'quest') || typeof attempt.goalCredit !== 'boolean' ||
              (family && attempt.goalCredit) || attempt.levelId !== undefined || attempt.guided) return false;
        }
        attempts.add(attempt.id);
      }
    }
    if (saved.projects !== undefined) {
      if (!Array.isArray(saved.projects)) return false;
      const drafts = new Set();
      for (const project of saved.projects) {
        if (!validProject(project) || !visits.has(project.visitId) || attempts.has(project.id)) return false;
        const key = JSON.stringify([project.levelId, project.projectId]);
        if (drafts.has(key)) return false;
        drafts.add(key);
        attempts.add(project.id);
      }
    }
    if (saved.activeVisitId != null && !visits.has(saved.activeVisitId)) return false;
    if (winter && !winter.valid(saved, visits, attempts)) return false;
    if (!quick.valid(saved) || !side.valid(saved)) return false;
    return saved.activeRun === null ? saved.visits.length === freeVisits : validRun(saved.activeRun, start, saved.version);
  }

  function read() {
    if (persistent) {
      try {
        const raw = window.localStorage.getItem(key) ?? empty;
        const saved = JSON.parse(raw);
        const legacy = saved.version === 1;
        const state = legacy ? { ...saved, version: 2, activeRun: legacyRun(saved) } : saved;
        if (!validSave(state)) throw new Error('Unrecognized grove save');
        legacyRaw = legacy ? raw : null;
        lastSnapshot = legacy ? JSON.stringify(state) : raw;
        return state;
      } catch {
        // Keep the last readable visit, and preserve any unreadable save on disk.
        persistent = false;
      }
    }
    return JSON.parse(lastSnapshot);
  }

  function preserveOriginal(name, raw) {
    const backup = window.localStorage.getItem(name);
    if (backup == null) window.localStorage.setItem(name, raw);
    else if (backup !== raw) throw new Error('Different grove backup already present');
  }

  // Share one lock so editing a memory and starting play from it cannot race.
  async function locked(commit) {
    if (useLocks) {
      try {
        return await window.navigator.locks.request(key, commit);
      } catch (error) {
        if (error.name !== 'SecurityError' && error.name !== 'InvalidStateError') throw error;
        useLocks = false;
      }
    }
    return commit();
  }

  function change(edit, { requireStorage = false } = {}) {
    return locked(() => {
      // Re-read inside the lock so another tab's confirmation or visit closure wins.
      const state = read();
      if (requireStorage && !persistent) return false;
      const version = state.version;
      const original = lastSnapshot;
      const result = edit(state);
      if (requireStorage && !result) return false;
      const snapshot = JSON.stringify(state);
      if (snapshot === lastSnapshot && (legacyRaw === null || result === false || result === null)) return result;
      if (!validSave(state)) throw new Error('Invalid grove update');
      if (persistent) {
        try {
          if (legacyRaw !== null) preserveOriginal(backupKey, legacyRaw);
          else if (version === 2 && state.version === 3 && original !== empty) preserveOriginal(mapBackupKey, original);
          window.localStorage.setItem(key, snapshot);
        } catch {
          // A parent reset must either persist in full or leave play alone.
          if (requireStorage) return false;
          // The family can finish this visit in memory when storage is unavailable.
          persistent = false;
        }
      }
      lastSnapshot = snapshot;
      legacyRaw = null;
      return result;
    });
  }

  // Plain reads only project the upgrade. Entering the Grove or editing a
  // visit commits it under the same lock as confirmations and advancement.
  function migrate() {
    return change(() => {});
  }

  function newId() {
    if (window.crypto.randomUUID) return window.crypto.randomUUID();
    const bytes = window.crypto.getRandomValues(new Uint8Array(16));
    return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
  }

  // Memories can start away from the app. Keep them out of quest saves,
  // migration backups and creature exports. Never overwrite unreadable data.
  function validMemory(item) {
    return nonempty(item?.id) && positive(item.revision) &&
      (item.visitId === null || nonempty(item.visitId)) &&
      nonempty(item.title) && item.title.trim().length > 0 && item.title.length <= 100 &&
      !/[\r\n]/.test(item.title) && typeof item.words === 'string' && item.words.length <= 400;
  }

  function memoryList() {
    try {
      const items = JSON.parse(window.localStorage.getItem(memoryKey) ?? '[]');
      if (Array.isArray(items) && items.every(validMemory) &&
          new Set(items.map(item => item.id)).size === items.length) return items;
    } catch {
      // Storage may be blocked. Play and the original data remain independent.
    }
    return null;
  }

  function sameMemory(item, previous) {
    return item && previous && item.id === previous.id && item.revision === previous.revision &&
      item.visitId === previous.visitId && item.title === previous.title && item.words === previous.words;
  }

  function writeMemories(items) {
    try {
      window.localStorage.setItem(memoryKey, JSON.stringify(items));
      return true;
    } catch {
      // Keep the editor open with the unsaved words available to copy or retry.
      return false;
    }
  }

  function saveMemory({ title, words, visitId }, previous = null) {
    return locked(() => {
      const items = memoryList();
      if (!items) return null;
      const index = items.findIndex(item => sameMemory(item, previous));
      if (previous) {
        if (index < 0 || visitId !== previous.visitId) return null;
      } else if (visitId !== null && !findVisit(read(), visitId)?.closed) return null;
      const item = { id: previous?.id ?? newId(), revision: (previous?.revision ?? 0) + 1,
        title, words, visitId };
      if (!validMemory(item)) return null;
      if (previous) items[index] = item;
      else items.unshift(item);
      return writeMemories(items) ? item : null;
    });
  }

  function removeMemory(previous) {
    return locked(() => {
      const items = memoryList();
      if (!items) return false;
      const index = items.findIndex(item => sameMemory(item, previous));
      if (index < 0) return false;
      items.splice(index, 1);
      return writeMemories(items);
    });
  }

  function findVisit(saved, id) {
    return saved.visits.find(v => v.id === id) || winter?.findVisit(saved, id);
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

  function openVisit(state, target, freePlay, seasonKey = calendar().current) {
    if (!knownMap(target) || (state.activeRun && target !== state.activeRun.mapId)) return null;
    const current = activeVisit(state, state.activeVisitId);
    if (current && visitMap(current) === target && (state.activeRun || freePlay)) return current;
    if (!state.activeRun && !freePlay) {
      const definition = nextStory(state, target, seasonKey);
      if (!definition) return null;
      state.activeRun = snapshotRun(definition, state.visits.length, newId(), seasonKey);
    }
    // Close an earlier free visit without moving its attempts into this quest.
    if (current) current.closed = true;
    if (!state.activeRun || target !== grove) state.version = 3;
    const id = newId();
    const visit = { id, mapId: target, runId: state.activeRun?.id ?? null,
      closed: false, resume: '#grove/' + id + '/welcome', attempts: [] };
    if (!state.activeRun) visit.seasonKey = calendar().keys.includes(seasonKey) ? seasonKey : calendar().current;
    state.visits.push(visit);
    state.activeVisitId = id;
    return visit;
  }

  function startVisit(destination, { freePlay = false, seasonKey, expectedRunId } = {}) {
    return change(state => {
      if (expectedRunId !== undefined && (state.activeRun?.id ?? null) !== expectedRunId) return null;
      return openVisit(state, destination ?? mapId(state), freePlay, seasonKey)?.id ?? null;
    });
  }

  function setResume(visitId, hash) {
    return change(state => {
      const visit = activeVisit(state, visitId);
      if (visit && hash.startsWith('#grove/' + visit.id + '/')) visit.resume = hash;
    });
  }

  function journey(saved, target = mapId(saved)) {
    if (!knownMap(target)) return null;
    const trails = maps[target];
    const route = target === grove ? saved.journey : saved.journeys?.[target];
    if (route) return { placeId: route.placeId, visited: [...route.visited], walked: [...route.walked] };

    // Earlier saves record where the family played, but contain no trail history.
    let placeId = trails.start;
    const visited = new Set([placeId]);
    function locate(activityId) {
      const stop = trails.placeForActivity(activityId);
      if (stop) {
        placeId = stop;
        visited.add(stop);
      }
    }
    progress(saved, (_, attempt) => locate(attempt.activityId), target);
    const active = activeVisit(saved, saved.activeVisitId);
    const resume = active?.resume?.split('/') || [];
    if (visitMap(active) === target && resume[2] === 'activity') {
      const pending = active.attempts.find(attempt => attempt.id === resume[3] && !attempt.completed);
      if (pending) locate(pending.activityId);
    }
    return { placeId, visited: [...visited], walked: [] };
  }

  function move(saved, destination, expectedFrom) {
    const target = mapId(saved);
    const trails = maps[target];
    const current = journey(saved, target);
    if (expectedFrom && expectedFrom !== current.placeId) return null;
    const route = trails.route(current.placeId, destination, progress(saved).landmarks);
    if (!route.length) return null;
    const walked = new Set(current.walked);
    for (let i = 1; i < route.length; i++) walked.add(trails.edge(route[i - 1], route[i]).id);
    const updated = { placeId: destination, visited: [...new Set([...current.visited, ...route])], walked: [...walked] };
    if (target === grove) saved.journey = updated;
    else (saved.journeys ??= {})[target] = updated;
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

  function openAttempt(state, visit, activityId, details, pending) {
    const attempt = pending || {
      id: newId(), activityId, landmarkId: catalog.byId[activityId].landmark.id,
      name: '', completed: false, ...details
    };
    const destination = maps[visitMap(visit)].placeForActivity(attempt.activityId);
    if (destination) move(state, destination);
    if (!pending) visit.attempts.push(attempt);
    visit.resume = '#grove/' + visit.id + '/activity/' + attempt.id;
    return attempt.id;
  }

  function startAttempt(visitId, activityId, landmarkId, skillId, guided = false) {
    return change(state => {
      const visit = activeVisit(state, visitId);
      if (!visit || !activity(activityId) || catalog.byId[activityId].landmark.id !== landmarkId) return null;
      const pending = guided && visit.attempts.find(item => item.guided && !item.completed && item.activityId === activityId);
      const details = {};
      if (skillId) details.skillId = skillId;
      if (guided) details.guided = true;
      return openAttempt(state, visit, activityId, details, pending);
    });
  }

  function memoryStatus(saved, memory) {
    const visit = activeVisit(saved, saved.activeVisitId);
    const pending = visit?.attempts.find(item => item.memoryId === memory.id && !item.completed);
    const [, , step, id] = visit?.resume?.split('/') ?? [];
    const blocked = (step === 'activity' && id !== pending?.id &&
      visit.attempts.some(item => item.id === id && !item.completed)) ||
      (step === 'project' && saved.projects?.some(item => item.id === id));
    return { pending, blocked: !!blocked };
  }

  // Choosing a saved idea opens a normal custom card on today's map. Only
  // confirmation can give credit. The original visit and words stay separate.
  function playMemory(memory, expected, seasonKey) {
    return change(saved => {
      if (!memoryList()?.some(item => sameMemory(item, memory)) ||
          saved.activeRun?.id !== expected.activeRun?.id ||
          saved.activeVisitId !== expected.activeVisitId || saved.visits.length !== expected.visits.length) return null;
      const current = saved.visits.at(-1);
      const before = expected.visits.at(-1);
      if (current?.resume !== before?.resume || current?.attempts.length !== before?.attempts.length) return null;
      const { pending, blocked } = memoryStatus(saved, memory);
      // A second tab can finish this card and return to the very same map URL.
      if (blocked || pending?.id !== memoryStatus(expected, memory).pending?.id) return null;
      const visit = openVisit(saved, mapId(saved), true, seasonKey);
      if (!visit) return null;
      const attemptId = openAttempt(saved, visit, 'custom', { memoryId: memory.id, name: memory.title }, pending);
      return { visitId: visit.id, attemptId };
    });
  }

  // Opening the visit and choosing the attempt share a lock. Another tab might
  // have started or advanced a quest while the invitation was on screen.
  function startLevel(target, levelId, challengeId, origin, expectedRunId, seasonKey) {
    return change(state => {
      if ((state.activeRun?.id ?? null) !== expectedRunId || !levelOrigin(origin)) return null;
      const level = catalog.levels.find(item => item.view === 'discovery' &&
        item.id === levelId && item.mapIds.includes(target));
      const challenge = level?.challenges.find(item => item.id === challengeId);
      if (!challenge || !activity(challenge.activityId) || !level.actions.includes(challenge.activityId)) return null;
      const visit = openVisit(state, target, true, seasonKey);
      if (!visit) return null;
      const pending = visit.attempts.find(item => item.levelId === levelId && !item.completed);
      const attemptId = openAttempt(state, visit, challenge.activityId, {
        levelId, levelVersion: level.version, challengeId, origin, skillId: level.skillId, observations: []
      }, pending);
      return { visitId: visit.id, attemptId };
    });
  }

  function levelFor(visit, attempt) {
    return catalog.levels.find(item => item.view === 'discovery' &&
      item.id === attempt.levelId && item.version === attempt.levelVersion &&
      item.skillId === attempt.skillId && item.mapIds.includes(visitMap(visit)));
  }

  function changeChallenge(visitId, attemptId, challengeId) {
    return change(state => {
      const visit = activeVisit(state, visitId);
      const attempt = visit?.attempts.find(item => item.id === attemptId);
      if (!attempt?.levelId || attempt.completed) return false;
      const level = levelFor(visit, attempt);
      const next = level?.challenges.find(item => item.id === challengeId);
      if (!next || !activity(next.activityId) || !level.actions.includes(next.activityId)) return false;
      attempt.challengeId = next.id;
      attempt.activityId = next.activityId;
      attempt.landmarkId = catalog.byId[next.activityId].landmark.id;
      return true;
    });
  }

  function observe(visitId, attemptId, cardId, status, note = '') {
    return change(state => {
      const visit = activeVisit(state, visitId);
      const attempt = visit?.attempts.find(item => item.id === attemptId);
      if (!attempt?.levelId || attempt.completed || !validNote(note) ||
          (status !== null && !validStatus(status)) ||
          !levelFor(visit, attempt)?.cards.some(card => card.id === cardId)) return false;
      const items = attempt.observations;
      const index = items.findIndex(item => item.cardId === cardId);
      if (status === null) {
        if (index >= 0) items.splice(index, 1);
      } else {
        items[index < 0 ? items.length : index] = { cardId, status, note };
      }
      return true;
    });
  }

  function projectStatus(saved, levelId, projectId) {
    const matches = project => project && project.levelId === levelId && project.projectId === projectId;
    const draft = saved.projects?.find(matches) ?? null;
    let first = null;
    let latest = null;
    let count = 0;
    for (const visit of saved.visits) {
      for (const attempt of allAttempts(visit)) {
        if (!attempt.completed || !matches(attempt.project)) continue;
        count++;
        if (!first || (first.visitId === visit.id && first.attempt.order > attempt.order)) {
          first = { visitId: visit.id, attempt };
        }
        if (latest?.visitId !== visit.id || latest.attempt.order < attempt.order) {
          latest = { visitId: visit.id, attempt };
        }
      }
    }
    return { draft, latest, count, firstId: first?.attempt.id ?? null };
  }

  function projectLevel(target, levelId, skillId) {
    return catalog.levels.find(level => level.view === 'project' && level.id === levelId &&
      level.mapIds.includes(target) && level.skillIds.includes(skillId));
  }

  function projectFor(visit, draft) {
    if (!visit || draft?.visitId !== visit.id) return null;
    const level = projectLevel(visitMap(visit), draft.levelId, draft.skillId);
    if (level?.version !== draft.levelVersion) return null;
    return level.projects.find(item => item.id === draft.projectId && activity(item.activityId));
  }

  function startProject(target, levelId, projectId, skillId, origin, expectedRunId, previousId = null, seasonKey) {
    return change(state => {
      if ((state.activeRun?.id ?? null) !== expectedRunId || !levelOrigin(origin)) return null;
      const level = projectLevel(target, levelId, skillId);
      const project = level?.projects.find(item => item.id === projectId);
      if (!project || !activity(project.activityId)) return null;
      const { draft, latest } = projectStatus(state, levelId, projectId);
      // A new copy after completion requires an explicit replay of that result.
      // Concurrent replays of the same result share the newly opened project.
      if ((!draft || previousId !== null) && previousId !== (latest?.attempt.id ?? null)) return null;
      if (draft && (draft.levelVersion !== level.version || !level.skillIds.includes(draft.skillId))) return null;
      const visit = openVisit(state, target, true, seasonKey);
      if (!visit) return null;
      const current = draft ?? {
        id: newId(), levelId, levelVersion: level.version, projectId, runId: expectedRunId,
        mapId: target, skillId, origin, checked: []
      };
      if (!draft) (state.projects ??= []).push(current);
      current.visitId = visit.id;
      const destination = maps[target].placeForActivity(project.activityId);
      if (destination) move(state, destination);
      visit.resume = '#grove/' + visit.id + '/project/' + current.id;
      return { visitId: visit.id, attemptId: current.id };
    });
  }

  function setProjectStep(visitId, attemptId, stepId, checked) {
    return change(state => {
      const visit = activeVisit(state, visitId);
      const draft = state.projects?.find(item => item.id === attemptId);
      const project = projectFor(visit, draft);
      if (typeof checked !== 'boolean' || !project?.steps.some(step => step.id === stepId)) return false;
      const index = draft.checked.indexOf(stepId);
      if (checked && index < 0) draft.checked.push(stepId);
      if (!checked && index >= 0) draft.checked.splice(index, 1);
      return true;
    });
  }

  function finishProject(visitId, attemptId, expectedRunId, credit) {
    return change(state => {
      const visit = activeVisit(state, visitId);
      const runId = state.activeRun?.id ?? null;
      if (!visit || runId !== expectedRunId) return false;
      const draft = state.projects?.find(item => item.id === attemptId);
      const finished = !draft && allAttempts(visit).find(item => item.id === attemptId)?.project;
      if (!draft && !finished) return false;
      // Only a project crossing into a different adventure needs a choice.
      const normal = runId === null ? 'family' : 'quest';
      if (runId && (draft || finished).runId !== runId) {
        if (credit !== 'family' && credit !== 'quest') return false;
      } else if (credit !== undefined && credit !== normal) return false;
      const assignment = credit ?? normal;
      if (finished) return finished.credit === assignment;
      const project = projectFor(visit, draft);
      if (!project) return false;
      const { activityId, title } = project;
      const attempt = {
        id: draft.id, activityId, landmarkId: catalog.byId[activityId].landmark.id,
        skillId: draft.skillId, project: { ...draft, title, credit: assignment },
        goalCredit: assignment === 'quest' && quest(state).remaining.includes(activityId)
      };
      if (runId && assignment === 'family') (visit.familyAttempts ??= []).push(attempt);
      else visit.attempts.push(attempt);
      state.projects.splice(state.projects.indexOf(draft), 1);
      return completeAttempt(state, visit, attempt);
    });
  }

  function nameAttempt(visitId, attemptId, name, expectedCompleted) {
    return change(state => {
      const visit = activeVisit(state, visitId);
      const attempt = visit?.attempts.find(item => item.id === attemptId);
      if (attempt?.activityId !== 'custom' ||
          (expectedCompleted !== undefined && attempt.completed !== expectedCompleted)) return false;
      attempt.name = name;
    });
  }

  function confirm(visitId, attemptId, name, activityId) {
    return change(state => {
      const visit = state.visits.find(item => item.id === visitId);
      const attempt = visit?.attempts.find(item => item.id === attemptId);
      if (!attempt) return false;
      if (attempt.levelId) {
        if (!activity(activityId) || !levelFor(visit, attempt)?.actions.includes(activityId)) return false;
      } else if (activityId !== undefined) return false;
      if (attempt.completed) return true;
      if (!activeVisit(state, visitId)) return false;
      if (attempt.levelId) {
        // The challenge suggests an action. Only the family's explicit choice
        // determines the landmark and any newly satisfied task in this run.
        attempt.activityId = activityId;
        attempt.landmarkId = catalog.byId[activityId].landmark.id;
        attempt.goalCredit = !!state.activeRun && quest(state).remaining.includes(activityId);
      }
      return completeAttempt(state, visit, attempt, name);
    });
  }

  function completeHoliday(saved, game) {
    return completeCard(saved, game.activityId, { holidayId: game.id, holidayTitle: game.title });
  }

  // Finish a short game in a single mutation, preserving a card or project
  // the family was already in the middle of.
  function completeCard(saved, activityId, details) {
    const visit = openVisit(saved, mapId(saved), true);
    if (!visit) return null;
    const previous = visit.resume;
    const attempt = { id: newId(), activityId, landmarkId: catalog.byId[activityId].landmark.id, ...details };
    visit.attempts.push(attempt);
    completeAttempt(saved, visit, attempt);
    if (previous && /\/(activity|project)\//.test(previous)) visit.resume = previous;
    return { visitId: visit.id, attemptId: attempt.id };
  }

  function completeAttempt(state, visit, attempt, name) {
    const destination = maps[visitMap(visit)].placeForActivity(attempt.activityId);
    if (destination) move(state, destination);
    if (typeof name === 'string') attempt.name = name;
    if (!attempt.memoryId || !attempt.name?.trim()) attempt.name = (attempt.name ?? '').trim();
    stamp(state, visit, attempt);
    visit.resume = '#grove/' + visit.id + '/reward/' + attempt.id;
    return true;
  }

  function stamp(saved, visit, attempt) {
    // An earlier preview may be completed after a later one via browser history.
    attempt.order = 1 + allAttempts(visit).filter(item => item.completed).length;
    attempt.completed = true;
    side.record(saved, attempt);
  }

  function finish(visitId) {
    return change(state => {
      const visit = activeVisit(state, visitId);
      if (!visit) return;
      visit.closed = true;
      state.activeVisitId = null;
    });
  }

  function progress(state, onCompletion, target = mapId(state), includeFamily = true) {
    // The family shares gems. Guided sparks never change a classic quest's goals or map.
    let total = includeFamily && winter ? winter.gems(state) : 0;
    const counts = Object.create(null);
    const landmarks = new Set();
    for (const visit of state.visits) {
      const completed = visit.attempts.filter(item => item.completed);
      // Older tabs number ordinary completions without counting family-only
      // entries. Those entries always know their position in the full report.
      completed.sort((a, b) => a.order - b.order);
      if (includeFamily && visit.familyAttempts) {
        for (const item of visit.familyAttempts) {
          if (item.completed) completed.splice(item.order - 1, 0, item);
        }
      }
      total += completed.length;
      // One family total, with discovery order and scenery local to the map.
      if (visitMap(visit) !== target) continue;
      for (const attempt of completed) {
        const first = !landmarks.has(attempt.landmarkId);
        landmarks.add(attempt.landmarkId);
        const count = (counts[attempt.activityId] || 0) + 1;
        counts[attempt.activityId] = count;
        onCompletion?.(visit.id, attempt, first, count);
      }
    }
    return { total, counts, landmarks: Array.from(landmarks) };
  }

  // Preview the first adventure without opening a quest or writing a visit.
  // Each task is one fixed qualifying activity ID in both original recipes.
  function quest(saved, target = mapId(saved), selection) {
    if (!knownMap(target)) return null;
    const active = saved.version === 1 ? legacyRun(saved) : saved.activeRun;
    const run = active?.mapId === target ? active : null;
    const dates = calendar();
    const seasonKey = run?.seasonKey ?? (dates.keys.includes(selection) ? selection : dates.current);
    const story = run ? run.story : seasons.story(nextDefinition(target), seasonKey);
    if (!story) return null;
    const goal = run ? run.goal : story.goal;
    const visits = run ? saved.visits.slice(run.startVisit).filter(visit =>
      visitMap(visit) === target && (visit.runId === undefined || visit.runId === run.id)) : [];
    const { total, counts, landmarks } = progress({ visits }, undefined, target, false);
    const remaining = story.tasks.filter(id => !counts[id]);
    return {
      story, seasonKey, mapId: target, runId: run?.id ?? null, number: (saved.questHistory?.length ?? 0) + 1,
      gems: total, goal, landmarks, remaining,
      complete: total >= goal && remaining.length === 0
    };
  }

  function canAdvance(current, number, runId) {
    return current.complete && current.number === number && current.runId === runId;
  }

  function celebrate(number, runId = read().activeRun?.id) {
    return change(saved => {
      const current = quest(saved);
      if (!canAdvance(current, number, runId) || saved.celebratedQuest === number) return false;
      saved.celebratedQuest = number;
      return true;
    });
  }

  function archiveQuest(saved, current, restarted = false) {
    const visit = activeVisit(saved, saved.activeVisitId);
    if (visit) visit.closed = true;
    saved.activeVisitId = null;
    (saved.questHistory ??= []).push({
      title: current.story.title, gems: current.gems, endVisit: saved.visits.length, run: saved.activeRun,
      ...(restarted ? { restarted: true } : {})
    });
    return visit;
  }

  function restartAdventure(saved) {
    const current = quest(saved);
    if (!current.runId || !current.gems) return false;
    const previous = archiveQuest(saved, current, true);
    saved.activeRun = { ...saved.activeRun, id: newId(), startVisit: saved.visits.length };
    if (!previous) return true;

    // Completed plays belong to their original visit. Keep unfinished cards,
    // wildlife notes and a resumed project's steps accessible in the new one.
    const pending = previous.attempts.filter(item => !item.completed);
    const [, , step, id] = previous.resume?.split('/') ?? [];
    const project = step === 'project' && saved.projects?.find(item =>
      item.visitId === previous.id && item.id === id);
    if (pending.length || project) {
      const next = openVisit(saved, current.mapId, false);
      previous.attempts = previous.attempts.filter(item => item.completed);
      next.attempts = pending;
      if (project) project.visitId = next.id;
      if (project || (step === 'activity' && pending.some(item => item.id === id))) {
        next.resume = previous.resume.replace('#grove/' + previous.id + '/', '#grove/' + next.id + '/');
      }
    }
    return true;
  }

  function restartQuest(target, expected) {
    // Compare the exact progress the adult reviewed, inside the same lock
    // as a child's latest completion. Never apply an old confirmation.
    const reviewed = JSON.stringify(expected);
    return change(saved => {
      if (JSON.stringify(saved) !== reviewed) return false;
      if (target === 'winter') return winter.restart(saved);
      if (target === 'classic') return restartAdventure(saved);
      const round = side.current(saved, target);
      if (!round?.count) return false;
      // An unfinished round has earned no star. A completed one retains it.
      saved.sideQuests[target] = { id: newId(), round: round.round + Number(round.complete), entries: [] };
      return true;
    }, { requireStorage: true });
  }

  function nextQuest(number, runId = read().activeRun?.id, destination = grove,
    { seasonKey = calendar().current, replay = false } = {}) {
    return change(saved => {
      const current = quest(saved);
      if (!canAdvance(current, number, runId) || !knownMap(destination)) return false;
      if (typeof replay !== 'boolean' || (replay && destination !== saved.activeRun.mapId)) return false;
      const definition = nextStory(saved, destination, seasonKey, replay);
      if (!definition) return false;
      archiveQuest(saved, current);
      if (destination !== grove) saved.version = 3;
      saved.activeRun = snapshotRun(definition, saved.visits.length, newId(), seasonKey);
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
    }, visitMap(state.visits.find(visit => visit.id === visitId)));
    return { total: completions.length, completions, changes };
  }

  // The end of each archived quest is exclusive. Free visits before the
  // first quest and closed visits in an unfinished quest also have reports.
  function closedVisits(saved) {
    const history = saved.questHistory ?? [];
    const active = saved.version === 1 ? legacyRun(saved) : saved.activeRun;
    const reports = new Map();
    const destinations = new Set();
    let past = 0;
    for (const [index, visit] of saved.visits.entries()) {
      if (!visit.closed) continue;
      if (history[past]?.endVisit === index) past++;
      const archive = history[past];
      const run = archive ? archive.run : active;
      const free = visit.runId === null;
      const mapId = visitMap(visit);
      destinations.add(mapId);
      reports.set(visit.id, {
        id: visit.id, number: index + 1, mapId,
        seasonKey: free ? visit.seasonKey ?? null : run?.seasonKey ?? 'winter-2026',
        storyTitle: free ? null : archive?.title ?? run.story.title,
        completions: [], changes: []
      });
    }
    // Reuse the report's award ordering and first discoveries in one pass
    // per map, rather than scanning the whole save for every visit.
    for (const destination of destinations) {
      progress(saved, (id, attempt, first) => {
        const entry = reports.get(id);
        if (!entry) return;
        entry.completions.push(attempt);
        if (first) entry.changes.push(attempt.landmarkId);
      }, destination);
    }
    const regular = Array.from(reports.values());
    return (winter ? winter.reports(saved, regular) : regular).reverse();
  }

  function reward(state, visitId, attemptId) {
    let result = null;
    progress(state, (id, attempt, first, count) => {
      if (id === visitId && attempt.id === attemptId) result = { first, count };
    }, visitMap(state.visits.find(visit => visit.id === visitId)));
    return result;
  }

  function suggestions(readyIds, defaultIds, allowedIds) {
    const allowed = new Set(allowedIds);
    const candidates = new Set([...readyIds, ...defaultIds]);
    return Array.from(candidates).filter(id => id !== 'custom' && allowed.has(id)).slice(0, 3);
  }

  window.groveState = {
    winter, side, quick, findVisit,
    memoryKey, readMemories: () => memoryList() ?? [], memoriesAvailable: () => memoryList() !== null,
    saveMemory, removeMemory, memoryStatus, playMemory,
    key, backupKey, mapBackupKey, read, migrate, mapId, needsMigration: () => persistent && legacyRaw !== null,
    storageAvailable: () => persistent, setReady, startVisit, setResume,
    startAttempt, startLevel, changeChallenge, observe, nameAttempt, confirm, finish, progress, quest, celebrate,
    projectStatus, startProject, setProjectStep, finishProject, allAttempts,
    calendar, nextStory, visitSeason, nextQuest, restartQuest, report, closedVisits, reward, suggestions, journey, travel
  };
})();
