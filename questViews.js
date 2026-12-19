// Connected views share the Grove's router, save and single award path.
window.createQuestViews = function ({ screen, element, link, action, row, symbol, heading,
  familyGems, choose, activityOption, mapScreen, pickThree, allActivities, pageLinks, path, updateSaveNotice }) {
  const state = window.groveState;
  const seasons = window.groveSeasons;
  const { groups, guides, byId, villageText } = window.groveCatalog;
  const { maps } = window.groveTrails;
  const helpers = { screen, element, link, action, row, symbol, heading,
    pageLinks, path, route, contextLine, context, activityFor, updateSaveNotice };
  const discovery = window.createDiscoveryViews(helpers);
  const projects = window.createProjectViews(helpers);
  const finder = window.createPlayFinder({ ...helpers, projects, choose });
  const side = window.createSideView({ ...helpers, choose, projects, discovery });
  const quick = window.createQuickView({ ...helpers, projects, side });
  const winter = window.createWinterView({ ...helpers, familyGems, side, resume });

  // A preview belongs to this tab and this decision only. It cannot edit a run.
  let selection;
  function selectedKey(saved) {
    const { current, keys } = state.calendar();
    return selection && selection.after === saved.activeRun?.id && keys.includes(selection.key)
      ? selection.key : current;
  }

  function seasonControl(saved, forNext = false) {
    const key = selectedKey(saved);
    const container = element('div', 'q-season');
    container.dataset.season = seasons.nameOf(key);
    const label = element('label', '', forNext ? 'Season for the next adventure' : 'Choose a season');
    const select = element('select');
    select.id = 'quest-season';
    label.htmlFor = select.id;
    const { current, keys } = state.calendar();
    for (const value of keys) {
      const option = element('option', '', seasons.label(value) + (value === current ? ' · Now' : ''));
      option.value = value;
      select.append(option);
    }
    select.value = key;
    select.addEventListener('change', () => {
      selection = { key: select.value, after: saved.activeRun?.id };
      window.groveView.render(location.hash.slice(1), false);
      document.getElementById('quest-season')?.focus({ preventScroll: true });
    });
    const chapter = seasons.chapters[seasons.nameOf(key)];
    const copy = element('span');
    copy.append(element('strong', '', chapter.theme), element('small', '', chapter.months));
    container.append(label, select, copy);
    return container;
  }

  function route(view, map, skill) {
    return '#quests/' + view + '/' + map.id + (skill ? '/' + skill.id : '');
  }

  function context(saved, mapId = state.mapId(saved)) {
    const progress = state.progress(saved, undefined, mapId);
    progress.map = maps[mapId];
    progress.quest = state.quest(saved, mapId, selectedKey(saved));
    progress.season = seasons.nameOf(progress.quest.seasonKey);
    progress.preview = !!saved.activeRun && saved.activeRun.mapId !== mapId;
    return progress;
  }

  function activityFor(map, id, season) {
    const card = map.id === 'river-village' ? { ...byId[id], ...villageText[id] } : byId[id];
    if (id !== 'winter-walk' && id !== 'art') return card;
    if (!season) {
      const saved = state.read();
      season = seasons.nameOf(saved.activeRun?.mapId === map.id ? saved.activeRun.seasonKey : selectedKey(saved));
    }
    return seasons.activity(card, season);
  }

  function resume(saved) {
    const visit = saved.visits.find(item => item.id === saved.activeVisitId);
    return visit && (visit.resume || '#grove/' + visit.id + '/map');
  }

  function continueLink(saved, style = 'gv-button primary', map) {
    const active = !!saved.activeRun;
    const target = active ? resume(saved) || '#grove' : map ? route('map', map) : '#grove';
    return link(active ? 'Continue Our Quest' : 'Adventure Quest', target, style);
  }

  function navigation(saved, map, current, skill) {
    const nav = element('nav', 'q-nav');
    nav.setAttribute('aria-label', 'Quest views');
    nav.append(link('Quests', '#quests', 'gv-link'));
    if (current !== 'map' || saved.activeRun && saved.activeRun.mapId !== map.id) {
      nav.append(continueLink(saved, 'gv-link', map));
    }
    if (current !== 'world') nav.append(link('World Adventures', route('world', map, skill), 'gv-link'));
    if (current !== 'skills') nav.append(link('Special Skill Quests', route('skills', map, skill), 'gv-link'));
    return nav;
  }

  function contextLine(progress) {
    const { map, quest } = progress;
    return element('p', 'q-context', quest.runId ? 'Playing for ' + quest.story.title + ' · ' + map.name + ' · ' + seasons.label(quest.seasonKey) :
      'Free play · Earn one family gem per activity. Your next quest starts fresh.');
  }

  function tally(quest) {
    return quest.gems + '/' + quest.goal + ' gems  ·  ' +
      (quest.story.tasks.length - quest.remaining.length) + '/' + quest.story.tasks.length + ' tasks';
  }

  function hub(saved, progress) {
    const { map, quest } = progress;
    const top = element('div', 'gv-journey-header');
    const record = element('div', 'q-record');
    const history = element('nav', 'q-record-links');
    history.setAttribute('aria-label', 'Look back');
    history.append(link('Recent visits', '#quests/visits', 'gv-link'), link('Family memories', '#quests/memories', 'gv-link'));
    record.append(familyGems(progress.total), history);
    top.append(heading('Quests', 'Play in Ninesia'), record);
    const card = element('section', 'q-current');
    const copy = element('div');
    copy.append(element('p', 'gv-kicker', map.name + ' · ' + seasons.label(quest.seasonKey)),
      element('h2', '', quest.story.title), element('strong', '', tally(quest)));
    const remaining = quest.remaining.map(id => activityFor(map, id).title);
    copy.append(element('p', '', remaining.length ? 'Still to do — ' + remaining.join(' · ') :
      quest.complete ? 'Quest complete! Choose your next destination.' : 'All tasks done! Play any activity for more gems.'));
    const buttons = row(continueLink(saved));
    if (saved.activeRun) buttons.append(link(quest.complete ? 'Replay or start another' : 'Adventure Quest', '#grove', 'gv-link'));
    copy.append(buttons);
    const art = element('img');
    art.src = map.terrain;
    art.dataset.season = progress.season;
    art.alt = '';
    card.append(copy, art);
    const choices = element('div', 'q-choices');
    for (const [title, hint, href, glyph] of [
      ['World Adventures', 'Explore River Valley and its two maps.', route('world', map), '⌖'],
      ['Special Skill Quests', 'Discover wildlife, build with LEGO or try a holiday craft.', route('skills', map), '✦'],
      ['Find an activity', 'Choose by time, supplies, place and age.', route('find', map), '☀']
    ]) {
      const entry = link('', href, 'q-choice');
      entry.append(symbol(glyph), element('strong', '', title), element('span', '', hint));
      choices.append(entry);
    }
    const explore = element('h2', 'gv-subheading w-explore', 'Explore & Play');
    explore.id = 'explore-play';
    screen.append(top, winter.invitation(saved), quick.navigation(), quick.resume(saved),
      side.shelf(saved), explore, card, choices);
    projects.paused(saved, progress);
    const shortcuts = row(link('Quick activities', '#grove/activities', 'gv-link'),
      link('Prepare to play', '#grove/prep', 'gv-link'));
    if (!saved.activeRun && resume(saved)) shortcuts.prepend(link('Resume free play', resume(saved)));
    screen.append(shortcuts);
  }

  function world(saved, progress, skill) {
    const { map, quest } = progress;
    screen.append(heading('World Adventures', 'Ninesia'), navigation(saved, map, 'world', skill));
    const region = element('section', 'q-region');
    const landscape = element('nav', 'q-valley');
    landscape.setAttribute('aria-label', 'River Valley destinations');
    landscape.append(element('h2', '', 'River Valley'));
    for (const place of Object.values(maps)) {
      const pin = link(place.name, route('world', place, place === map ? skill : null), 'q-pin');
      pin.dataset.map = place.id;
      if (place.id === map.id) pin.setAttribute('aria-current', 'location');
      if (place.id === saved.activeRun?.mapId) pin.append(element('small', '', 'Current quest'));
      landscape.append(pin);
    }
    const info = element('div', 'q-destination');
    const here = map.byId[state.journey(saved, map.id).placeId];
    const history = (saved.questHistory || []).filter(item => (item.run?.mapId || 'amor-grove') === map.id);
    info.append(element('p', 'gv-kicker', quest.runId ? 'Your adventure' : 'Destination'),
      element('h2', '', map.name), element('p', '', 'At ' + here.name + ' · Discoveries ' + progress.landmarks.length),
      element('strong', '', quest.story.title), element('p', '', seasons.label(quest.seasonKey) + ' · ' + tally(quest)));
    if (history.length) info.append(element('p', '', 'Past adventures here · ' + history.length));
    if (progress.preview) info.append(element('p', '', state.quest(saved).complete ?
      'You can begin here when you’re ready.' : 'Explore the map. Finish your current quest to start here.'));
    info.append(row(link(progress.preview ? 'Preview map' : 'Open map', route('map', map, skill), 'gv-button primary'),
      link('Special Skill Quests', route('skills', map, skill), 'gv-link')));
    info.append(...discovery.links(map, 'world', null, progress.season));
    region.append(landscape, info);
    screen.append(region, element('p', 'q-footnote', 'A play map of River Valley. The village layout is a first sketch.'));
    screen.append(...projects.links(map, 'world', [], skill));
  }

  function groupFor(id) {
    return groups.find(group => group.ids.includes(id));
  }

  function nodes(saved, progress, selected) {
    const { map, preview } = progress;
    const area = element('section', 'q-nodes');
    const label = element('h2', 'gv-subheading', 'Choose a skill');
    label.id = 'quest-skill-heading';
    label.tabIndex = -1;
    area.append(label);
    const grid = element('div', 'q-node-grid');
    for (const group of groups) {
      const stop = map.byId[map.skillPlaces[group.id]];
      const entry = link('', route('map', map, group), 'q-node');
      entry.dataset.skill = group.id;
      if (group === selected) entry.setAttribute('aria-current', 'true');
      entry.append(symbol(byId[group.ids[0]].icon), element('strong', '', group.title),
        element('small', '', group.hint), element('span', '', stop.name));
      grid.append(entry);
    }
    area.append(grid);
    if (selected) {
      const panel = element('section', 'q-panel');
      const title = element('h3', '', selected.title);
      title.tabIndex = -1;
      panel.append(title, element('p', 'gv-caption', map.byId[map.skillPlaces[selected.id]].name));
      const options = element('div', 'gv-options');
      if (preview) {
        panel.append(element('p', '', selected.ids.map(id => activityFor(map, id).title).join(' · ')),
          link('Play this skill on your current map', route('map', maps[saved.activeRun.mapId], selected)));
      } else {
        panel.append(contextLine(progress));
        for (const id of selected.ids) {
          const card = activityFor(map, id);
          options.append(activityOption(card, () => choose(null, card, 'skill', map, selected), progress));
        }
        panel.append(options);
        const collection = window.quickPlay.forSkill(selected.id);
        if (collection) panel.append(link(collection.label, window.quickPlay.address(collection.id)));
        const shelf = { holiday: 'crafts', 'art-stories': 'crafts',
          magic: 'kits', 'make-magic': 'kits' }[selected.id];
        if (shelf) {
          const label = window.quickPlay.groups.find(entry => entry.id === shelf).label;
          panel.append(link(label, window.quickPlay.address(shelf), 'gv-button secondary'));
        }
        if (selected.id === 'holiday') panel.append(side.shortcut(saved, 'yule'));
        if (selected.id === 'magic') panel.append(side.shortcut(saved, 'magic'));
      }
      panel.append(...discovery.links(map, 'map', selected, progress.season), ...projects.links(map, 'map', [selected]));
      const guide = guides.find(item => selected.ids.includes(item.activityId));
      if (guide) panel.append(link('Special Skill Quest · ' + guide.title, route('skills', map, selected), 'gv-link'));
      area.append(panel);
      queueMicrotask(() => {
        if (!title.isConnected) return;
        title.focus({ preventScroll: true });
        panel.scrollIntoView({ block: 'nearest' });
      });
    }
    return area;
  }

  function skills(saved, progress, skill) {
    const { map, preview } = progress;
    screen.append(heading('Special Skill Quests', map.name), navigation(saved, map, 'skills', skill),
      link('Back to ' + (skill?.title || map.name), route('map', map, skill), 'gv-link'));
    if (preview) {
      screen.append(element('p', 'q-context', 'This map is a preview. You can play these activities on your current map.'),
        link('Play on ' + maps[saved.activeRun.mapId].name, route('skills', maps[saved.activeRun.mapId], skill)));
    } else screen.append(contextLine(progress));
    screen.append(side.shelf(saved), link('Find an activity', route('find', map), 'gv-link'),
      ...discovery.links(map, 'skills', null, progress.season), ...projects.links(map, 'skills', [], skill));
    const list = element('div', 'q-guides');
    const first = guide => skill?.ids.includes(guide.activityId) ? 0 : 1;
    for (const guide of [...guides].sort((a, b) => first(a) - first(b))) {
      const group = groupFor(guide.activityId);
      const card = activityFor(map, guide.activityId);
      const panel = element('article', 'q-panel');
      panel.append(symbol(card.icon, 'gv-token'), element('p', 'gv-caption', group.title),
        element('h2', '', guide.title), element('p', '', guide.hint));
      if (!preview) {
        const pending = saved.visits.find(item => item.id === saved.activeVisitId)?.attempts
          .find(item => item.guided && !item.completed && item.activityId === card.id);
        const start = pending ? link('Resume activity', '#grove/' + saved.activeVisitId + '/activity/' + pending.id, 'gv-button primary') :
          action('Start activity', () => choose(null, card, 'guided', map, group));
        start.setAttribute('aria-label', start.textContent + ' · ' + guide.title);
        panel.append(start);
      }
      panel.append(link('Find ' + group.title + ' on the map', route('map', map, group), 'gv-link'));
      list.append(panel);
    }
    screen.append(list);
  }

  function showIdea(idea) {
    const list = element('ul', 'q-prompts');
    for (const prompt of idea.prompts) list.append(element('li', '', prompt));
    screen.append(element('p', 'gv-lede', idea.description), list);
  }

  function idea(progress) {
    const idea = window.easyPlay.idea();
    screen.append(heading(idea?.name || 'Play with a creature', 'Imagination'));
    if (idea) {
      showIdea(idea);
      screen.append(contextLine(progress),
        action('Start playing', () => choose(null, byId.custom, 'idea', progress.map, groupFor('custom'), idea)));
    } else screen.append(element('p', 'gv-lede', 'Open Easy Mode to meet a creature and get three ideas.'));
    screen.append(row(link('Easy Mode', '#play'), link('Back to Quests', '#quests', 'gv-link')));
  }

  function render(hash, saved) {
    const [, view, mapId, skillId, extra] = hash.split('/');
    const skill = groups.find(item => item.id === skillId);
    if (hash === 'quests') return hub(saved, context(saved));
    if (view === 'quick' && extra === undefined && quick.render(saved, mapId, skillId)) return;
    if (view === 'side' && state.side.keys.includes(mapId) && extra === undefined) return side.render(saved, mapId, skillId);
    if (view === 'winter') return winter.render(saved, mapId);
    if (hash === 'quests/idea') return idea(context(saved));
    if (finder.render(hash, saved)) return;
    if (discovery.render(hash, saved) || projects.render(hash, saved)) {
      const goals = new Map([['lego-workshop', ['lego']], ['suncatchers', ['magic']],
        ['holiday-crafts', ['yule', 'magic']]]);
      const keys = view === 'projects' ? goals.get(skillId) : ['nature'];
      if (keys) {
        const links = element('div', 'sq-links');
        for (const key of keys) links.append(side.shortcut(saved, key));
        screen.querySelector('.q-nav')?.after(links);
      }
      return;
    }
    if (extra === undefined && (mapId === undefined || Object.hasOwn(maps, mapId)) &&
        (skillId === undefined || skill)) {
      const progress = context(saved, mapId);
      if (!skill && !progress.preview && view === 'three') return pickThree(saved, null, progress);
      if (!skill && !progress.preview && view === 'all') return allActivities(null, progress);
      if (view === 'world') return world(saved, progress, skill);
      if (view === 'skills') return skills(saved, progress, skill);
      if (view === 'map') return mapScreen(saved, progress, progress.quest.runId ? saved.activeVisitId : null, true, skill);
    }
    screen.append(heading('We can’t find this trail', 'Quests'), row(continueLink(saved), link('Back to Quests', '#quests')));
  }

  return { render, navigation, context, contextLine, nodes, activityFor, showIdea, route, discovery, projects,
    selectedKey, seasonControl, resume, continueLink, winter, side, quick };
};
