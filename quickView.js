window.createQuickView = function ({ screen, element, link, action, row, heading, path, context,
  route, projects, side }) {
  const state = window.groveState;
  const { groups, group, items, get, picture, address, bookmark } = window.quickPlay;
  const games = window.instantGames;
  const wonders = window.wonderPlay.items;
  const cardLink = item => address(item.category, item);
  const secondary = 'gv-button secondary';
  const crafts = items.filter(item => item.category === 'crafts');
  const recipes = items.filter(item => item.category === 'baking');
  const method = item => item.heat ? 'Oven' : 'No oven';
  const selections = { crafts: '', baking: '' };
  const cursorKey = 'imagination-play.quick-games.next';
  let currentTrio;
  let nextRound;

  function rotate() {
    // Only the next round number survives a refresh in this tab.
    if (nextRound === undefined) {
      try {
        const stored = Number(window.sessionStorage.getItem(cursorKey) ?? NaN);
        if (Number.isInteger(stored) && stored >= 0 && stored < games.cycles * games.rounds) nextRound = stored;
      } catch { /* Session storage can be disabled for local files. */ }
      nextRound ??= Math.floor(Math.random() * games.cycles) * games.rounds;
    }
    currentTrio = games.trio(nextRound);
    nextRound = (nextRound + 1) % (games.cycles * games.rounds);
    try { window.sessionStorage.setItem(cursorKey, String(nextRound)); } catch { /* Keep rotating in memory. */ }
  }

  function gameCard(item) {
    const card = link('', cardLink(item), 'qp-game');
    card.dataset.quick = item.id;
    const caption = element('span');
    caption.append(element('small', '', games.modes[item.mode] + ' · ' + item.time), element('strong', '', item.title));
    card.append(picture(item), caption, element('span', 'qp-invite', '“' + item.prompt + '”'));
    return card;
  }

  function collectionLink(href, title, example, description) {
    const card = link('', href, 'qp-collection');
    example.setAttribute('aria-hidden', 'true');
    const copy = element('span');
    copy.append(element('strong', '', title), element('small', '', description));
    const arrow = element('span', '', '→');
    arrow.setAttribute('aria-hidden', 'true');
    card.append(example, copy, arrow);
    return card;
  }

  function quickLink(category, item, description) {
    return collectionLink(address(category), group(category).title, picture(item), description);
  }

  function instantShelf(entering, map) {
    // A storage event from another tab keeps the same suggestions on screen.
    if (entering || !currentTrio) rotate();
    const section = element('section', 'qp-instant');
    const list = element('div', 'qp-games');
    list.append(...currentTrio.map(gameCard));
    const swap = action('Give me three more', () => {
      rotate();
      list.replaceChildren(...currentTrio.map(gameCard));
      list.firstElementChild.focus({ preventScroll: true });
      list.scrollIntoView({ block: 'nearest' });
    });
    const choices = element('div', 'qp-collections');
    const family = window.groveCatalog.levels.find(level => level.id === 'family-traditions');
    const bakes = recipes.filter(item => item.heat).length;
    choices.append(quickLink('wonders', get('scoop'), '8 experiments · 2 pretend spells'),
      quickLink('movement', get('canoe'), games.movement.length + ' games · Seated options'),
      quickLink('baking', get('mini-pizza'), bakes + ' bakes · ' + (recipes.length - bakes) + ' no-oven ideas'),
      collectionLink(projects.address(map, family, family.skillIds[0], 'skills'), family.title,
        projects.picture(family.projects[0]), family.projects.length + ' traditions · 2–10 min'));
    const lunch = quickLink('crafts', crafts[0], crafts.length + ' quiet paper crafts · 3–10 min');
    lunch.classList.add('qp-lunch');
    section.append(lunch, element('h2', 'gv-subheading', 'Play together · No prep'), list,
      row(swap, link('See all quick games', address('games'), 'gv-link')), choices);
    return section;
  }

  function allGames() {
    for (const [mode, label] of Object.entries(games.modes)) {
      const list = element('div', 'qp-games qp-all-games');
      list.append(...games.all.filter(game => game.mode === mode).map(gameCard));
      screen.append(element('h2', 'gv-subheading', label), list);
    }
  }

  function movementShelf() {
    const list = element('div', 'qp-games qp-all-games');
    list.append(...games.movement.map(gameCard));
    screen.append(element('p', 'qp-intro',
      'Give each person a clear spot. Play in place or sit down. Open any game for a seated version.'), list);
  }

  function wonderShelf(saved) {
    screen.append(element('p', 'qp-intro',
      'Try these together. Make a guess, change one thing and see what happens. Experiments count toward active Winter Magic. Pretend spells earn a gem for imagination.'));
    for (const experiment of [true, false]) {
      const list = element('div', 'qp-games qp-all-games');
      for (const item of wonders.filter(card => card.experiment === experiment)) {
        const card = link('', cardLink(item), 'qp-game qp-wonder');
        card.dataset.quick = item.id;
        const caption = element('span');
        caption.append(element('small', '', item.time), element('strong', '', item.title));
        card.append(picture(item), caption, element('span', 'qp-invite', '“' + item.prompt + '”'),
          element('small', 'qp-materials', item.supplies));
        list.append(card);
      }
      screen.append(element('h2', 'gv-subheading', experiment ? 'Try an experiment' : 'Pretend magic'), list);
    }
    screen.append(element('h2', 'gv-subheading', 'Two more in Winter Magic'),
      element('p', 'qp-intro', 'Preview either flashlight activity. Start Winter Magic to count it.'),
      row(...window.holidayPlay.magic.filter(item => item.activityId === 'learn').map(item =>
        link(item.title, '#quests/side/magic/' + item.id))), side.shortcut(saved, 'magic'));
  }

  function navigation(selected) {
    const nav = element('nav', 'qp-nav');
    nav.setAttribute('aria-label', 'Activities at home');
    for (const { id, label } of groups) {
      const choice = link('', address(id), 'qp-tab');
      const art = picture(id === 'crafts' ? get('stocking') : items.find(item => item.category === id));
      art.setAttribute('aria-hidden', 'true');
      choice.append(art, element('span', '', label));
      if (id === selected) choice.setAttribute('aria-current', 'page');
      nav.append(choice);
    }
    return nav;
  }

  function resume(saved) {
    const list = element('div', 'qp-resume');
    for (const item of items) {
      const draft = saved.kitDrafts?.[item.id];
      if (!draft) continue;
      list.append(link('Resume ' + item.title + ' · ' + bookmark(draft), cardLink(item), 'gv-link'));
    }
    return list;
  }

  function shelfFilters(list, category) {
    const baking = category === 'baking';
    const key = baking ? method : item => item.time;
    const options = baking ? ['No oven', 'Oven'] : [...new Set(crafts.map(key))];
    const filters = element('div', 'qp-times');
    filters.setAttribute('role', 'group');
    filters.setAttribute('aria-label', baking ? 'Cooking method' : 'Craft time');
    const status = element('span', 'qp-match-count');
    status.setAttribute('role', 'status');
    function show(value) {
      selections[category] = value;
      for (const button of filters.querySelectorAll('button')) {
        button.setAttribute('aria-pressed', String(button.value === value));
      }
      let count = 0;
      for (const tile of list.children) {
        tile.hidden = !!value && key(get(tile.dataset.quick)) !== value;
        if (!tile.hidden) count++;
      }
      status.textContent = count + (baking ? ' recipes' : ' crafts');
    }
    for (const value of ['', ...options]) {
      const button = element('button', '', value || 'All ' + list.childElementCount);
      button.type = 'button';
      button.value = value;
      button.addEventListener('click', () => show(value));
      filters.append(button);
    }
    filters.append(status);
    show(selections[category]);
    return filters;
  }

  function shelf(saved, section) {
    screen.append(navigation(section.id), element('p', 'qp-intro', section.intro));
    const list = element('div', 'qp-grid');
    list.dataset.group = section.id;
    const cards = items.filter(card => card.category === section.id);
    if (section.id === 'baking') cards.sort((a, b) => Boolean(a.heat) - Boolean(b.heat));
    for (const item of cards) {
      const entry = link('', cardLink(item), 'qp-tile');
      entry.dataset.quick = item.id;
      const draft = saved.kitDrafts?.[item.id];
      const caption = element('span');
      caption.append(element('strong', '', item.title), element('small', '',
        draft ? 'Resume · ' + bookmark(draft) :
        item.makes ? method(item) + ' · ' + item.time : item.time));
      if (item.makes) caption.append(element('span', '', item.note || item.makes));
      if (item.category === 'kits' && !draft) caption.append(element('span', '', item.prompt));
      entry.append(picture(item), caption);
      list.append(entry);
    }
    if (Object.hasOwn(selections, section.id)) screen.append(shelfFilters(list, section.id));
    screen.append(list);
    if (section.id === 'crafts') {
      screen.append(element('p', 'qp-tip', 'No cutting needed. Tear paper by hand for the wish chain, or draw the links instead.'));
    }
    if (section.id !== 'baking') screen.append(side.shortcut(saved, 'magic'));
  }

  function roles(item) {
    const block = element('div', 'qp-roles');
    const prompts = item.mode === 'movement' ? [['Play seated', item.early], ['Try next', item.older]] :
      item.category === 'crafts' ? [['Start small', item.early], ['Keep going', item.older]] :
      [['Little helpers', item.early], ['Bigger helpers', item.older]];
    for (const [label, copy] of prompts) {
      const line = element('p');
      line.append(element('strong', '', label + ' · '), document.createTextNode(copy));
      block.append(line);
    }
    return block;
  }

  function more(title, url) {
    const source = link(title, url, 'qp-source');
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    return source;
  }

  function recipe(item, body) {
    const ingredients = element('ul');
    for (const line of item.ingredients) ingredients.append(element('li', '', line));
    const steps = element('ol');
    for (const line of item.steps) steps.append(element('li', '', line));
    body.append(element('h2', 'gv-subheading', item.makes + ' · ' + (item.heat || method(item))), ingredients,
      element('h2', 'gv-subheading', 'For the grown-up'), steps,
      element('p', 'qp-tip', 'Adjust the size and texture for each child. Stay with them while they eat seated. Refrigerate perishable foods promptly.'));
    const sources = element('details', 'qp-sources');
    sources.append(element('summary', '', 'Recipe and kitchen guidance'), more(...item.source),
      more('FoodSafety.gov · Food preparation and storage', 'https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety'),
      more('FDA · Check labels for allergens', 'https://www.fda.gov/consumers/consumer-updates/have-food-allergies-read-label'),
      more('CDC · Choking hazards', 'https://www.cdc.gov/infant-toddler-nutrition/foods-and-drinks/choking-hazards.html'));
    if (item.heat) sources.append(more('FDA · Handling flour safely',
      'https://www.fda.gov/food/buy-store-serve-safe-food/handling-flour-safely-what-you-need-know'));
    body.append(sources);
  }

  function kit(saved, item, body) {
    const draft = saved.kitDrafts?.[item.id];
    const fields = element('fieldset', 'qp-fields');
    fields.append(element('legend', '', draft ? 'Your saved place' : 'Our booklet'));
    const inputs = {};
    for (const [key, caption, size] of [['name', 'Activity name', 80], ['page', 'Page or step', 20]]) {
      const label = element('label', '', caption + ' (optional)');
      const input = element('input');
      input.type = 'text';
      input.autocomplete = 'off';
      input.id = 'qp-' + key;
      input.maxLength = size;
      input.value = draft?.[key] || '';
      inputs[key] = input;
      label.append(input);
      fields.append(label);
    }
    fields.append(element('small', '', 'Saved on this browser. Anyone using this profile can see these details.'));
    body.append(fields);
    return () => ({ name: inputs.name.value, page: inputs.page.value });
  }

  function controls(saved, item, body) {
    const { quick } = state;
    const isKit = item.category === 'kits';
    const info = isKit ? kit(saved, item, body) : () => undefined;
    const last = quick.last(saved, item.id);
    const buttons = row();
    const notice = element('p', 'qp-tip');
    notice.setAttribute('role', 'status');
    function conflict() {
      const reload = action('Show current progress', () => {
        window.groveView.render(location.hash.slice(1), false);
      }, 'gv-link');
      notice.replaceChildren(document.createTextNode('Play changed in another tab. Nothing was added. '), reload);
    }
    if (item.id === 'chain' && saved.projects?.some(draft => draft.projectId === 'wish-chain')) {
      const level = window.groveCatalog.levels.find(level => level.id === 'holiday-crafts');
      const chain = level.projects.find(project => project.id === 'wish-chain');
      const button = projects.start(context(saved), level, chain, level.skillIds[0], 'skills',
        state.projectStatus(saved, level.id, chain.id));
      button.textContent = 'Resume wish chain';
      buttons.append(button);
      notice.textContent = 'Finish your chain in the project guide to count it once.';
    } else {
      const finish = action(last ? 'We did another one!' : 'We did it!', async () => {
        const result = await quick.finish(saved, item.id, info());
        if (result) return path(result.visitId, 'reward', result.attemptId);
        conflict();
      });
      buttons.append(finish);
      if (isKit) {
        const pause = action('Save for later', async () => {
          const fields = info();
          if (!fields.name.trim() && !fields.page.trim()) {
            notice.textContent = 'Add a name or page to save your place.';
            body.querySelector('input').focus();
            return;
          }
          if (await quick.saveKit(saved, item.id, fields)) return address('kits');
          conflict();
        }, secondary);
        buttons.append(pause);
        if (saved.kitDrafts?.[item.id]) {
          buttons.append(action('Remove bookmark', async () => {
            if (!window.confirm('Remove this saved place without earning a gem? Your visit reports will stay.')) return;
            if (await quick.clearKit(saved, item.id)) return address('kits');
            conflict();
          }, 'gv-link'));
        }
        notice.textContent = 'Keep one place per kit type. Finish each booklet activity once for one gem.';
      } else notice.textContent = 'One finished activity earns one gem. Count each new play once.';
    }
    body.append(buttons, notice);
    const active = saved.activeRun;
    if (active) body.append(element('p', 'qp-tip', 'Playing for ' + active.story.title + ' · ' + context(saved).map.name));
  }

  function detail(saved, item) {
    const instant = item.category === 'games';
    const wonder = item.category === 'wonders';
    const craft = item.category === 'crafts';
    const baking = item.category === 'baking';
    const panel = element('section', instant || wonder ? 'qp-panel qp-game-detail' : 'qp-panel');
    panel.dataset.quick = item.id;
    const intro = element('div', 'qp-example');
    const body = element('div', 'qp-body');
    intro.append(picture(item));
    const prompt = element('div');
    prompt.append(element('p', 'gv-kicker', 'Read aloud as Amor'), element('p', 'qp-prompt', '“' + item.prompt + '”'));
    if (craft || instant || wonder) {
      body.append(prompt, element('strong', 'qp-supplies', item.supplies));
      if (wonder) {
        const steps = element('ol');
        for (const step of item.steps) steps.append(element('li', '', step));
        body.append(steps);
        if (item.experiment) {
          const explanation = element('details', 'qp-hints');
          explanation.append(element('summary', '', 'What did you notice?'), element('p', '', item.notice));
          body.append(explanation);
        }
      }
      const hints = element('details', 'qp-hints');
      hints.append(element('summary', '', item.mode === 'movement' ? 'Play seated or add a challenge' :
        'Make it easier or add a challenge'), roles(item));
      body.append(hints);
    } else if (baking) {
      const adult = item.heat ? 'Grown-ups handle knives, raw flour, eggs, dough, the oven and hot pans. Wait until fully cooked and cool to taste.' :
        'Grown-ups handle all cutting, sharp tools and appliances. Keep cold ingredients chilled.';
      intro.append(prompt, roles(item), element('p', 'qp-adult',
        'Stay together. Check labels for allergies, wash hands and surfaces, and rinse produce under running water. ' + adult));
      recipe(item, body);
    } else {
      intro.append(prompt, roles(item));
      body.append(element('h2', 'gv-subheading', 'Follow your booklet'), element('p', 'qp-adult', item.adult));
      if (item.id === 'science-kit') body.append(more('American Chemical Society · Science safety',
        'https://www.acs.org/education/celebrating-chemistry-editions/2024-ncw/safety-tips.html'));
    }
    controls(saved, item, body);
    panel.append(intro, body);
    screen.append(panel);
    if (!baking && !instant && (!wonder || item.experiment)) {
      const links = element('div', 'sq-links');
      links.append(side.shortcut(saved, 'magic'));
      if (item.id === 'chain') links.append(side.shortcut(saved, 'yule'));
      screen.append(links);
    }
  }

  function render(saved, category, id) {
    const section = group(category || 'crafts');
    const item = get(id);
    if (!section || (id !== undefined && item?.category !== section.id)) return false;
    const moves = section.id === 'movement';
    const instant = section.id === 'games';
    const wonder = section.id === 'wonders';
    const label = wonder && item ? (item.experiment ? 'Experiment' : 'Pretend magic') : section.label;
    const header = heading(item?.title || section.title, item ? label + ' · ' + item.time :
      instant || moves ? 'No prep · 1–5 min' : wonder ? 'Play together · 1–10 min' : 'Activities at home');
    header.classList.add('sq-heading');
    const nav = element('nav', 'q-nav');
    nav.setAttribute('aria-label', 'Quick activities');
    if (section.id !== 'kits') nav.append(link('Quick activities', '#grove/activities', 'gv-link'));
    if (item?.mode === 'movement' || (instant && !item)) nav.append(link('Indoor movement', address('movement'), 'gv-link'));
    if (moves) nav.append(link('All quick games', address('games'), 'gv-link'));
    if (item) nav.append(link(instant ? section.title : section.label, address(category), 'gv-link'));
    if (!instant && !moves && !wonder) nav.append(link('Quests', '#quests', 'gv-link'));
    nav.append(link('Find an activity', route('find', context(saved).map), 'gv-link'));
    screen.append(header, nav);
    if (item) detail(saved, item);
    else if (instant) allGames();
    else if (moves) movementShelf();
    else if (wonder) wonderShelf(saved);
    else shelf(saved, section);
    return true;
  }

  return { navigation, resume, render, instantShelf };
};
