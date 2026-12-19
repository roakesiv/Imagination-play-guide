// Invitations and field guides are read-only. A chosen challenge starts one visit attempt.
window.createDiscoveryViews = function ({ screen, element, link, action, row, heading,
  pageLinks, path, route, contextLine, context, updateSaveNotice }) {
  const { levels, groups, byId } = window.groveCatalog;
  const { maps } = window.groveTrails;
  const state = window.groveState;
  const labels = { seen: 'Seen', heard: 'Heard / clue', unsure: 'Not sure' };
  // A storage event can redraw this screen while a family types in another card.
  // Keep selection local to this tab. Shared notes live only on the attempt.
  let selection;
  const levelFor = attempt => levels.find(level => level.view === 'discovery' && level.id === attempt.levelId);
  const cardFor = (level, id) => level.cards.find(card => card.id === id);
  const challengeFor = (level, attempt) => level.challenges.find(item => item.id === attempt.challengeId);
  const stop = (level, map) => map.byId[map.skillPlaces[level.skillId]];
  const address = (level, map, origin, view = 'level') =>
    ['#quests', view, map.id, level.id, origin].join('/');

  function picture(level, card) {
    if (!card?.tile) {
      const mystery = element('span', 'wd-picture wd-mystery', '?');
      mystery.setAttribute('aria-hidden', 'true');
      return mystery;
    }
    const art = element('span', 'wd-picture');
    const index = card.tile - 1;
    art.style.backgroundImage = 'url("' + level.art + '")';
    art.style.backgroundPosition = (index % 4 * 100 / 3) + '% ' + (Math.floor(index / 4) * 25) + '%';
    art.setAttribute('aria-hidden', 'true');
    return art;
  }

  function links(map, origin, skill, season = window.groveSeasons.nameOf(state.quest(state.read(), map.id).seasonKey)) {
    const entries = [];
    const others = [];
    for (const level of levels) {
      if (level.view !== 'discovery' || !level.mapIds.includes(map.id) || (skill && skill.id !== level.skillId)) continue;
      if (level.seasons && !level.seasons.includes(season)) {
        if (origin === 'skills') others.push(link(level.title, address(level, map, origin), 'gv-link'));
        continue;
      }
      const entry = link('', address(level, map, origin), 'wd-entry');
      const copy = element('span');
      copy.append(element('strong', '', level.title), element('small', '',
        stop(level, map).name + ' · ' + (origin === 'skills' ? 'Explore by a window or on a walk' : 'Field guide')));
      entry.append(picture(level, cardFor(level, level.challenges[0].cardId)), copy, element('span', '', '›'));
      entries.push(entry);
    }
    if (others.length) {
      const more = element('details', 'gv-notes');
      more.append(element('summary', '', 'Explore other seasons'), row(...others));
      entries.push(more);
    }
    return entries;
  }

  function returnLink(level, map, origin, visit) {
    const skill = groups.find(group => group.id === level.skillId);
    if (origin === 'world') return link('Back to World Adventures', route('world', map, skill), 'gv-link');
    if (origin === 'skills') return link('Back to Special Skill Quests', route('skills', map, skill), 'gv-link');
    if (origin === 'stop') return link('Back to ' + stop(level, map).name,
      visit && !visit.closed ? path(visit.id, 'map') : route('map', map), 'gv-link');
    return link('Back to ' + skill.title, route('map', map, skill), 'gv-link');
  }

  function navigation(level, map, origin, visit, guide = false) {
    const bar = element('nav', 'q-nav');
    bar.setAttribute('aria-label', 'Discovery');
    bar.append(returnLink(level, map, origin, visit),
      link(guide ? level.title : 'Our field guide', address(level, map, origin, guide ? 'level' : 'collection'), 'gv-link'),
      link('Adventure Quest', route('map', map), 'gv-link'));
    return bar;
  }

  function printKit(level) {
    if (!level.sheet) return document.createDocumentFragment();
    const kit = element('section', 'gv-packet wd-kit');
    kit.append(element('h2', '', level.sheet.title),
      element('p', '', 'Optional print kit · Cards on pages 2–5 and 12, challenges on 6–7, field records on 8–9. Keep a drawing on page 9 for your Grimoire.'),
      pageLinks(level.sheet, 'Open PDF'));
    return kit;
  }

  function observationList(level, items) {
    const list = element('ul', 'wd-records');
    for (const item of items) {
      const card = cardFor(level, item.cardId);
      const line = element('li');
      const copy = element('div');
      copy.append(element('strong', '', card?.title || item.cardId), document.createTextNode(' · ' + labels[item.status]));
      if (item.note) copy.append(element('p', '', item.note));
      line.append(picture(level, card), copy);
      list.append(line);
    }
    return list;
  }

  function actionTitle(level, attempt, fallback = byId[attempt.activityId].title) {
    // The original walk ID still earns the same task and landmark in every season.
    return attempt.activityId === 'winter-walk' && !level.seasons?.includes('winter')
      ? level.actionLabels[attempt.activityId] : fallback;
  }

  function collection(level, saved, map, origin) {
    screen.append(heading('Our field guide', level.title), navigation(level, map, origin, null, true),
      element('p', 'gv-lede', 'Clues from both maps and all seasons stay in this browser. Looking back adds no gems.'));
    const pages = element('div', 'wd-history');
    for (const visit of [...saved.visits].reverse()) {
      for (const attempt of [...visit.attempts].reverse()) {
        if (!attempt.levelId) continue;
        const source = levelFor(attempt);
        if (!source || (source.guideId || source.id) !== (level.guideId || level.id)) continue;
        const place = maps[visit.mapId || 'amor-grove'];
        if (!visit.closed && !attempt.completed && place === map) {
          screen.append(link('Resume discovery · ' + source.title, path(visit.id, 'activity', attempt.id), 'gv-button primary'));
        }
        if (!attempt.observations.length) continue;
        const page = element('article', 'q-panel');
        const caption = attempt.completed ? actionTitle(source, attempt) : visit.closed ? 'Notes only' : 'In progress';
        const season = state.visitSeason(saved, visit);
        const location = [place.name, stop(source, place).name];
        if (season) location.push(window.groveSeasons.label(season));
        page.append(element('p', 'gv-caption', location.join(' · ')),
          element('h2', 'gv-subheading', challengeFor(source, attempt)?.title || source.title),
          element('p', '', caption), observationList(source, attempt.observations));
        pages.append(page);
      }
    }
    if (pages.childElementCount) screen.append(pages);
    else screen.append(element('p', 'q-context', 'Your first clue can be a mystery. Pick a challenge and mark a card to keep it here.'));
    screen.append(link('Choose a challenge', address(level, map, origin)), printKit(level));
  }

  function invitation(level, saved, progress, origin, pending) {
    const { map, preview, quest } = progress;
    screen.append(heading(level.title, map.name + ' · ' + stop(level, map).name),
      navigation(level, map, origin), element('p', 'wd-invitation', '“' + level.invitation + '” — Amor'));
    if (preview) {
      const current = maps[saved.activeRun.mapId];
      screen.append(element('p', 'q-context', 'Map preview · Your adventure is in ' + current.name + '.'),
        link('Play on ' + current.name, address(level, current, origin), 'gv-button primary'));
    } else {
      screen.append(contextLine(progress));
      const intro = element('section', 'wd-intro');
      intro.append(element('h2', 'gv-subheading', pending ? 'Pick up where you left off' : 'Choose one challenge'),
        element('p', '', '2–5 minutes · A window or a nearby path is enough. No equipment needed. Stay with a grown-up, away from banks and floodwater. Watch quietly. Leave plants and animals where they are.'));
      screen.append(intro);
      if (pending) {
        screen.append(link('Resume discovery · ' + (challengeFor(level, pending)?.title || level.title),
          path(saved.activeVisitId, 'activity', pending.id), 'gv-button primary'),
          element('p', 'gv-lede', 'Or pick another challenge below. Your clues stay with this outing.'));
      } else if (!saved.activeRun && saved.activeVisitId && state.mapId(saved) !== map.id) {
        screen.append(element('p', 'gv-notice', 'Choosing a challenge here will end free play on your other map. Your notes and gems stay with you.'));
      }
      const choices = element('div', 'wd-challenges');
      const rank = item => item.id === level.featured?.[progress.season] ? 0 : 1;
      for (const item of [...level.challenges].sort((a, b) => rank(a) - rank(b))) {
        if (item.id === pending?.challengeId) continue;
        const button = action('', async () => {
          if (pending) {
            const changed = await state.changeChallenge(saved.activeVisitId, pending.id, item.id);
            selection = null;
            return changed ? path(saved.activeVisitId, 'activity', pending.id) : '#quests';
          }
          const attempt = await state.startLevel(map.id, level.id, item.id, origin, quest.runId, quest.seasonKey);
          return attempt ? path(attempt.visitId, 'activity', attempt.attemptId) : '#quests';
        }, 'wd-challenge');
        const copy = element('span');
        copy.append(element('strong', '', item.title), element('span', '', item.prompt));
        button.append(picture(level, cardFor(level, item.cardId)), copy);
        choices.append(button);
      }
      screen.append(choices);
    }
    screen.append(printKit(level));
  }

  function render(hash, saved) {
    const [, view, mapId, levelId, origin, extra] = hash.split('/');
    if (!['level', 'collection'].includes(view) || !['map', 'world', 'skills', 'stop'].includes(origin) || extra !== undefined) return false;
    const level = levels.find(item => item.id === levelId && item.view === 'discovery' && item.mapIds.includes(mapId));
    if (!level) return false;
    const progress = context(saved, mapId);
    const current = saved.visits.find(item => item.id === saved.activeVisitId);
    const pending = current && (current.mapId || 'amor-grove') === mapId &&
      current.attempts.find(item => item.levelId === level.id && !item.completed);
    if (view === 'collection') collection(level, saved, progress.map, origin);
    else invitation(level, saved, progress, origin, pending);
    return true;
  }

  function notebook(level, visitId, attempt, initialCard, finishPanel) {
    const explorer = state.side.current(state.read(), 'nature');
    const found = new Set(explorer?.entries.map(entry => entry.cardId));
    const body = element('section', 'wd-notebook');
    const filters = element('div', 'wd-filters');
    const deck = element('div', 'wd-deck');
    const editor = element('div', 'wd-editor');
    const records = element('div', 'wd-notes');
    const notice = element('p', 'wd-notice');
    notice.setAttribute('role', 'status');
    let selected = initialCard;
    let items = attempt.observations;
    const find = card => items.find(item => item.cardId === card.id);
    function control(label, callback, className) {
      const button = element('button', className, label);
      button.type = 'button';
      button.addEventListener('click', callback);
      return button;
    }

    function refresh() {
      records.replaceChildren();
      if (items.length) records.append(element('h3', 'gv-subheading', 'This outing · ' + items.length),
        observationList(level, items));
      for (const button of deck.children) {
        const saved = items.some(item => item.cardId === button.dataset.card);
        button.classList.toggle('recorded', saved);
        const title = cardFor(level, button.dataset.card).title;
        button.setAttribute('aria-label', title + (saved ? ' · recorded' : '') +
          (explorer && !explorer.complete && found.has(button.dataset.card) ? ' · already counted' : ''));
      }
    }

    async function save(card, status, note) {
      const ok = await state.observe(visitId, attempt.id, card.id, status, note);
      if (!body.isConnected) return;
      if (!ok) {
        notice.textContent = 'This outing has ended. Return to your field guide.';
        return;
      }
      const saved = state.read().visits.find(item => item.id === visitId);
      items = saved.attempts.find(item => item.id === attempt.id).observations;
      refresh();
      notice.textContent = status ? (state.storageAvailable() ? 'Saved' : 'On this page only') +
        ' · ' + card.title + ' · ' + labels[status] : 'Removed from this outing.';
    }

    function edit(card) {
      selected = card;
      selection = { attemptId: attempt.id, cardId: card.id };
      for (const button of deck.children) button.setAttribute('aria-pressed', String(button.dataset.card === card.id));
      const current = find(card);
      const title = element('h3', 'gv-subheading', card.title);
      const mark = element('div', 'wd-marks');
      const note = element('div', 'wd-note');
      const label = element('label', '', 'Our words (optional)');
      const input = element('input');
      input.type = 'text';
      input.id = 'wd-note-' + card.id;
      label.htmlFor = input.id;
      input.maxLength = 100;
      input.autocomplete = 'off';
      input.value = current?.note || '';
      input.placeholder = 'What did you notice?';
      input.addEventListener('input', () => {
        const item = find(card);
        if (item) save(card, item.status, input.value).then(updateSaveNotice);
      });
      const remove = action('Remove this observation', async () => {
        await save(card, null, '');
        if (card === selected) {
          edit(card);
          editor.querySelector('button').focus();
        }
      }, 'gv-link');
      note.append(label, input, remove);
      note.hidden = !current;
      for (const [key, label] of Object.entries(labels)) {
        const button = control(label, async () => {
          await save(card, key, input.value);
          updateSaveNotice();
          if (card !== selected || !mark.isConnected) return;
          for (const item of mark.children) item.setAttribute('aria-pressed', String(item === button));
          note.hidden = false;
        }, 'wd-mark');
        button.setAttribute('aria-pressed', String(current?.status === key));
        mark.append(button);
      }
      const clue = element('div', 'wd-clue');
      const copy = element('div');
      copy.append(title, element('p', '', card.hint));
      clue.append(picture(level, card), copy);
      editor.replaceChildren(clue, mark, note);
    }

    function showGroup(group, card) {
      for (const filter of filters.children) filter.setAttribute('aria-pressed', String(filter.textContent === group));
      deck.replaceChildren();
      for (const choice of level.cards.filter(item => item.group === group)) {
        const button = control('', () => {
          edit(choice);
          editor.scrollIntoView({ block: 'nearest' });
        }, 'wd-tile');
        button.dataset.card = choice.id;
        button.append(picture(level, choice), element('span', '', choice.title));
        if (explorer && !explorer.complete && found.has(choice.id)) {
          button.append(element('small', 'sq-found', 'Already counted'));
        }
        deck.append(button);
      }
      edit(card || cardFor(level, deck.firstChild.dataset.card));
      refresh();
    }

    for (const group of new Set(level.cards.map(item => item.group))) {
      filters.append(control(group, () => showGroup(group), 'wd-filter'));
    }
    const mystery = control('Record a mystery clue', () => {
      const card = cardFor(level, 'mystery');
      showGroup(card.group, card);
      editor.querySelector('button').focus();
    }, 'gv-link');
    const skip = control('Skip to finish', () => {
      finishPanel.querySelector('legend').focus({ preventScroll: true });
      finishPanel.scrollIntoView({ block: 'nearest' });
    }, 'gv-link');
    const chooser = element('div', 'wd-choices');
    chooser.append(element('h2', 'gv-subheading', 'What did you notice?'),
      element('p', '', 'Pick a card and tap a mark to save it. These are possible matches. You can skip this step.'),
      row(mystery, skip), filters, deck);
    if (explorer && !explorer.complete) {
      chooser.querySelector('p').after(element('p', 'sq-found', 'Nature Explorer · ' + explorer.count +
        ' of 7 clues. New cards count when you finish this outing.'));
    }
    const detail = element('div');
    detail.append(editor, notice, records);
    body.append(chooser, detail);
    const remembered = selection?.attemptId === attempt.id && cardFor(level, selection.cardId);
    const first = remembered || initialCard;
    showGroup(first.group, first);
    return body;
  }

  function finish(level, visit, attempt) {
    const section = element('section', 'wd-finish');
    const options = element('fieldset');
    const legend = element('legend', 'gv-subheading', 'What did you do together?');
    legend.tabIndex = -1;
    options.append(legend);
    const button = action('Finish our discovery', async () => {
      const choice = options.querySelector(':checked');
      if (!choice) return;
      const ok = await state.confirm(visit.id, attempt.id, undefined, choice.value);
      return ok ? path(visit.id, 'reward', attempt.id) : '#quests';
    });
    button.disabled = true;
    for (const id of level.actions) {
      const label = element('label');
      const radio = element('input');
      radio.type = 'radio';
      radio.name = 'discovery-action';
      radio.value = id;
      radio.addEventListener('change', () => { button.disabled = false; });
      label.append(radio, document.createTextNode(level.actionLabels[id]));
      options.append(label);
    }
    section.append(options, element('p', '', 'Finish once for one gem. No sightings or notes required.'), button);
    return section;
  }

  function session(visit, attempt, progress) {
    const level = levelFor(attempt);
    const item = level && challengeFor(level, attempt);
    if (!item || level.version !== attempt.levelVersion) {
      screen.append(heading('This challenge has changed'), link('Return to Quests', '#quests'));
      return;
    }
    const { map } = progress;
    const card = cardFor(level, item.cardId);
    const prompt = element('div', 'wd-prompt');
    prompt.append(picture(level, card), element('p', '', item.prompt));
    const finishPanel = finish(level, visit, attempt);
    const nav = navigation(level, map, attempt.origin, visit);
    nav.append(link('Change challenge', address(level, map, attempt.origin), 'gv-link'));
    screen.append(heading(item.title, level.title + ' · ' + stop(level, map).name),
      nav, contextLine(progress), prompt,
      notebook(level, visit.id, attempt, card, finishPanel), finishPanel,
      returnLink(level, map, attempt.origin, visit), printKit(level));
  }

  function reward(visit, attempt, progress) {
    const level = levelFor(attempt);
    if (!level) return;
    const { map, quest } = progress;
    const result = element('section', 'wd-result');
    result.append(element('h2', 'gv-subheading', challengeFor(level, attempt)?.title || level.title),
      element('p', '', (attempt.goalCredit ? 'Quest task completed · ' : 'Activity · ') + actionTitle(level, attempt)));
    if (attempt.observations.length) result.append(observationList(level, attempt.observations));
    result.append(row(returnLink(level, map, attempt.origin, visit),
      link('Our field guide', address(level, map, attempt.origin, 'collection'), 'gv-link'),
      link('New discovery', address(level, map, attempt.origin))));
    if (!visit.closed && !quest.runId) result.append(link('Adventure Quest', route('map', map), 'gv-link'));
    screen.append(result);
  }

  function reportLabel(attempt, title) {
    const level = levelFor(attempt);
    return level ? (challengeFor(level, attempt)?.title || level.title) + ' · ' + actionTitle(level, attempt) : title;
  }

  function reportNotes(visit, map) {
    const notes = element('details', 'gv-notes');
    const guide = visit.attempts.find(attempt => attempt.levelId && levelFor(attempt));
    for (const attempt of visit.attempts) {
      if (!attempt.observations?.length) continue;
      const level = levelFor(attempt);
      const title = level && challengeFor(level, attempt)?.title;
      notes.append(element('h3', '', title || 'Wildlife clues'),
        observationList(level || { cards: [] }, attempt.observations));
    }
    if (notes.childElementCount) {
      notes.prepend(element('summary', '', 'Wildlife notes from this visit'));
      screen.append(notes);
    }
    if (guide) {
      const level = levelFor(guide);
      screen.append(row(link('Our field guide', address(level, map, guide.origin, 'collection'), 'gv-link'),
        link(level.title, address(level, map, guide.origin), 'gv-link')));
    }
  }

  return { render, links, session, reward, reportLabel, reportNotes, picture };
};
