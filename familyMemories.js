// A family can keep a moment even when the game started away from the map.
window.createFamilyMemories = function ({ screen, element, link, action, row, heading, path, landmarkPicture, views }) {
  const state = window.groveState;
  const { maps } = window.groveTrails;
  const base = '#quests/memories';
  const address = item => base + '/' + item.id;
  const unavailable = 'This browser can’t read family memories. Existing data has been left alone.';
  const star = () => landmarkPicture(window.groveCatalog.byId.custom);

  function navigation(saved) {
    const nav = row(link('Quests', '#quests', 'gv-link'), link('Recent visits', '#quests/visits', 'gv-link'));
    if (saved.activeRun) nav.prepend(views.continueLink(saved));
    else if (saved.activeVisitId) nav.prepend(link('Resume free play', views.resume(saved)));
    return nav;
  }

  function source(report) {
    if (!report) return 'Family memory';
    return ['Visit ' + report.number, maps[report.mapId].name, window.groveSeasons.label(report.seasonKey)]
      .filter(Boolean).join(' · ');
  }

  function forVisit(id) {
    const panel = element('section', 'fm-related');
    panel.dataset.memories = '';
    const items = state.readMemories().filter(item => item.visitId === id);
    if (items.length) {
      panel.append(element('h2', 'gv-subheading', 'Memories from this visit'));
      for (const item of items) panel.append(link(item.title, address(item), 'gv-link fm-title'));
    }
    panel.append(link('Save a memory', base + '/new/' + id));
    return panel;
  }

  function library(saved, items) {
    screen.append(heading('Family memories', 'Quests'), navigation(saved));
    const panel = element('section', 'fm-intro');
    panel.append(star(), element('p', '', 'What would you like to remember? Keep a game you invented, a funny line or an idea for another day.'),
      link('Save a memory', base + '/new', 'gv-button primary'));
    screen.append(panel, element('p', 'q-footnote', 'Saved only in this browser profile. Anyone using it can read these memories.'));
    const reports = new Map(state.closedVisits(saved).map(report => [report.id, report]));
    const list = element('ul', 'fm-list');
    list.dataset.memories = '';
    for (const item of items) {
      const li = element('li');
      const entry = link('', address(item), 'fm-entry');
      entry.id = 'memory-' + item.id;
      const copy = element('span');
      copy.append(element('small', '', source(reports.get(item.visitId))), element('strong', 'fm-title', item.title));
      const arrow = element('span', 'q-arrow', '›');
      arrow.setAttribute('aria-hidden', 'true');
      entry.append(copy, arrow);
      li.append(entry);
      list.append(li);
    }
    screen.append(list);
  }

  function invitation(saved, item) {
    const section = element('section', 'fm-play');
    const { pending, blocked } = state.memoryStatus(saved, item);
    if (blocked) {
      section.append(element('p', '', 'You have something in progress. Finish it or leave the card before starting another idea.'),
        link('Return to current activity', views.resume(saved), 'gv-button primary'));
      return section;
    }
    const place = maps[state.mapId(saved)].name;
    const context = saved.activeRun ? saved.activeRun.story.title : 'Free play';
    const error = element('p', 'fm-error');
    error.setAttribute('role', 'alert');
    const play = action(pending ? 'Resume this idea' : 'Play from this idea', async () => {
      const result = await state.playMemory(item, saved, views.selectedKey(saved));
      if (result) return path(result.visitId, 'activity', result.attemptId);
      error.textContent = 'Your memory or current visit changed. Reopen Family memories to check your place.';
    });
    section.append(element('h2', '', 'Play today'), element('p', '', context + ' · ' + place),
      element('p', '', 'Make it your own. Finish the new activity for one gem. The original memory stays as you saved it.'),
      play, error);
    return section;
  }

  function inspiration(attempt) {
    const original = state.readMemories().find(item => item.id === attempt.memoryId);
    const panel = element('section', 'fm-card');
    panel.dataset.memories = '';
    panel.append(element('p', 'gv-caption', 'From family memories'),
      element('h2', 'fm-title', original?.title || attempt.name || 'Your idea'));
    if (original?.words) panel.append(element('p', 'fm-words', original.words));
    panel.append(element('p', '', 'What would you keep? What would you change this time?'));
    return panel;
  }

  function detail(saved, item, report) {
    screen.append(heading('Our memory', source(report)));
    const card = element('article', 'fm-card');
    card.dataset.memories = '';
    card.append(star(), element('h2', 'fm-title', item.title));
    if (item.words) card.append(element('p', 'fm-words', item.words));
    const links = row(link('Edit memory', address(item) + '/edit', 'gv-link'));
    if (report) links.append(link('Visit report', path(report.id, 'report'), 'gv-link'));
    card.append(links);
    const remove = element('details', 'gv-notes');
    const error = element('p');
    error.setAttribute('role', 'alert');
    remove.append(element('summary', '', 'Remove memory'),
      element('p', '', 'Remove this memory from this browser? Past activities and their names will stay in visit reports.'),
      row(action('Yes, remove memory', async () => {
        if (await state.removeMemory(item)) return base;
        error.textContent = 'Couldn’t remove this memory. Reopen Family memories and check the latest copy.';
      }, 'gv-button secondary'), action('Cancel', () => { remove.open = false; }, 'gv-link')), error);
    screen.append(card, invitation(saved, item),
      row(link('Family memories', base), link('Quests', '#quests', 'gv-link')), remove);
  }

  function editor(previous, report) {
    const back = previous ? address(previous) : report ? path(report.id, 'report') : base;
    screen.append(heading(previous ? 'Edit memory' : 'A new memory', report ? source(report) : 'Family memories'));
    const form = element('form', 'fm-card');
    form.id = 'memory-form';
    form.autocomplete = 'off';
    const title = element('input');
    title.id = 'memory-title';
    title.required = true;
    title.maxLength = 100;
    title.pattern = '.*\\S.*';
    const named = report?.completions.filter(item => item.activityId === 'custom' && item.name);
    title.value = previous?.title ?? named?.at(-1)?.name ?? '';
    const words = element('textarea');
    words.id = 'memory-words';
    words.maxLength = 400;
    words.rows = 4;
    words.value = previous?.words ?? '';
    const titleLabel = element('label', 'gv-custom', 'Give it a name');
    titleLabel.append(title);
    const wordsLabel = element('label', 'gv-custom', 'In your own words (optional)');
    wordsLabel.append(words);
    const save = element('button', 'gv-button primary', 'Save memory');
    save.type = 'submit';
    const cancel = element('button', 'gv-link', 'Cancel');
    cancel.type = 'button';
    cancel.addEventListener('click', () => location.replace(back));
    const error = element('p', 'fm-error');
    error.setAttribute('role', 'alert');
    form.append(element('p', '', 'A name is enough. You can also keep the exact words you heard or an idea for next time.'),
      titleLabel, wordsLabel, element('p', 'q-footnote', 'Up to 400 characters. Anyone using this browser profile can read this.'),
      row(save, cancel), error);
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (save.disabled) return;
      save.disabled = cancel.disabled = true;
      const result = await state.saveMemory({
        title: title.value, words: words.value, visitId: previous?.visitId ?? report?.id ?? null
      }, previous);
      if (!form.isConnected) return;
      if (result) {
        location.replace(address(result));
        return;
      }
      save.disabled = cancel.disabled = false;
      const latest = previous && state.readMemories().find(item => item.id === previous.id);
      error.textContent = previous && state.memoriesAvailable() && latest?.revision !== previous.revision
        ? 'This memory changed in another tab. Your edits are still here. Copy them before reopening the latest version.'
        : 'Couldn’t save this memory. Copy your words or try again before leaving this page.';
    });
    screen.append(form);
  }

  function render(saved, hash) {
    const [, , id, option, extra] = hash.split('/');
    if (!state.memoriesAvailable()) {
      screen.append(heading('Family memories', 'Quests'), element('p', 'gv-notice', unavailable), navigation(saved));
      return;
    }
    const items = state.readMemories();
    if (!id) return library(saved, items);
    const item = items.find(entry => entry.id === id);
    const report = state.closedVisits(saved).find(entry => entry.id === (id === 'new' ? option : item?.visitId));
    if (extra === undefined) {
      if (id === 'new' && (!option || report)) return editor(null, report);
      if (item && option === 'edit') return editor(item, report);
      if (item && !option) return detail(saved, item, report);
    }
    screen.append(heading('Memory unavailable', 'Quests'), link('Family memories', base));
  }

  return { render, forVisit, inspiration };
};
