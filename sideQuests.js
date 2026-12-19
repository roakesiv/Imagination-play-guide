// Starting a goal only opts in. Playing a holiday card uses the same completion
// as an ordinary activity. Each goal stores a reference to that one play.
window.createSideQuests = function ({ change, newId, allAttempts, completeHoliday }) {
  const keys = ['lego', 'nature', 'yule', 'magic'];
  const goal = 7;
  const { nights, magic } = window.holidayPlay;
  const limit = key => key === 'yule' ? nights.length : goal;
  const games = key => key === 'yule' ? nights : key === 'magic' ? magic : [];
  const wildlife = window.groveCatalog.levels.filter(level => level.guideId === 'local-wildlife');

  function kind(attempt) {
    if (attempt.project) return attempt.project.levelId === 'lego-workshop' ? 'lego' : null;
    if (attempt.activityId === 'build') return 'lego';
    return wildlife.some(level => level.id === attempt.levelId) ? 'nature' : null;
  }

  function current(saved, key) {
    if (!keys.includes(key)) return null;
    const run = saved.sideQuests?.[key];
    if (!run) return null;
    const count = run.entries.length;
    return { ...run, count, complete: count === limit(key) };
  }

  // Explicit opt-in. A replay needs the completed round the family actually saw.
  function start(key, previousId = null) {
    return change(saved => {
      if (!keys.includes(key)) return false;
      const before = current(saved, key);
      if (before ? !before.complete || before.id !== previousId : previousId !== null) return false;
      (saved.sideQuests ??= {})[key] = {
        id: newId(), round: (before?.round ?? 0) + 1, entries: []
      };
      return true;
    });
  }

  function play(expected, key, id) {
    return change(saved => {
      const game = games(key).find(item => item.id === id);
      const run = current(saved, key);
      const shown = current(expected, key);
      if (!game || !run || run.complete || run.id !== shown?.id || run.count !== shown.count ||
          saved.activeVisitId !== expected.activeVisitId || saved.activeRun?.id !== expected.activeRun?.id ||
          saved.projects?.some(draft => draft.projectId === id) ||
          (key === 'yule' && run.entries.some(entry => entry.nightId === id))) return null;
      return completeHoliday(saved, game);
    });
  }

  // Only named games and their matching projects qualify. A generic art,
  // celebration or build card does not tell us which family activity happened.
  function matches(key, item) {
    if (key === 'lego' || key === 'nature') return kind(item) === key;
    if (item.quickId && key === 'magic') {
      const card = window.quickPlay.get(item.quickId);
      return !!card && card.activityId === item.activityId &&
        (['crafts', 'kits'].includes(card.category) || card.experiment === true);
    }
    if (item.project) {
      const { levelId, projectId } = item.project;
      if (levelId === 'suncatchers') return key === 'magic';
      if (levelId === 'lego-workshop') return key === 'yule' && projectId === 'mouse-shelter';
      return levelId === 'holiday-crafts' && ['paper-lantern', 'wish-chain'].includes(projectId);
    }
    return !!item.holidayId && games(key).some(game => game.id === item.holidayId && game.activityId === item.activityId);
  }

  // Called under the same save lock as confirmation. Any number of matching
  // goals can advance, but the source attempt is only ever stamped once.
  function record(saved, attempt) {
    if (!attempt.completed || !saved.sideQuests) return;
    const attemptId = attempt.id;
    for (const key of keys) {
      const run = saved.sideQuests[key];
      if (!run || run.entries.length >= limit(key) || !matches(key, attempt) ||
          run.entries.some(entry => entry.attemptId === attemptId)) continue;
      if (key === 'nature') {
        for (const { cardId } of attempt.observations) {
          if (run.entries.some(entry => entry.cardId === cardId)) continue;
          run.entries.push({ attemptId, cardId });
          if (run.entries.length === goal) break;
        }
      } else if (key === 'yule') {
        const nightId = attempt.project?.projectId ?? attempt.holidayId;
        if (!run.entries.some(entry => entry.nightId === nightId)) run.entries.push({ attemptId, nightId });
      } else run.entries.push({ attemptId });
    }
  }

  function attempts(saved) {
    const result = new Map();
    const collect = visit => {
      for (const item of allAttempts(visit)) {
        if (item.completed && (item.project || item.quickId || item.holidayId || kind(item))) result.set(item.id, item);
      }
    };
    saved.visits.forEach(collect);
    for (const run of saved.winterRuns ?? []) run.visits.forEach(collect);
    return result;
  }

  function valid(saved) {
    const sides = saved.sideQuests;
    if (sides === undefined) return true;
    if (!sides || typeof sides !== 'object' || Array.isArray(sides)) return false;
    const sources = attempts(saved);
    return Object.entries(sides).every(([key, run]) => {
      if (!keys.includes(key) || typeof run?.id !== 'string' || !run.id ||
          !Number.isSafeInteger(run.round) || run.round < 1 ||
          !Array.isArray(run.entries) || run.entries.length > limit(key)) return false;
      const unique = new Set();
      for (const entry of run.entries) {
        const source = sources.get(entry?.attemptId);
        if (!source || !matches(key, source)) return false;
        if (key === 'nature' && !source.observations.some(item => item.cardId === entry.cardId)) return false;
        if (key === 'yule' && entry.nightId !== (source.project?.projectId ?? source.holidayId)) return false;
        unique.add(key === 'nature' ? entry.cardId : key === 'yule' ? entry.nightId : entry.attemptId);
      }
      return unique.size === run.entries.length;
    });
  }

  return { keys, goal, limit, kind, current, start, play, record, attempts, valid };
};
