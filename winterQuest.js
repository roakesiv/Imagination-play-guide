// The guided stories share the family's save lock and gems. Keeping their visits
// outside the original run boundaries also lets an older tab finish its own card.
window.createWinterQuest = function ({ change, newId, calendar, stamp }) {
  const stories = window.winterStories;
  const { maps } = window.groveTrails;
  const { byId } = window.groveCatalog;
  const tracks = saved => saved.winterRuns ?? [];
  const text = value => typeof value === 'string' && value.trim().length > 0;
  const ordinal = n => Number.isSafeInteger(n) && n >= 0;

  function validStory(story) {
    const map = maps[story?.mapId];
    return map && text(story.id) && ordinal(story.version) &&
      [story.title, story.intro, story.finish, story.endingTitle, story.ending].every(text) &&
      Array.isArray(story.stops) && story.stops.length === map.places.length &&
      new Set(story.stops.map(stop => stop?.placeId)).size === story.stops.length &&
      story.stops.every(stop => Object.hasOwn(map.byId, stop?.placeId) && text(stop.title) &&
        text(stop.reward) && Array.isArray(stop.ideas) && stop.ideas.length === 2 &&
        stop.ideas.every(idea => text(idea?.title) && text(idea.prompt) &&
          (idea.activityId === 'custom' || map.placeForActivity(idea.activityId) === stop.placeId)));
  }

  function tally(run) {
    const slots = Object.fromEntries(run.story.stops.map(s => [s.placeId, 0]));
    for (const visit of run.visits) {
      for (const play of visit.attempts) slots[play.placeId]++;
    }
    for (const link of run.links) slots[link.placeId]++;
    const lit = Object.values(slots).filter(n => n === 2).length;
    return { slots, lit, complete: lit === run.story.stops.length };
  }

  // Reject malformed additions before a write, as with the original ledger.
  // Saved scenes keep their own prompts, stop order and endings across updates.
  function valid(saved, visitIds, attemptIds) {
    const runs = tracks(saved);
    if (!Array.isArray(runs)) return false;
    const runIds = new Set();
    const linked = new Set();
    return runs.every((run, index) => {
      if (!text(run?.id) || runIds.has(run.id) || !ordinal(run.chapter) || run.chapter >= stories.length || !ordinal(run.revision) ||
          !validStory(run.story) || !text(run.seasonKey) || !Array.isArray(run.visits) ||
          !Array.isArray(run.links) || !ordinal(run.after) || !ordinal(run.completedBefore) ||
          !run.story.stops.some(stop => stop.placeId === run.placeId) || ![0, 1].includes(run.pick) ||
          typeof run.ended !== 'boolean') return false;
      // A restarted story keeps its original reports and shared sparks. It
      // can only be in the past, with a replacement for the same chapter.
      if (run.restarted !== undefined) {
        const next = runs[index + 1];
        if (run.restarted !== true || run.ended || next?.chapter !== run.chapter ||
            next.seasonKey !== run.seasonKey || next.story?.id !== run.story.id) return false;
      } else if (!run.ended && index < runs.length - 1) return false;
      const known = id => run.story.stops.some(stop => stop.placeId === id);
      runIds.add(run.id);
      if (run.picks && !Object.entries(run.picks).every(([id, pick]) => known(id) && [0, 1].includes(pick))) return false;
      for (const link of run.links) {
        if (!known(link?.placeId) || !attemptIds.has(link.id) || linked.has(link.id)) return false;
        linked.add(link.id);
      }
      for (const visit of run.visits) {
        if (!text(visit?.id) || visitIds.has(visit.id) || !Array.isArray(visit.attempts) ||
            typeof visit.closed !== 'boolean' || visit.mapId !== run.story.mapId ||
            (visit.closed ? !ordinal(visit.after) : run.ended || run.restarted || visit !== run.visits.at(-1))) return false;
        visitIds.add(visit.id);
        for (const item of visit.attempts) {
          if (!text(item?.id) || attemptIds.has(item.id) || !known(item.placeId) ||
              !Object.hasOwn(byId, item.activityId) || !text(item.label) || typeof item.name !== 'string' ||
              item.completed !== true) return false;
          attemptIds.add(item.id);
        }
      }
      const score = tally(run);
      return (!run.ended || score.complete) && Object.values(score.slots).every(n => n <= 2);
    });
  }

  function current(saved) {
    const run = tracks(saved).at(-1);
    return run ? { ...run, ...tally(run) } : null;
  }

  // A stale click must never turn the first spark into two, advance a second
  // story, or apply a confirmation to the stop selected in a different tab.
  function matches(run, expected) {
    return run ? run.id === expected?.id && run.revision === expected.revision : expected === null;
  }

  function begin(saved, chapter, story, seasonKey) {
    const active = saved.visits.find(v => !v.closed);
    (saved.winterRuns ??= []).push({
      id: newId(), chapter, story: JSON.parse(JSON.stringify(story)), seasonKey,
      placeId: story.stops[0].placeId, pick: 0, revision: 0, ended: false, visits: [], links: [],
      after: saved.visits.length - (active ? 1 : 0),
      completedBefore: active?.attempts.filter(a => a.completed).length ?? 0
    });
    return true;
  }

  function start(expected = null) {
    return change(saved => {
      const last = tracks(saved).at(-1);
      if (!matches(last, expected) || (last && !last.ended)) return false;
      const chapter = last ? (last.chapter + 1) % stories.length : 0;
      const story = stories[chapter];
      if (!validStory(story)) return false;
      return begin(saved, chapter, story, chapter ? last.seasonKey : calendar().keys.find(k => k.startsWith('winter-')));
    });
  }

  // Called under the parent's restart lock. Use the exact saved edition.
  function restart(saved) {
    const run = tracks(saved).at(-1);
    if (!run || !Object.values(tally(run).slots).some(Boolean)) return false;
    closeVisit(run, saved);
    if (!run.ended) run.restarted = true;
    return begin(saved, run.chapter, run.story, run.seasonKey);
  }

  function edit(expected, update) {
    return change(saved => {
      const run = tracks(saved).at(-1);
      if (!run || run.ended || !matches(run, expected) || !update(run, saved, tally(run))) return false;
      (run.picks ??= {})[run.placeId] = run.pick;
      run.revision++;
      return true;
    });
  }

  function select(expected, placeId, pick) {
    return edit(expected, run => {
      if (pick === undefined) pick = run.picks?.[placeId] ?? 0;
      if (!run.story.stops.some(s => s.placeId === placeId) || ![0, 1].includes(pick)) return false;
      run.placeId = placeId;
      run.pick = pick;
      return true;
    });
  }

  function play(expected, name) {
    return edit(expected, (run, saved, score) => {
      const { story, placeId, pick } = run;
      if (score.slots[placeId] >= 2) return false;
      const own = name !== undefined;
      if (own && (typeof name !== 'string' || name.length > 100)) return false;
      const idea = story.stops.find(s => s.placeId === placeId).ideas[pick];
      const activityId = own ? 'custom' : idea.activityId;
      const label = own ? name.trim() || 'Our own idea' : idea.title;
      let visit = run.visits.at(-1);
      if (!visit || visit.closed) {
        visit = { id: newId(), mapId: story.mapId, closed: false, attempts: [] };
        run.visits.push(visit);
      }
      const attempt = { id: newId(), activityId, placeId, label, name: own ? name.trim() : '' };
      visit.attempts.push(attempt);
      stamp(saved, visit, attempt);
      run.pick = 1 - pick;
      return true;
    });
  }

  // Bring an existing Grove reward into the story by reference. It stays in
  // its original report and already has a gem. Older plays cannot be recycled.
  function eligible(saved, visitId, attemptId) {
    const run = current(saved);
    if (!run || run.ended || run.complete || run.links.some(item => item.id === attemptId)) return null;
    const index = saved.visits.findIndex(v => v.id === visitId);
    const visit = saved.visits[index];
    if (index < run.after || (visit.mapId ?? 'amor-grove') !== run.story.mapId) return null;
    const plays = visit.attempts.filter(item => item.completed).sort((a, b) => a.order - b.order);
    const at = plays.findIndex(item => item.id === attemptId);
    if (at < 0 || (index === run.after && at < run.completedBefore)) return null;
    const id = plays[at].activityId;
    const stop = id === 'custom' ? run.placeId : maps[run.story.mapId].placeForActivity(id);
    return run.slots[stop] < 2 ? stop : null;
  }

  function include(expected, visitId, attemptId) {
    return edit(expected, (run, saved) => {
      const placeId = eligible(saved, visitId, attemptId);
      if (!placeId) return false;
      run.links.push({ id: attemptId, placeId });
      run.placeId = placeId;
      const visit = saved.visits.find(v => v.id === visitId);
      const play = visit.attempts.find(item => item.id === attemptId);
      const stop = run.story.stops.find(s => s.placeId === placeId);
      run.pick = stop.ideas[1].activityId === play.activityId ? 0 : 1;
      return true;
    });
  }

  function closeVisit(run, saved) {
    const visit = run.visits.at(-1);
    if (visit && !visit.closed) {
      visit.closed = true;
      visit.after = saved.visits.filter(v => v.closed).length;
    }
    return true;
  }

  function end(expected) {
    return edit(expected, (run, saved, score) => {
      if (!score.complete) return false;
      run.ended = true;
      return closeVisit(run, saved);
    });
  }

  function gems(saved) {
    let total = 0;
    for (const run of tracks(saved)) for (const visit of run.visits) total += visit.attempts.length;
    return total;
  }

  // Keep the numbering and links of every original visit. A guided report
  // appears where it closed, even if an older visit was still open at the time.
  function reports(saved, regular) {
    const combined = regular.slice();
    let count = 0;
    for (const run of tracks(saved)) {
      for (const visit of run.visits) {
        if (!visit.closed) continue;
        const index = visit.after + count;
        combined.splice(index, 0, { id: visit.id, number: 'W' + (++count), mapId: visit.mapId,
          seasonKey: run.seasonKey, storyTitle: run.story.title, guided: true, chapter: run.chapter,
          completions: visit.attempts, changes: [] });
      }
    }
    return combined;
  }

  function findVisit(saved, id) {
    for (const run of tracks(saved)) {
      const visit = run.visits.find(v => v.id === id);
      if (visit) return visit;
    }
  }

  return { valid, current, start, restart, select, play, eligible, include, pause: expected => edit(expected, closeVisit),
    end, gems, reports, findVisit };
};
