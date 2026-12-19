window.createQuickView = function ({ screen, element, link, action, row, heading, path, context,
  route, projects, side }) {
  const state = window.groveState;
  const { groups, items, get, address, bookmark } = window.quickPlay;
  const picture = window.quickArt.picture;
  const group = category => groups.find(item => item.id === category);
  const cardLink = item => address(item.category, item);
  const secondary = 'gv-button secondary';

  function navigation(selected) {
    const nav = element('nav', 'qp-nav');
    nav.setAttribute('aria-label', 'Activities at home');
    for (const { id, label } of groups) {
      const choice = link('', address(id), 'qp-tab');
      const art = picture(items.find(item => item.category === id).id);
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

  function shelf(saved, section) {
    screen.append(navigation(section.id), element('p', 'qp-intro', section.intro));
    const list = element('div', 'qp-grid');
    list.dataset.group = section.id;
    for (const item of items.filter(card => card.category === section.id)) {
      const entry = link('', cardLink(item), 'qp-tile');
      entry.dataset.quick = item.id;
      const draft = saved.kitDrafts?.[item.id];
      const caption = element('span');
      caption.append(element('strong', '', item.title), element('small', '',
        draft ? 'Resume · ' + bookmark(draft) :
        item.makes ? item.time + ' · ' + item.makes : item.time));
      if (item.category === 'kits' && !draft) caption.append(element('span', '', item.prompt));
      entry.append(picture(item.id), caption);
      list.append(entry);
    }
    screen.append(list);
    if (section.id === 'crafts') {
      screen.append(element('p', 'qp-tip', 'No cutting needed. Tear paper by hand for the wish chain, or draw the links instead.'));
    }
    if (section.id !== 'baking') screen.append(side.shortcut(saved, 'magic'));
  }

  function roles(item) {
    const block = element('div', 'qp-roles');
    for (const [label, copy] of [['Little helpers', item.early], ['Bigger helpers', item.older]]) {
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
    body.append(element('h2', 'gv-subheading', item.makes + ' · ' + item.heat), ingredients,
      element('h2', 'gv-subheading', 'For the grown-up'), steps);
    const sources = element('details', 'qp-sources');
    sources.append(element('summary', '', 'Recipe and kitchen guidance'), more(...item.source),
      more('FDA · Handling flour safely', 'https://www.fda.gov/food/buy-store-serve-safe-food/handling-flour-safely-what-you-need-know'));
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
    const craft = item.category === 'crafts';
    const baking = item.category === 'baking';
    const panel = element('section', 'qp-panel');
    panel.dataset.quick = item.id;
    const intro = element('div', 'qp-example');
    const body = element('div', 'qp-body');
    intro.append(picture(item.id));
    const prompt = element('div');
    prompt.append(element('p', 'gv-kicker', 'Read aloud as Amor'), element('p', 'qp-prompt', '“' + item.prompt + '”'));
    if (craft) {
      body.append(prompt, element('strong', 'qp-supplies', item.supplies));
      const hints = element('details', 'qp-hints');
      hints.append(element('summary', '', 'Make it easier or add a challenge'), roles(item));
      body.append(hints);
    } else if (baking) {
      intro.append(prompt, roles(item), element('p', 'qp-adult',
        'Check ingredients for allergies and wash hands and surfaces. Grown-ups handle raw flour, eggs, dough, knives, oven and hot pans. Taste only after baking and cooling.'));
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
    if (!baking) {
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
    const header = heading(item?.title || section.title, item ? section.label + ' · ' + item.time : 'Activities at home');
    header.classList.add('sq-heading');
    const nav = element('nav', 'q-nav');
    nav.setAttribute('aria-label', 'Quick activities');
    if (item) nav.append(link(section.label, address(category), 'gv-link'));
    nav.append(link('Quests', '#quests', 'gv-link'), link('Find an activity', route('find', context(saved).map), 'gv-link'));
    screen.append(header, nav);
    if (item) detail(saved, item);
    else shelf(saved, section);
    return true;
  }

  return { navigation, resume, render };
};
