(() => {
  'use strict';

  const { activities, byId, starter } = window.groveCatalog;
  const state = window.groveState;
  const seasons = window.groveSeasons;
  const { maps } = window.groveTrails;
  const grove = maps['amor-grove'];
  const trailMap = window.groveTrailMap;
  const amor = window.storyCharacterContent.characters.find(character => character.id === 'amor');
  const screen = document.getElementById('grove-screen');
  const views = window.createQuestViews({ screen, element, link, action, row, symbol, heading,
    familyGems, choose, activityOption, mapScreen, pickThree, allActivities, pageLinks, path, updateSaveNotice });
  const memories = window.createFamilyMemories({ screen, element, link, action, row, heading, path, landmarkPicture, views });
  const reports = window.createVisitReports({ screen, element, link, row, symbol, heading,
    pageLinks, path, discoveryList, landmarkPicture, views, memories });
  window.setupQuestSettings({ state, side: views.side, element, link });
  const gameIdeas = new Map();
  const namedIds = activities.filter(activity => activity.id !== 'custom').map(activity => activity.id);
  // Tiles are arranged left to right in the 4 × 3 watercolor sheet.
  const landmarkTiles = [
    'creek-field-sign', 'listening-bench', 'creek-water-table', 'gallery-picture',
    'reading-basket', 'friendship-lantern', 'tasting-bowl', 'bread-basket',
    'clearing-workshop', 'discovery-book', 'celebration-lantern', 'family-star'
  ];
  const welcome = 'Welcome to Amor’s Grove! I’m Amor, the dragon-alicorn with the rainbow wings. I live by the creek near Islay Park. See that round hill behind my trees? That’s Islay Hill. My lanterns are dim, and my grove could use a little love. Will you help me bring it back to life?';
  const invitation = 'What shall we do together? I can show you three ideas, or we can look at everything in my grove.';
  const goodbye = 'Thank you for helping my grove today. I’ll be here when you come back.';
  const stopInvitations = {
    gate: 'My lantern is waiting for its first spark. Shall we bring it a kind deed, or take a trail and see who needs us?',
    tree: 'See the bare branch over our heads? It could hold a painted wish. Or we could spread out under the leaves and read together.',
    cottage: 'Come in! Can we make a cozy corner, find a new taste, or bake something for my table?',
    creek: 'Let’s stand very still. What can we hear across the water? The creek has things to look for and a little experiment to try.',
    garden: 'There’s lavender by the path and room for a tiny shop. Shall we make the first wand or paint a picture for the garden?',
    hill: 'Look how far our trail has come! Up here there’s room to build, share a discovery, or hang a lantern for a celebration.'
  };
  const restoredInvitations = {
    gate: 'Our little light is shining. Do you have another kind deed or an idea of your own to bring along?',
    tree: 'Our painted wish brought out the fireflies! They can guide us straight to the Wand Garden. Or shall we stay under the tree awhile?',
    garden: 'Our wand shop is open! Shall we make another wand for the counter or a picture for the garden?'
  };
  let pendingArrival = null;

  function element(tag, className = '', text = '') {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function symbol(text, className = 'gv-icon') {
    const node = element('span', className, text);
    node.setAttribute('aria-hidden', 'true');
    return node;
  }

  function link(text, href, className = 'gv-button secondary') {
    const node = element('a', className, text);
    node.href = href;
    return node;
  }

  function action(text, callback, className = 'gv-button primary') {
    const node = element('button', className, text);
    node.type = 'button';
    node.addEventListener('click', async () => {
      if (node.disabled) return;
      node.disabled = true;
      const origin = location.hash;
      try {
        const destination = await callback();
        if (destination && location.hash === origin) location.hash = destination;
      } finally {
        node.disabled = false;
        updateSaveNotice();
      }
    });
    return node;
  }

  function row(...nodes) {
    const actions = element('div', 'gv-actions');
    actions.append(...nodes);
    return actions;
  }

  function path(id, step, attempt = '') {
    return '#grove/' + id + '/' + step + (attempt ? '/' + attempt : '');
  }

  function gems(number) {
    return number + (number === 1 ? ' magic gem' : ' magic gems');
  }

  function times(number) {
    return number === 1 ? 'Played once' : 'Played ' + number + ' times';
  }

  function heading(title, context = 'Amor’s Grove') {
    const header = element('header', 'gv-heading');
    const h1 = element('h1', '', title);
    h1.id = 'grove-heading';
    h1.tabIndex = -1;
    header.append(element('p', 'gv-kicker', context), h1);
    return header;
  }

  function familyGems(total) {
    const label = element('p', 'gv-gems');
    label.append(symbol('◆', 'gv-diamond'), document.createTextNode('Family total · ' + gems(total)));
    return label;
  }

  function dialogue(copy) {
    const card = element('div', 'gv-dialogue');
    const portrait = element('img', 'gv-portrait');
    portrait.src = 'portraits/' + amor.id + '.webp';
    portrait.alt = amor.name + ', a white dragon-alicorn with rainbow wings';
    portrait.width = 176;
    portrait.height = 220;
    const reading = element('div', 'gv-reading');
    reading.append(element('p', 'gv-caption', 'Read aloud as ' + amor.name), element('blockquote', '', '“' + copy + '”'));
    card.append(portrait, reading);
    return card;
  }

  function pageLinks(page, openLabel) {
    const group = element('div', 'gv-file');
    const open = link(openLabel || page.title, page.file + (page.page > 1 ? '#page=' + page.page : ''), 'book-open');
    if (openLabel) open.setAttribute('aria-label', openLabel + ' for ' + page.title);
    const download = link('Download', page.file, '');
    download.download = page.title + '.pdf';
    download.setAttribute('aria-label', 'Download ' + page.title);
    const links = element('div', 'book-actions');
    links.append(open, download);
    group.append(element('p', 'gv-page-ref', page.ref), links);
    return group;
  }

  function landmarkPicture(activity) {
    const id = activity.landmark.id;
    const tile = landmarkTiles.indexOf(id);
    if (tile >= 0) {
      const image = symbol('', 'gv-miniature gv-landmark-tile');
      image.style.backgroundPosition = (tile % 4 * 100 / 3) + '% ' + (Math.floor(tile / 4) * 50) + '%';
      return image;
    }
    if (id === 'cottage-windows') return symbol('', 'gv-window-icon');
    const asset = { 'wish-tree-charm': 'wish-charm', 'wand-shop': 'wand-shop' }[id];
    if (!asset) return symbol(activity.landmark.icon, 'gv-landmark-glyph');
    const picture = element('img', 'gv-miniature gv-' + asset);
    picture.src = 'grove/' + asset + '.webp';
    picture.alt = '';
    return picture;
  }

  function adventureControl(saved, map) {
    const live = saved.visits.find(visit => visit.id === saved.activeVisitId);
    const seasonKey = views.selectedKey(saved);
    const controls = document.createDocumentFragment();
    if (live && (live.mapId || grove.id) === map.id) {
      controls.append(link('Resume visit', live.resume || path(live.id, 'welcome'), 'gv-button primary'));
      if (saved.activeRun) return controls;
    }
    controls.append(action(saved.activeRun ? 'Continue adventure' : 'Start adventure', async () => {
      const id = await state.startVisit(map.id, { seasonKey, expectedRunId: saved.activeRun?.id ?? null });
      if (!id) return '#quests';
      pendingArrival = { id, placeId: state.journey(state.read()).placeId };
      return path(id, 'map');
    }));
    return controls;
  }

  function arrive(id, placeId) {
    const destination = path(id, 'map');
    pendingArrival = { id, placeId };
    if (location.hash === destination) render(destination.slice(1));
    else location.hash = destination;
  }

  function worldMap(saved, progress, id, options = {}) {
    let travelVisit = id;
    const { map } = progress;
    return trailMap.create({
      map, season: progress.season, journey: state.journey(saved, map.id), progress, landmarkPicture, highlight: options.highlight,
      onTravel: options.readOnly ? undefined : async (destination, origin) => {
        travelVisit ??= await state.startVisit(map.id, {
          seasonKey: progress.quest.seasonKey, expectedRunId: progress.quest.runId
        });
        if (!travelVisit) return null;
        return state.travel(travelVisit, destination, origin);
      },
      onArrive: options.readOnly ? undefined : (placeId) => {
        if (options.afterTravel) return options.afterTravel(travelVisit, placeId);
        arrive(travelVisit, placeId);
      }
    });
  }

  function preparation(saved, map) {
    const back = () => map === grove ? link('Back to grove', '#grove', 'gv-link') :
      link('Back to ' + map.name, views.route('map', map), 'gv-link');
    screen.append(heading('Prepare to play', map.name), element('p', 'gv-lede', 'Mark the activities you have ready. Amor suggests the first three named activities you mark and fills any open spots with easy ideas. Do your own is always a separate choice.'));
    const pack = element('section', 'gv-packet');
    pack.append(element('h2', '', 'Two craft sheets'), pageLinks(starter));
    const book = window.WINTER_BOOK;
    const winter = element('section', 'gv-packet gv-winter');
    winter.append(
      element('h2', '', book.title),
      element('p', 'gv-page-ref', 'Family Grimoire starter · See page 10 for a weekend plan.'),
      pageLinks(book, 'Open PDF')
    );
    const printables = element('div', 'gv-printables');
    printables.append(pack, winter);
    screen.append(printables);
    if (!saved.activeRun) screen.append(views.seasonControl(saved));
    screen.append(row(adventureControl(saved, map), link('Find an activity', views.route('find', map), 'gv-link'), back()));
    const items = element('div', 'gv-prep-list');
    for (const { id } of activities) {
      const activity = views.activityFor(map, id);
      const card = element('article', 'gv-prep-card');
      const name = element('h2');
      name.append(symbol(activity.icon), document.createTextNode(activity.title));
      card.append(name, element('p', 'gv-materials', activity.materials.join(' · ')));
      activity.pages.forEach(page => card.append(pageLinks(page)));
      const ready = element('label', 'gv-ready');
      const box = element('input');
      box.type = 'checkbox';
      box.id = 'grove-ready-' + activity.id;
      box.checked = saved.readyIds.includes(activity.id);
      box.setAttribute('aria-label', 'Ready to play · ' + activity.title);
      box.addEventListener('change', async () => {
        await state.setReady(activity.id, box.checked);
        box.checked = state.read().readyIds.includes(activity.id);
        updateSaveNotice();
      });
      ready.append(box, document.createTextNode('Ready to play'));
      card.append(ready);
      items.append(card);
    }
    screen.append(items, row(adventureControl(saved, map), back()));
  }

  function finishButton(id, className = 'gv-button secondary') {
    return action('Finish for today', async () => {
      await state.finish(id);
      return path(id, 'close');
    }, className);
  }

  function visitFooter(id) {
    const footing = element('footer', 'gv-footer');
    footing.append(finishButton(id, 'gv-link'));
    screen.append(footing);
  }

  function welcomeCard(id, map) {
    screen.append(heading('Welcome to ' + map.name, 'Adventure Quest'), dialogue(map === grove ? welcome : map.byId[map.start].invitation),
      row(link('Enter ' + map.name, path(id, 'map'), 'gv-button primary')));
  }

  function stopPanel(place, progress, id, board) {
    const trails = progress.map;
    const panel = element('section', 'gv-stop-panel');
    const title = element('h2', '', place.name);
    title.id = 'grove-stop-heading';
    title.tabIndex = -1;
    panel.setAttribute('aria-labelledby', title.id);
    const restored = { gate: 'friendship-lantern', tree: 'wish-tree-charm', garden: 'wand-shop' };
    const chapter = seasons.chapters[progress.season];
    const restoredHere = progress.landmarks.includes(restored[place.id]);
    const seasonal = place.id === trails.start ? (trails === grove ? chapter.grove : chapter.village)
      : place.id === trails.skillPlaces.nature ? chapter.clue : null;
    const invitation = restoredHere ? restoredInvitations[place.id] :
      seasonal || place.invitation || stopInvitations[place.id];
    panel.append(element('p', 'gv-caption', 'You are here'), title, element('p', 'gv-stop-line', '“' + invitation + '”'));
    const local = element('div', 'gv-stop-activities');
    for (const activityId of place.activityIds) {
      local.append(activityOption(views.activityFor(trails, activityId), activity => choose(id, activity, 'map', trails), progress));
    }
    panel.append(local);
    const skills = window.groveCatalog.groups.filter(group => trails.skillPlaces[group.id] === place.id);
    for (const group of skills) {
      panel.append(link(group.title, views.route('map', trails, group), 'gv-link q-stop-skill'));
      panel.append(...views.discovery.links(trails, 'stop', group, progress.season));
    }
    if (skills.length) panel.append(...views.projects.links(trails, 'stop', skills));
    panel.append(element('h3', 'gv-trail-heading', 'Trails from here'));
    const exits = element('div', 'gv-exits');
    for (const neighbor of trails.neighbors(place.id, progress.landmarks)) {
      const edge = trails.edge(place.id, neighbor);
      const shortcut = edge.id === 'firefly-crossing';
      const exit = action('', () => {
        board.scrollIntoView({ block: 'nearest' });
        board.travelTo(neighbor);
      }, 'gv-exit' + (shortcut ? ' gv-exit-firefly' : ''));
      exit.dataset.destination = neighbor;
      exit.append(symbol(shortcut ? '✦' : '↗'), document.createTextNode(trails.byId[neighbor].name));
      if (shortcut) exit.append(element('small', '', 'Firefly Crossing'));
      exits.append(exit);
    }
    panel.append(exits);
    return panel;
  }

  function nextAdventure(quest, map, label, seasonKey, replay = false) {
    return action(label, async () => {
      const advanced = await state.nextQuest(quest.number, quest.runId, map.id, { seasonKey, replay });
      if (!advanced) return '#quests';
      if (location.hash === '#grove') render('grove');
      else return '#grove';
    });
  }

  function questEnding(panel, quest) {
    const { number, runId, story } = quest;
    const saved = state.read();
    const map = maps[quest.mapId];
    const other = Object.values(maps).find(item => item !== map);
    const seasonKey = views.selectedKey(saved);
    const next = state.nextStory(saved, map.id, seasonKey);
    const replay = state.nextStory(saved, map.id, seasonKey, true);
    const note = element('div', 'gv-ending');
    note.setAttribute('role', 'status');
    note.append(element('strong', '', 'Quest complete!'));
    const choices = element('section', 'gv-replay');
    choices.append(views.seasonControl(saved, true),
      element('p', '', 'Next in ' + map.name + ' · ' + next.title),
      element('p', '', 'A new adventure ends this visit and starts with fresh tasks and gems. Your family gems, projects and discoveries stay.'),
      row(nextAdventure(quest, map, 'Start next adventure', seasonKey),
        link('Visit ' + other.name, views.route('map', other))));
    if (replay) {
      const repeat = nextAdventure(quest, map, 'Replay this story', seasonKey, true);
      repeat.className = 'gv-button secondary';
      if (replay.title !== story.title) repeat.textContent += ' · ' + replay.title;
      choices.querySelector('.gv-actions').append(repeat);
    }
    panel.append(note, link('Keep playing this quest', views.route('skills', map), 'gv-link'), choices);
    state.celebrate(number, runId).then(first => {
      if (first && note.isConnected) {
        note.classList.add('gv-celebration');
        note.prepend(symbol('✦ ◆ ✦'));
        note.append(element('p', '', '“' + story.ending + '”'));
      }
      updateSaveNotice();
    });
  }

  function questPanel(id, quest, showIntro = false) {
    const panel = element('section', 'gv-quest');
    const { story, number, gems, goal, remaining } = quest;
    const line = element('div', 'gv-tally');
    const name = element('strong', '', 'Quest ' + number + ' · ' + story.title);
    name.append(element('small', 'gv-when', seasons.label(quest.seasonKey)));
    line.append(name);
    for (const [label, value, target] of [
      ['Gems', gems, goal], ['Tasks', story.tasks.length - remaining.length, story.tasks.length]
    ]) {
      const meter = element('label', '', label + ' ' + value + '/' + target);
      const bar = element('progress');
      bar.max = target;
      bar.value = Math.min(value, target);
      meter.append(bar);
      line.append(meter);
    }
    panel.append(line);
    if (showIntro && !quest.complete) panel.append(element('p', 'gv-intro', '“' + story.intro + '”'));
    if (remaining.length) {
      const list = element('details');
      const hint = gems >= goal ? 'Enough gems! ' : '';
      list.append(element('summary', '', hint + 'Choose a task still to do (' + remaining.length + ')'));
      const choices = element('div', 'gv-tasks');
      for (const key of remaining) {
        const map = maps[quest.mapId];
        const activity = views.activityFor(map, key);
        choices.append(action(activity.title, () => choose(id, activity, 'map', map), 'gv-button secondary'));
      }
      list.append(choices);
      panel.append(list);
    }
    if (!quest.complete && gems < goal) {
      const tip = remaining.length ? 'Every activity earns a gem, even repeats.' :
        'All tasks done! Play any activity to earn ' + (goal - gems) + ' more ' + (goal - gems === 1 ? 'gem.' : 'gems.');
      panel.append(element('p', '', tip));
    }
    if (quest.complete) questEnding(panel, quest);
    return panel;
  }

  function mapScreen(saved, progress, id, isEntry = false, skill) {
    const { map, preview, quest } = progress;
    const place = map.byId[state.journey(saved, map.id).placeId];
    const prep = map === grove ? '#grove/prep' : '#grove/prep/' + map.id;
    const top = element('div', 'gv-journey-header');
    top.append(heading(map.name, preview ? 'Map preview' : id && !quest.runId ? 'Free play' : 'Adventure Quest'), familyGems(progress.total));
    screen.append(top, views.navigation(saved, map, 'map', skill));
    if (map !== grove) screen.append(element('p', 'q-footnote', 'A first sketch of River Village for family play.'));
    if (preview) {
      const active = state.quest(saved);
      const about = element('section', 'gv-quest');
      about.append(element('strong', '', quest.story.title), element('p', '', quest.story.intro),
        element('p', '', active.complete ? 'Your current adventure is complete. Starting here will close any open visit.' :
          'Finish ' + active.story.title + ' before setting out here. Your current quest is safe while you look around.'));
      if (active.complete) about.append(views.seasonControl(saved, true),
        nextAdventure(active, map, 'Start adventure in ' + map.name, quest.seasonKey));
      screen.append(about, worldMap(saved, progress, null, { readOnly: true }), views.nodes(saved, progress, skill));
      return;
    }
    const showControls = isEntry && (!quest.complete || saved.activeVisitId);
    if (showControls) {
      if (!saved.activeRun) screen.append(views.seasonControl(saved));
      const controls = row(adventureControl(saved, map), link('Find an activity', views.route('find', map), 'gv-link'),
        link('Prepare to play', prep, 'gv-link'));
      controls.classList.add('gv-entry-controls');
      screen.append(controls);
      if (!saved.activeRun && saved.activeVisitId) {
        screen.append(element('p', 'q-footnote', 'Starting an adventure ends your free visit. Your family keeps its gems.'));
      }
    }
    if (id && !quest.runId) screen.append(views.contextLine(progress), link('Adventure Quest', views.route('map', map)));
    else screen.append(questPanel(id, quest, true));
    const hint = element('div', 'gv-map-guide', 'Tap a place to walk there with Amor. ');
    hint.append(action('Jump to skills', () => {
      const label = document.getElementById('quest-skill-heading');
      label.focus({ preventScroll: true });
      label.scrollIntoView({ block: 'start' });
    }, 'gv-link'));
    screen.append(hint);
    const board = worldMap(saved, progress, id);
    const panel = stopPanel(place, progress, id, board);
    const layout = element('div', 'gv-journey-layout');
    const sidebar = element('div', 'gv-journal');
    sidebar.append(panel, forkLinks(isEntry ? null : id, map));
    layout.append(board, sidebar);
    screen.append(layout, views.nodes(saved, progress, skill));
    if (!showControls) screen.append(row(link('Prepare to play', prep, 'gv-link')));
    if (map === grove) {
      const welcomeNote = element('details', 'gv-notes');
      welcomeNote.append(element('summary', '', 'Read Amor’s welcome'), dialogue(welcome));
      screen.append(welcomeNote);
    }
    if (progress.landmarks.length) {
      const changes = element('details', 'gv-notes');
      changes.append(element('summary', '', 'Discoveries on the map'), discoveryList(progress.landmarks, map));
      screen.append(changes);
    }
    if (saved.questHistory?.length) {
      const history = element('details', 'gv-notes');
      const list = element('ol');
      let start = saved.visits.findIndex(visit => visit.runId !== null);
      for (const item of saved.questHistory) {
        const entry = element('li', '', [item.title, maps[item.run?.mapId || grove.id].name,
          seasons.label(item.run?.seasonKey), gems(item.gems), item.restarted && 'Restarted'].filter(Boolean).join(' · '));
        const first = item.run?.startVisit ?? start;
        const visits = saved.visits.slice(first, item.endVisit);
        const reports = visits.map((visit, i) => link('Visit ' + (first + i + 1), path(visit.id, 'report'), 'gv-link'));
        entry.append(row(...reports));
        list.append(entry);
        start = item.endVisit;
      }
      history.append(element('summary', '', 'Past adventures (' + saved.questHistory.length + ')'), list);
      screen.append(history);
    }
    if (pendingArrival?.id === id && pendingArrival.placeId === place.id) {
      pendingArrival = null;
      queueMicrotask(() => {
        if (!panel.isConnected) return;
        panel.querySelector('h2').focus({ preventScroll: true });
        panel.querySelector('button')?.scrollIntoView({ block: 'nearest' });
      });
    }
  }

  function forkLinks(id, map) {
    function open(text, step) {
      return link(text, id ? path(id, step) : views.route(step, map));
    }
    return row(open('Pick from 3', 'three'), open('See all activities', 'all'),
      link('Find an activity', views.route('find', map), 'gv-link'));
  }

  function startCard(id, map) {
    screen.append(heading('Choose your path', map.name), dialogue(invitation), forkLinks(id, map));
  }

  async function choose(id, activity, from, map, skill, idea) {
    const origin = location.hash;
    const freePlay = ['all', 'three', 'guided', 'skill', 'idea'].includes(from);
    const before = state.read();
    const visitId = id || await state.startVisit(map.id, {
      freePlay, seasonKey: views.selectedKey(before), expectedRunId: before.activeRun?.id ?? null
    });
    if (location.hash !== origin) return;
    if (!visitId) return '#quests';
    const saved = state.read();
    const progress = views.context(saved, map.id);
    const destination = map.placeForActivity(activity.id);
    const openCard = async () => {
      if (location.hash !== origin) return;
      const attempt = await state.startAttempt(visitId, activity.id, activity.landmark.id, skill?.id, from === 'guided');
      if (attempt && idea) {
        gameIdeas.set(attempt, idea);
        await state.nameAttempt(visitId, attempt, idea.name);
      }
      if (location.hash === origin) location.hash = attempt ? path(visitId, 'activity', attempt) + '/' + from : '#grove';
    };
    if (state.journey(saved, map.id).placeId === destination) {
      await openCard();
      return;
    }
    const board = worldMap(saved, progress, visitId, { afterTravel: (_, placeId) => {
      if (placeId === destination) return openCard();
      arrive(visitId, placeId);
    } });
    board.classList.add('gv-transit-map');
    screen.replaceChildren(heading('On the trail to ' + map.byId[destination].name, map.name), board);
    const title = screen.querySelector('h1');
    title.focus({ preventScroll: true });
    title.scrollIntoView({ block: 'start' });
    const arrived = await board.travelTo(destination);
    if (!arrived && board.isConnected && location.hash === origin) render(origin.slice(1));
  }

  function activityOption(activity, onChoose, progress) {
    const button = action('', () => onChoose(activity), 'gv-option');
    button.append(symbol(activity.icon, 'gv-token'));
    const text = element('span', 'gv-option-copy');
    text.append(element('strong', '', activity.title));
    const count = progress.counts[activity.id];
    if (count) text.append(element('small', '', times(count)));
    button.append(text, symbol('›', 'gv-chevron'));
    return button;
  }

  function pickThree(saved, id, progress) {
    const { map, quest } = progress;
    screen.append(heading('Pick from 3', map.name), quest.runId ? questPanel(id, quest) : views.contextLine(progress));
    const list = element('div', 'gv-options gv-three');
    const onChoose = activity => choose(id, activity, 'three', map);
    const picks = seasons.chapters[progress.season].picks;
    for (const activityId of state.suggestions(saved.readyIds, picks, namedIds)) {
      list.append(activityOption(views.activityFor(map, activityId), onChoose, progress));
    }
    screen.append(list, row(link('See all activities', id ? path(id, 'all') : views.route('all', map)),
      action('Do your own', () => onChoose(byId.custom), 'gv-button secondary'),
      link('Back to map', id ? path(id, 'map') : views.route('map', map), 'gv-link')));
  }

  function allActivities(id, progress, saved, entering) {
    const { map, quest } = progress;
    screen.append(heading(saved ? 'Quick activities' : 'See all activities', map.name), views.contextLine(progress));
    const onChoose = activity => choose(id, activity, 'all', map);
    if (saved) {
      const resume = views.resume(saved);
      if (resume && /\/(activity|project)\//.test(resume)) {
        screen.append(row(link('Resume your activity', resume, 'gv-button primary')));
      }
      screen.append(views.quick.instantShelf(entering, map), element('h2', 'gv-subheading', 'More activities'));
    }
    const finder = link('Find an activity', views.route('find', map), 'gv-link');
    if (id) screen.append(row(link('Back to map', path(id, 'map'), 'gv-link'), link('Pick from 3', path(id, 'three'), 'gv-link'), finder));
    else screen.append(row(link('Pick from 3', views.route('three', map), 'gv-link'), finder,
      link('Adventure Quest', views.route('map', map), 'gv-link'), link('Back to Quests', '#quests', 'gv-link')));
    const directory = element('div', 'gv-directory');
    for (const group of window.groveCatalog.groups) {
      const section = element('details', 'gv-group');
      const summary = element('summary');
      summary.append(element('strong', '', group.title), element('span', '', group.hint));
      const list = element('div', 'gv-options');
      for (const key of group.ids) list.append(activityOption(views.activityFor(map, key), onChoose, progress));
      const collection = window.quickPlay.forSkill(group.id);
      if (collection) list.append(link(collection.label, window.quickPlay.address(collection.id)));
      section.append(summary, list);
      directory.append(section);
    }
    screen.append(directory);
    if (quest.runId) screen.append(questPanel(id, quest));
  }

  function activityCard(id, attempt, from, progress) {
    const { map, quest } = progress;
    const activity = views.activityFor(map, attempt.activityId, progress.season);
    const skill = window.groveCatalog.groups.find(group => group.id === attempt.skillId);
    const guide = attempt.guided && window.groveCatalog.guides.find(item => item.activityId === activity.id);
    const back = skill ? views.route(guide ? 'skills' : 'map', map, skill) : path(id, from);
    screen.append(heading(guide ? guide.title : activity.title, map.byId[map.placeForActivity(activity.id)].name),
      views.contextLine(progress), attempt.memoryId ? memories.inspiration(attempt) : dialogue(activity.invitation));
    if (gameIdeas.has(attempt.id)) views.showIdea(gameIdeas.get(attempt.id));
    if (guide) {
      const steps = element('ol', 'q-prompts');
      guide.steps.forEach(step => steps.append(element('li', '', step)));
      screen.append(steps);
    }
    const notes = element('section', 'gv-setout');
    notes.append(element('h2', '', 'For the parent'));
    const materials = element('ul', 'gv-material-list');
    activity.materials.forEach(material => materials.append(element('li', '', material)));
    notes.append(materials);
    if (activity.parentTip) notes.append(element('p', '', activity.parentTip));
    activity.pages.forEach(page => notes.append(pageLinks(page)));
    screen.append(notes);
    const input = activity.id === 'custom' ? customName(id, attempt) : null;
    screen.append(row(action('We did it!', async () => {
      const confirmed = await state.confirm(id, attempt.id, input?.value);
      return confirmed ? path(id, 'reward', attempt.id) : '#grove';
    }), link('Choose again', back, 'gv-button secondary')));
    if (quest.runId) screen.append(questPanel(id, quest));
    screen.append(views.navigation(state.read(), map, 'map', skill));
  }

  function customName(id, attempt) {
    const label = element('label', 'gv-custom', attempt.memoryId ? 'Name for this play' : 'Name your activity (optional)');
    const input = element('input');
    input.id = 'grove-custom-name';
    input.type = 'text';
    input.maxLength = 100;
    input.value = attempt.name || '';
    input.addEventListener('input', () => state.nameAttempt(id, attempt.id, input.value, attempt.completed).then(updateSaveNotice));
    label.append(input);
    screen.append(label);
    return input;
  }

  function rewardCard(saved, visit, attempt, progress) {
    const { map, quest } = progress;
    const activity = views.activityFor(map, attempt.activityId, progress.season);
    const earned = state.reward(saved, visit.id, attempt.id);
    const village = earned.first ? 'Look what appeared in River Village! What should we try next?' :
      'Another village adventure! What was your favorite part?';
    const quick = attempt.quickId && window.quickPlay.get(attempt.quickId);
    const instant = quick?.category === 'games';
    const game = quick || (attempt.holidayId && views.side.game(attempt.holidayId));
    const message = game ? game.result :
      attempt.project ? 'You finished ' + attempt.project.title + '! What was your favorite part?' :
      attempt.levelId ? 'Thanks for taking time to notice the world with me. What shall we look for next time?' :
      map !== grove ? village : earned.first ? activity.firstReward : activity.repeatReward;
    screen.append(heading('+1 magic gem', map.byId[map.placeForActivity(activity.id)].name), dialogue(message));
    const summary = element('div', 'gv-reward-summary');
    summary.append(element('h2', '', attempt.quickTitle || attempt.holidayTitle || (earned.first ? map.discoveryTitle(activity) : activity.title)),
      element('p', '', instant ? window.instantGames.modes[quick.mode] + ' · Quick game' :
        quick?.category === 'wonders' ? (quick.experiment ? 'Experiment' : 'Pretend magic') + ' · ' + quick.time :
        activity.title + ' · ' + times(progress.counts[activity.id])), familyGems(progress.total));
    const foundCrossing = map === grove && earned.first && activity.id === 'pine-cone';
    if (foundCrossing) summary.append(element('p', 'gv-new-crossing', '✦ Firefly Crossing is open. Follow the lights from the Wish Tree to the Wand Garden.'));
    screen.append(summary);
    if (instant) {
      const again = row(link('More quick games', '#grove/activities'), link('Play again', window.quickPlay.address('games', quick)),
        link('Keep a family memory', '#quests/memories/new', 'gv-link'));
      if (quick.mode === 'movement') again.prepend(link('Indoor movement', window.quickPlay.address('movement')));
      screen.append(again);
    } else if (quick) {
      const label = window.quickPlay.group(quick.category).label;
      screen.append(row(link(label, window.quickPlay.address(quick.category)),
        link('Keep a family memory', '#quests/memories/new', 'gv-link')));
    }
    views.side.reward(saved, attempt);
    views.winter.offerSpark(saved, visit, attempt);
    if (attempt.project) views.projects.reward(saved, visit, attempt, progress);
    if (visit.runId === null) screen.append(element('p', 'q-context', 'Free play · One gem added to the family total.'));
    if (!visit.closed && quest.runId) screen.append(questPanel(visit.id, quest));
    if (attempt.levelId) views.discovery.reward(visit, attempt, progress);
    const board = worldMap(saved, progress, visit.id, { readOnly: visit.closed, highlight: earned.first ? activity.landmark.id : undefined });
    if (!visit.closed && activity.id === 'custom' && !quick) customName(visit.id, attempt);
    if (visit.closed) screen.append(row(link('Visit report', path(visit.id, 'report'), 'gv-button primary')));
    else {
      const controls = row(link('Choose another activity', path(visit.id, 'map')), finishButton(visit.id));
      if (foundCrossing && state.journey(saved, map.id).placeId === 'tree') {
        controls.prepend(action('Walk Firefly Crossing', () => {
          board.scrollIntoView({ block: 'center' });
          board.travelTo('garden');
        }));
      }
      const skill = window.groveCatalog.groups.find(group => group.id === attempt.skillId);
      if (skill && (attempt.project?.origin || attempt.origin) !== 'map') controls.prepend(link('Back to ' + skill.title, views.route('map', map, skill)));
      screen.append(controls, views.navigation(saved, map, 'map', skill));
    }
    const mapPanel = element('div', 'gv-reward-map');
    mapPanel.append(board);
    screen.append(mapPanel);
  }

  function discoveryList(ids, map) {
    const list = element('ul', 'gv-discoveries');
    for (const id of ids) {
      const activity = activities.find(item => item.landmark.id === id);
      if (!activity) continue;
      const item = element('li');
      item.append(landmarkPicture(activity), document.createTextNode(map.discoveryTitle(activity)));
      list.append(item);
    }
    return list;
  }

  function closing(id, map) {
    screen.append(heading('See you soon', map.name), dialogue(goodbye), row(link('See visit report', path(id, 'report'), 'gv-button primary')));
  }

  function updateSaveNotice() {
    if (!screen.hidden && !state.storageAvailable() && !document.getElementById('grove-save-notice')) {
      const note = element('p', 'gv-notice', 'Browser saving is unavailable. You can keep playing while this page stays open.');
      note.id = 'grove-save-notice';
      note.setAttribute('role', 'status');
      screen.prepend(note);
    }
  }

  function render(hash, remember = true) {
    const saved = state.read();
    const [root, id, step, attemptId, source] = hash.split('/');
    const visit = saved.visits.find(item => item.id === id);
    screen.replaceChildren();
    // Looking back uses the in-memory projection of older saves. Even a
    // stale report link must never send the active visit to the map.
    if (root === 'quests' && (id === 'visits' || id === 'memories')) {
      if (id === 'memories') memories.render(saved, hash);
      else reports.recent(saved, step);
      updateSaveNotice();
      return;
    }
    if (root === 'grove' && step === 'report') {
      const record = state.findVisit(saved, id);
      if (record?.closed && attemptId === undefined) reports.show(saved, record);
      else reports.missing(saved);
      updateSaveNotice();
      return;
    }
    if (hash !== 'quests' && hash !== 'grove/activities' && !(root === 'quests' && ['side', 'quick'].includes(id)) &&
        state.needsMigration()) state.migrate().then(updateSaveNotice);
    if (root === 'quests') {
      views.render(hash, saved);
      updateSaveNotice();
      return;
    }
    const progress = views.context(saved, visit ? visit.mapId || grove.id : state.mapId(saved));
    if (visit) {
      const key = state.visitSeason(saved, visit);
      if (key) progress.season = seasons.nameOf(key);
      if (visit.closed && visit.runId !== saved.activeRun?.id) progress.quest.landmarks = [];
    }
    if (id === 'activities') allActivities(null, progress, saved, remember);
    else if (id === 'prep') preparation(saved, !saved.activeRun && Object.hasOwn(maps, step) ? maps[step] : progress.map);
    else if (!visit || !step) mapScreen(saved, progress, saved.activeRun ? saved.activeVisitId : null, true);
    else {
      const attempt = state.allAttempts(visit).find(item => item.id === attemptId);
      const draft = saved.projects?.find(item => item.id === attemptId && item.visitId === visit.id);
      let current = step;
      if (['activity', 'reward', 'project'].includes(step) && attempt?.completed) current = 'reward';
      else if (visit.closed) current = step === 'close' ? 'close' : 'report';
      else if (step === 'project' && !draft) current = 'map';
      else if (step === 'close') current = 'map';
      else if ((step === 'activity' || step === 'reward') && !attempt) current = 'all';
      else if (step === 'reward') current = 'activity';
      if (current !== step) {
        const target = path(id, current, ['activity', 'reward'].includes(current) ? attemptId : '');
        history.replaceState(history.state, '', target);
      }
      switch (current) {
        case 'welcome': welcomeCard(id, progress.map); break;
        case 'map': mapScreen(saved, progress, id); break;
        case 'start': startCard(id, progress.map); break;
        case 'three': pickThree(saved, id, progress); break;
        case 'all': allActivities(id, progress); break;
        case 'project': views.projects.session(visit, draft, progress); break;
        case 'activity':
          if (attempt.levelId) views.discovery.session(visit, attempt, progress);
          else activityCard(id, attempt, ['map','three'].includes(source) ? source : 'all', progress);
          break;
        case 'reward': rewardCard(saved, visit, attempt, progress); break;
        case 'close': closing(id, progress.map); break;
        case 'report': reports.show(saved, visit); break;
        default: mapScreen(saved, progress, id);
      }
      if (!visit.closed) {
        if (current !== 'reward' && current !== 'project' && !(current === 'activity' && attempt.levelId)) visitFooter(id);
        if (remember && !attempt?.holidayId && !attempt?.quickId) state.setResume(id, location.hash).then(updateSaveNotice);
      }
    }
    updateSaveNotice();
  }

  window.addEventListener('storage', event => {
    if (screen.hidden || (event.key !== null && event.key !== state.key && event.key !== state.memoryKey)) return;
    // Keep an unsaved draft and its original revision until Save or Cancel.
    if (screen.querySelector('#memory-form, #winter-own[open], .qp-fields')) return;
    if (event.key === state.memoryKey && !screen.querySelector('[data-memories]')) return;
    const active = document.activeElement;
    const selector = active?.id || '';
    const oldStart = active?.type === 'text' ? active.selectionStart : null;
    const oldEnd = oldStart !== null ? active.selectionEnd : null;
    render(location.hash.slice(1), false);
    const replacement = selector && document.getElementById(selector);
    if (replacement) {
      replacement.focus({ preventScroll: true });
      if (oldStart !== null) replacement.setSelectionRange(oldStart, oldEnd);
    }
  });

  window.groveView = { render };
})();
