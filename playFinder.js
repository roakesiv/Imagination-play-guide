// Estimates for choosing a game. Stage hints suggest roles a child can try with a grown-up.
window.playFinder = (() => {
  const inside = ['inside'];
  const either = ['inside', 'outside'];
  const lookout = ['inside', 'window', 'outside'];
  const plan = (time, prep, places, early, older) => ({ time, prep, places, early, older });
  const quick = {
    kindness: plan('1–3 min', 'none', either, 'Show a kind gesture.', 'Tell about a time someone helped you.'),
    listen: plan('1–3 min', 'none', lookout, 'Point to one sound.', 'Compare a nearby sound with a distant one.'),
    'clean-up': plan('2–5 min', 'none', inside, 'Put away one toy.', 'Sort a shelf with a friend.'),
    learn: plan('2–5 min', 'none', either, 'Show a new skill.', 'Teach someone what you figured out.'),
    'winter-walk': plan('2–5 min', 'none', lookout, 'Point to a color with a grown-up.', 'Compare two clues with a grown-up.'),
    celebrate: plan('2–5 min', 'none', either, 'Echo a family saying.', 'Lead a favorite song.'),
    read: plan('5–10 min', 'few', either, 'Turn pages or point to a picture.', 'Read a favorite part aloud.'),
    art: plan('5–10 min', 'few', either, 'Choose colors and make marks.', 'Sketch a scene and tell its story.'),
    build: plan('5–10 min', 'few', inside, 'Stack big blocks together.', 'Make a shelter and test it.'),
    'new-food': plan('2–5 min', 'few', inside, 'Choose a food with a grown-up.', 'Describe the taste or texture.'),
    'flower-wand': plan('5–10 min', 'few', either, 'Pick a flower while a grown-up wraps.', 'Invent a spell for your wand.'),
    'water-drop': plan('5–10 min', 'setup', inside, 'Point to the drop with a grown-up.', 'Predict which paper will soak it up.'),
    'pine-cone': plan('10–15 min', 'setup', either, 'Choose a color with a grown-up.', 'Design a tiny symbol to paint.'),
    bake: plan('30+ min', 'setup', inside, 'Stir with a grown-up.', 'Measure ingredients. Adults handle the oven.'),
    custom: plan('Your pace', 'custom', either, 'Show an idea with a gesture.', 'Make up a game and teach it.')
  };
  const discovery = plan('2–5 min', 'none', lookout, 'Point to one clue with a grown-up.', 'Describe clues from the window or path together.');
  const collections = {
    'suncatchers': { prep: 'setup', places: ['inside', 'window'], early: 'Tear tissue while an adult seals it.', older: 'Layer colors with a grown-up.' },
    'holiday-crafts': { prep: 'few', places: inside, early: 'Draw while an adult helps fold and tape.', older: 'Plan the pattern and fold with help.' },
    'family-traditions': { prep: 'none', places: either, early: 'Join in with a gesture.', older: 'Lead a round for the family.' },
    'lego-workshop': { prep: 'setup', places: inside, older: 'Follow the pictures together. Check the age on the brick box.' }
  };

  function entries(map, season, activityFor) {
    const { activities, levels } = window.groveCatalog;
    const list = activities.map(({ id }) => {
      const item = activityFor(map, id, season);
      return { ...quick[id], id, item, supplies: item.materials.join(' · '), actions: [id] };
    });
    const field = window.groveSeasons.discovery(season);
    for (const item of [...window.instantGames.all, ...window.wonderPlay.items, ...window.quickPlay.items]) {
      const { id, time, supplies, early, older, activityId } = item;
      const prep = item.prep ?? (item.category === 'games' ? 'none' : item.category === 'crafts' ? 'few' : 'setup');
      list.push({ ...plan(time, prep, item.category === 'games' ? either : inside, early, older),
        id: 'quick-' + id, item, supplies, actions: [activityId], quickCard: true });
    }
    if (field?.mapIds.includes(map.id)) {
      list.push({ ...discovery, id: field.id, item: field, supplies: 'A window or a nearby path', actions: field.actions });
    }
    for (const level of levels) {
      if (level.view !== 'project' || !level.mapIds.includes(map.id)) continue;
      for (const item of level.projects) {
        const hints = item.finder || collections[level.id];
        if (!hints) continue;
        list.push({ ...hints, level, item, id: item.id, time: item.time, supplies: item.supplies, actions: [item.activityId] });
      }
    }
    // Use the existing printed time ranges. A short slot must fit the entire estimate.
    return list.map(entry => {
      const unit = entry.time.includes('hours') ? 60 : 1;
      const minutes = entry.time.match(/\d+/g)?.map(value => Number(value) * unit);
      return { ...entry, min: minutes?.[0], max: entry.time.includes('+') ? Infinity : minutes?.at(-1) };
    });
  }

  function matches(entry, { time = 'any', prep = 'any', place = 'any', stage = 'any' }) {
    return (time === 'any' || (time === 'long' ? entry.min >= 20 : entry.max <= Number(time))) &&
      (prep === 'any' || entry.prep === prep) && (place === 'any' || entry.places.includes(place)) &&
      (stage === 'any' || !!entry[stage]);
  }

  return { entries, matches };
})();

window.createPlayFinder = function ({ screen, element, link, action, row, symbol, heading, context,
  contextLine, route, choose, activityFor, projects }) {
  const { maps } = window.groveTrails;
  const { entries, matches } = window.playFinder;
  // Per-tab controls survive a trip into a game. No family save is touched.
  const filters = {};
  const options = [
    ['time', 'Time', { any: 'Any time', 5: 'Up to 5 min', 10: 'Up to 10 min', 20: 'Up to 20 min', long: '20+ min' }],
    ['prep', 'Preparation', { any: 'Any prep', none: 'No prep', few: 'A few things', setup: 'Set up first' }],
    ['place', 'Where', { any: 'Anywhere', inside: 'Indoors', window: 'By a window', outside: 'Outdoors' }],
    ['stage', 'Age & help', { any: 'Any stage', early: 'Younger kids', older: 'Older kids' }]
  ];

  function choices(refresh) {
    const controls = element('div', 'pf-filters');
    for (const [key, label, values] of options) {
      const field = element('label', '', label);
      const select = element('select');
      select.id = 'pf-' + key;
      field.htmlFor = select.id;
      for (const value of ['any', ...Object.keys(values).filter(v => v !== 'any')]) {
        const option = element('option', '', values[value]);
        option.value = value;
        select.append(option);
      }
      select.value = filters[key] || 'any';
      select.addEventListener('change', () => {
        filters[key] = select.value;
        refresh();
      });
      field.append(select);
      controls.append(field);
    }
    return controls;
  }

  function result(saved, progress, entry) {
    const { map, preview, quest } = progress;
    const { level, item, id, task, supplies, time, places, prep, early, older } = entry;
    const card = element('article', 'pf-card');
    card.dataset.id = id;
    const top = element('div', 'pf-title');
    const where = places.includes('window') ? (places.includes('outside') ? 'Window or walk' : 'By a window') :
      places.includes('outside') ? 'In or out' : 'Indoors';
    const label = element('div');
    const type = item.category === 'wonders' ? (item.experiment ? 'Experiment' : 'Pretend magic') :
      item.category === 'baking' ? (item.heat ? 'Oven' : 'No oven') :
      item.mode === 'movement' ? 'Movement' : where;
    label.append(element('small', '', time + ' · ' + type), element('h2', '', item.title));
    top.append(entry.quickCard ? window.quickPlay.picture(item) :
      level ? projects.picture(item) : symbol(item.icon || '🔍', 'pj-icon'), label);
    card.append(top);
    const tip = filters.stage === 'older' || !early ? 'Older kids · ' + older : 'Younger kids · ' + early;
    const materials = element('p');
    const prepLabel = { none: 'No prep', few: 'Gather', setup: 'Set up', custom: 'You decide' }[prep];
    materials.append(element('strong', '', prepLabel + ' · '), document.createTextNode(supplies));
    card.append(materials, element('p', '', tip));
    if (task) card.append(element('strong', 'pf-task', 'Quest task · ' + task));
    const buttons = row();
    if (entry.quickCard) {
      if (preview) buttons.append(link('Play on your current map', route('find', maps[saved.activeRun.mapId]), 'gv-link'));
      else buttons.append(link('Open ' + item.title, window.quickPlay.address(item.category, item), 'gv-button primary'));
    } else if (level) {
      const skill = level.skillIds[0];
      const address = projects.address(map, level, skill, 'skills', item.volumeId);
      const name = item.volumeId ? item.volumeId === 'bonus' ? 'Bonus builds' : 'Volume ' + item.volumeId : level.title;
      if (!preview) {
        const status = window.groveState.projectStatus(saved, level.id, id);
        if (!status.draft || status.draft.levelVersion === level.version) {
          buttons.append(projects.start(progress, level, item, skill, 'skills', status));
        }
      }
      buttons.append(link(name, address, 'gv-link'));
    } else if (item.view === 'discovery') {
      buttons.append(link(preview ? 'Preview discovery' : 'Choose a challenge',
        ['#quests/level', map.id, id, 'skills'].join('/'), 'gv-button primary'));
    } else {
      const skill = window.groveCatalog.groups.find(group => group.ids.includes(id));
      if (preview) buttons.append(link('Preview ' + skill.title, route('map', map, skill), 'gv-link'));
      else {
        const start = action('Start activity', () => choose(null, item, 'skill', map, skill));
        start.setAttribute('aria-label', 'Start activity · ' + item.title);
        buttons.append(start);
      }
    }
    card.append(buttons);
    return card;
  }

  function render(hash, saved) {
    const [root, view, mapId, extra] = hash.split('/');
    if (root !== 'quests' || view !== 'find' || extra !== undefined || !Object.hasOwn(maps, mapId)) return false;
    const progress = context(saved, mapId);
    const { map, quest, preview } = progress;
    const nav = element('nav', 'q-nav');
    nav.setAttribute('aria-label', 'Activity finder');
    nav.append(link('Back to Quests', '#quests', 'gv-link'), link(map.name, route('map', map), 'gv-link'),
      link('Special Skill Quests', route('skills', map), 'gv-link'));
    screen.append(heading('Find an activity', map.name), nav);
    if (preview) {
      const current = maps[saved.activeRun.mapId];
      screen.append(element('p', 'q-context', 'You’re previewing this map. Your quest is in ' + current.name + '.'),
        link('Play on ' + current.name, route('find', current)));
    } else screen.append(contextLine(progress));
    const list = entries(map, progress.season, activityFor);
    if (quest.runId && !preview) {
      for (const entry of list) {
        const remaining = entry.actions.filter(id => quest.remaining.includes(id));
        entry.task = remaining.map(id => activityFor(map, id, progress.season).title).join(' or ');
      }
    }
    // Surface one seasonal outing among the shortest games, after any matching tasks.
    list.sort((a, b) => Number(!!b.task) - Number(!!a.task) || (a.max ?? Infinity) - (b.max ?? Infinity) ||
      Number(b.item.view === 'discovery') - Number(a.item.view === 'discovery'));
    const count = element('strong', 'pf-count');
    count.setAttribute('role', 'status');
    const results = element('section', 'pf-results');
    results.setAttribute('aria-label', 'Matching activities');
    function refresh() {
      const found = list.filter(entry => matches(entry, filters));
      // Keep a seasonal outing visible even with a full set of short games.
      // An unfinished task always takes precedence over that spot.
      const outing = found.findIndex(entry => entry.item.view === 'discovery');
      if (outing >= 6 && !found[5].task) found.splice(5, 0, ...found.splice(outing, 1));
      count.textContent = found.length + (found.length === 1 ? ' choice' : ' choices') +
        (found.some(entry => entry.task) ? ' · Quest tasks first' : '');
      results.replaceChildren();
      if (!found.length) {
        results.append(element('p', '', 'Try a little more time or clear the filters to see every choice.'));
        return;
      }
      const grid = items => {
        const cards = element('div', 'pf-grid');
        cards.append(...items.map(item => result(saved, progress, item)));
        return cards;
      };
      results.append(grid(found.slice(0, 6)));
      if (found.length > 6) {
        const more = element('details', 'pf-more');
        more.append(element('summary', '', 'Show ' + (found.length - 6) + ' more'), grid(found.slice(6)));
        results.append(more);
      }
    }
    const fields = choices(refresh);
    const reset = element('button', 'gv-link', 'Clear filters');
    reset.type = 'button';
    reset.addEventListener('click', () => {
      for (const [key] of options) delete filters[key];
      for (const select of fields.querySelectorAll('select')) select.value = 'any';
      refresh();
    });
    screen.append(fields, row(count, reset), results);
    refresh();
    return true;
  }
  return { render };
};
