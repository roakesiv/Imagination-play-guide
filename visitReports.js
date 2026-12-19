// Browse saved reports without entering a map, starting a visit or awarding a gem.
window.createVisitReports = function ({ screen, element, link, row, symbol, heading,
  pageLinks, path, discoveryList, landmarkPicture, views, memories }) {
  const state = window.groveState;
  const seasons = window.groveSeasons;
  const { maps } = window.groveTrails;
  const { byId, keepsake } = window.groveCatalog;
  const pageSize = 5;
  const address = page => '#quests/visits' + (page > 1 ? '/' + page : '');

  function navigation(saved, page) {
    const links = row();
    if (!page && state.winter.current(saved)) links.append(link('Guided adventure', '#quests/winter'));
    if (saved.activeRun) links.append(views.continueLink(saved));
    else if (saved.activeVisitId) links.append(link('Resume free play', views.resume(saved), 'gv-button primary'));
    if (page) links.append(link('Recent visits', address(page)));
    else links.append(link('Quests', '#quests', 'gv-link'), link('Family memories', '#quests/memories', 'gv-link'));
    return links;
  }

  function activityLabel(item, map, season) {
    if (item.placeId && item.label) return map.byId[item.placeId].name + ' · ' + item.label;
    if (item.project) return item.project.title;
    if (item.quickId) return item.quickTitle;
    if (item.holidayId) return item.holidayTitle;
    if (item.activityId === 'custom' && item.name) return item.name;
    const title = !season && item.activityId === 'winter-walk' ? 'Nature walk' :
      views.activityFor(map, item.activityId, season).title;
    return item.levelId ? views.discovery.reportLabel(item, title) : title;
  }

  function caption(report) {
    return ['Visit ' + report.number, maps[report.mapId].name, seasons.label(report.seasonKey)].filter(Boolean).join(' · ');
  }

  function preview(saved, report) {
    const { number, completions, changes, storyTitle } = report;
    const map = maps[report.mapId];
    // An early free visit may have no season. Never borrow the current one.
    const season = seasons.nameOf(report.seasonKey, null);
    const visit = state.findVisit(saved, report.id);
    const highlight = completions.find(item => item.activityId === 'custom' && item.name) ||
      completions.find(item => item.project || item.levelId) || completions[0];
    const notes = visit.attempts.some(item => item.observations?.length);
    const paused = saved.projects?.some(item => item.visitId === visit.id);
    const title = highlight ? activityLabel(highlight, map, season) :
      notes ? 'Wildlife notes' : paused ? 'Project paused' : 'A visit to the map';
    const entry = link('', path(visit.id, 'report'), 'q-visit');
    entry.id = 'visit-' + number;
    const art = element('span', 'q-visit-art');
    if (report.guided && highlight) art.append(window.winterArt.picture(highlight.placeId, report.chapter));
    else if (highlight) art.append(landmarkPicture(byId[highlight.activityId]));
    else {
      const landscape = element('img');
      landscape.src = map.terrain;
      landscape.alt = '';
      art.append(landscape);
    }
    if (season) art.dataset.season = season;
    const copy = element('span', 'q-visit-copy');
    copy.append(element('small', '', caption(report)), element('strong', '', title),
      element('span', '', storyTitle || 'Free play'));
    const detail = element('span', 'q-visit-detail');
    const count = completions.length;
    detail.append(symbol('◆', 'gv-diamond'), document.createTextNode(count + (count === 1 ? ' gem' : ' gems')));
    if (changes.length) detail.append(element('span', '', '· ' + changes.length +
      (changes.length === 1 ? ' new landmark' : ' new landmarks')));
    entry.append(art, copy, detail, symbol('›', 'q-arrow'));
    return entry;
  }

  function recent(saved, requested) {
    const reports = state.closedVisits(saved);
    const pages = Math.ceil(reports.length / pageSize);
    const number = Number(requested);
    const page = Number.isInteger(number) && number > 0 && number <= pages ? number : 1;
    screen.append(heading('Recent visits', 'Our adventures'), navigation(saved));
    if (!reports.length) {
      screen.append(element('p', 'q-context', 'Choose “Finish for today” after playing to keep your first visit report here.'));
      return;
    }
    screen.append(element('p', 'gv-lede', 'Choose a visit to read its report. Your place in the adventure stays the same.'));
    const list = element('ol', 'q-visits');
    const start = (page - 1) * pageSize;
    for (const report of reports.slice(start, start + pageSize)) {
      const item = element('li');
      item.append(preview(saved, report));
      list.append(item);
    }
    screen.append(list);
    if (pages > 1) {
      const controls = row(element('span', '', 'Page ' + page + ' of ' + pages));
      if (page > 1) controls.prepend(link('Newer visits', address(page - 1)));
      if (page < pages) controls.append(link('Older visits', address(page + 1)));
      screen.append(controls);
    }
  }

  function missing(saved) {
    screen.append(heading('Visit report unavailable', 'Our adventures'), navigation(saved, 1),
      element('p', 'gv-lede', 'Recent visits shows finished visits saved in this browser.'));
  }

  function show(saved, visit) {
    const reports = state.closedVisits(saved);
    const index = reports.findIndex(item => item.id === visit.id);
    const report = reports[index];
    const map = maps[report.mapId];
    const season = seasons.nameOf(report.seasonKey, null);
    const header = heading('Visit report', caption(report));
    header.append(element('p', 'gv-lede', report.storyTitle || 'Free play'));
    screen.append(header, navigation(saved, Math.floor(index / pageSize) + 1));
    const metrics = element('div', 'gv-metrics');
    const count = report.completions.length;
    for (const [label, number] of [
      ['Activities completed', count], ['Gems this visit', count], ['Family gems in all', state.progress(saved).total]
    ]) {
      const metric = element('div');
      metric.append(element('strong', '', String(number)), element('span', '', label));
      metrics.append(metric);
    }
    screen.append(metrics, element('h2', 'gv-subheading', 'What you did'));
    const groups = new Map();
    for (const item of report.completions) {
      const label = activityLabel(item, map, season);
      const key = JSON.stringify([item.activityId, item.project?.levelId, item.project?.projectId, label]);
      const group = groups.get(key) || { label, icon: byId[item.activityId].icon, count: 0 };
      group.count++;
      groups.set(key, group);
    }
    const list = element('ul', 'gv-tally');
    for (const group of groups.values()) {
      const item = element('li');
      item.append(symbol(group.icon), element('span', '', group.label), element('strong', '', '× ' + group.count));
      list.append(item);
    }
    screen.append(groups.size ? list : element('p', '', 'No activities finished this visit.'));
    if (report.guided) {
      screen.append(element('h2', 'gv-subheading', 'Winter stories'),
        element('p', '', 'Each of these games brought a spark to a lantern in ' + report.storyTitle + '.'),
        row(link('Return to guided adventure', '#quests/winter', 'gv-button primary')));
    } else {
      screen.append(element('h2', 'gv-subheading', 'New on the map'),
        report.changes.length ? discoveryList(report.changes, map) : element('p', '', 'No new landmarks appeared this visit.'));
    }
    if (map.id === 'amor-grove' && report.changes.includes('wish-tree-charm')) {
      screen.append(element('p', 'gv-new-crossing', '✦ Firefly Crossing now connects the Wish Tree and the Wand Garden.'));
    }
    views.discovery.reportNotes(visit, map);
    screen.append(memories.forVisit(visit.id));
    const binder = element('details', 'gv-notes');
    binder.append(element('summary', '', 'Keep a memory in your Grimoire'),
      element('p', 'q-memory', seasons.chapters[season]?.memory || 'Which part of our visit would you like to play again?'),
      element('p', '', 'Tell it together, draw it or write down the exact words you hear.'),
      element('h3', '', 'Optional winter pages'), pageLinks(keepsake), pageLinks(byId.art.pages[0]));
    screen.append(binder);
    if (saved.projects?.length) views.projects.paused(saved, views.context(saved));
    screen.append(row(link('Back to Home', '#home'), link('Quests', '#quests', 'gv-link'),
      link(report.guided ? 'Explore & Play' : 'Back to map', views.route('map', map), 'gv-link')));
  }

  return { recent, show, missing };
};
