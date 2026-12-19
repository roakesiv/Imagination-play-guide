// A collection can have several entrances. Only an explicit start or replay opens a project.
window.createProjectViews = function ({ screen, element, link, action, row, symbol, heading,
  pageLinks, path, route, contextLine, context, activityFor, updateSaveNotice }) {
  const { levels, groups } = window.groveCatalog;
  const { maps } = window.groveTrails;
  const state = window.groveState;
  const collections = levels.filter(level => level.view === 'project');
  const collectionFor = (map, id) => collections.find(level => level.id === id && level.mapIds.includes(map.id));
  const address = (map, level, skillId, origin, volumeId) =>
    ['#quests/projects', map.id, level.id, skillId, origin].join('/') + (volumeId ? '/' + volumeId : '');
  const groupFor = id => groups.find(skill => skill.id === id);

  // The four original cards share one sheet. Each additional volume has its own drawings.
  function picture(project, index = -1) {
    if (project.activityId === 'celebrate') {
      const scene = window.traditionArt.picture(project.id);
      if (scene) {
        scene.classList.add('pj-tradition');
        return scene;
      }
    }
    const tile = project.diagrams?.at(index);
    if (tile === undefined) return symbol(project.icon, 'pj-icon');
    const art = symbol('', 'pj-diagram');
    const { columns, rows, file } = project.art || { columns: 5, rows: 4 };
    if (file) art.style.backgroundImage = 'url("' + file + '")';
    art.style.backgroundSize = columns * 100 + '% ' + rows * 100 + '%';
    art.style.backgroundPosition = (tile % columns) * 100 / (columns - 1) + '% ' +
      Math.floor(tile / columns) * 100 / Math.max(rows - 1, 1) + '%';
    return art;
  }

  function links(map, origin, skills = [], preferred) {
    const grid = element('div', 'pj-entries');
    for (const level of collections) {
      if (!level.mapIds.includes(map.id)) continue;
      const match = skills.find(skill => level.skillIds.includes(skill.id));
      if (skills.length && !match) continue;
      const skillId = match?.id || (level.skillIds.includes(preferred?.id) ? preferred.id : level.skillIds[0]);
      const entry = link('', address(map, level, skillId, origin), 'pj-entry');
      const copy = element('span');
      copy.append(element('strong', '', level.title), element('small', '', level.hint));
      entry.append(symbol(level.icon, 'pj-icon'), copy, symbol('›', 'pj-arrow'));
      grid.append(entry);
    }
    return grid.childElementCount ? [grid] : [];
  }

  function start(progress, level, project, skillId, origin, { draft, latest }) {
    const verb = draft ? 'Resume' : latest ? 'Play again' : 'Start project';
    const button = action(verb, async () => {
      const previous = draft ? null : latest?.attempt.id;
      const result = await state.startProject(progress.map.id, level.id, project.id, skillId,
        origin, progress.quest.runId, previous, progress.quest.seasonKey);
      return result ? path(result.visitId, 'project', result.attemptId) : '#quests';
    });
    button.setAttribute('aria-label', verb + ' · ' + project.title);
    return button;
  }

  function paused(saved, progress) {
    const list = element('section', 'pj-paused');
    for (const draft of saved.projects || []) {
      const level = collectionFor(progress.map, draft.levelId);
      const project = level?.projects.find(item => item.id === draft.projectId);
      if (!project || level.version !== draft.levelVersion) continue;
      const line = row(symbol(project.icon, 'pj-icon'), element('strong', '', project.title),
        element('span', '', countSteps(draft.checked.length, project)), start(progress, level, project, draft.skillId, draft.origin, { draft }));
      list.append(line);
    }
    if (list.childElementCount) {
      list.prepend(element('h2', 'gv-subheading', 'Projects in progress'));
      screen.append(list);
    }
  }

  function countSteps(count, project) {
    return count + ' of ' + project.steps.length + ' steps checked';
  }

  function materials(project) {
    const panel = element('div', 'pj-materials');
    for (const [label, copy] of [['Gather', project.supplies], ['Grown-up help', project.adult]]) {
      const line = element('p');
      line.append(element('strong', '', label + ' '), document.createTextNode(copy));
      panel.append(line);
    }
    if (project.sheet) {
      panel.append(pageLinks(project.sheet, project.sheet.page > 1 ? 'Open page ' + project.sheet.page : 'Open PDF'));
      if (location.protocol === 'file:') {
        panel.append(element('small', '', 'If Download opens a preview, use the PDF viewer to save or print.'));
      }
    }
    return panel;
  }

  function returnLink(map, skillId, origin, visit) {
    const skill = groupFor(skillId);
    if (origin === 'world') return link('Back to World Adventures', route('world', map, skill), 'gv-link');
    if (origin === 'skills') return link('Back to Special Skill Quests', route('skills', map, skill), 'gv-link');
    if (origin === 'stop') return link('Back to the trail', visit && !visit.closed ? path(visit.id, 'map') : route('map', map), 'gv-link');
    return link('Back to ' + skill.title, route('map', map, skill), 'gv-link');
  }

  function impact(progress, project) {
    const { quest, map } = progress;
    if (!quest.runId) return 'One family gem when you finish.';
    return quest.remaining.includes(project.activityId)
      ? 'One gem and one task · ' + activityFor(map, project.activityId).title
      : 'One quest gem · No remaining task matches this project.';
  }

  const volumeLabel = id => id === 'bonus' ? 'Bonus builds' : 'Volume ' + id;

  function shelf(saved, map, level, skillId, origin) {
    const intro = element('div', 'pj-library');
    const copy = element('div');
    copy.append(element('h2', 'gv-subheading', level.book.title),
      element('p', '', 'Pick any volume. Swap colors and pieces to suit the bricks you have.'));
    intro.append(copy, pageLinks(level.book, 'Open full PDF'));
    const grid = element('nav', 'pj-shelf');
    grid.setAttribute('aria-label', 'Choose a volume or bonus build');
    for (const volume of level.volumes) {
      const projects = level.projects.filter(project => project.volumeId === volume.id);
      const results = projects.map(project => state.projectStatus(saved, level.id, project.id));
      const built = results.filter(status => status.latest).length;
      const pending = results.filter(status => status.draft).length;
      const entry = link('', address(map, level, skillId, origin, volume.id), 'pj-volume');
      const text = element('span');
      const count = projects.length;
      const details = [count > 1 ? count + ' builds' : projects[0].time];
      if (built) details.push(count === 1 ? 'Built' : built + ' built');
      if (pending) details.push(pending + ' in progress');
      text.append(element('span', 'gv-caption', volume.sheet ? volumeLabel(volume.id) : 'Extra cards'),
        element('strong', '', volume.title), element('small', '', details.join(' · ')));
      entry.append(picture(projects[0]), text);
      grid.append(entry);
    }
    screen.append(intro, grid);
  }

  function render(hash, saved) {
    const parts = hash.split('/');
    const [, view, mapId, levelId, skillId, origin, volumeId] = parts;
    if (view !== 'projects' || ![6, 7].includes(parts.length) || !Object.hasOwn(maps, mapId)) return false;
    const map = maps[mapId];
    const level = collectionFor(map, levelId);
    if (!level?.skillIds.includes(skillId) || !['skills', 'world', 'map', 'stop'].includes(origin)) return false;
    const volume = level.volumes?.find(item => item.id === volumeId);
    if (parts.length === 7 && !volume) return false;
    const progress = context(saved, mapId);
    const visit = saved.visits.find(item => item.id === saved.activeVisitId && (item.mapId || 'amor-grove') === mapId);
    const nav = element('nav', 'q-nav');
    nav.setAttribute('aria-label', 'Project collection');
    if (level.id === 'family-traditions') nav.append(link('Quick activities', '#grove/activities', 'gv-link'));
    if (volume) nav.append(link('All volumes', address(map, level, skillId, origin), 'gv-link'));
    nav.append(returnLink(map, skillId, origin, visit), link('Quests', '#quests', 'gv-link'),
      link('Adventure Quest', route('map', map), 'gv-link'));
    const title = volume ? (volume.sheet ? volumeLabel(volume.id) : volume.title) : level.title;
    screen.append(heading(title, (volume ? level.title : groupFor(skillId).title) + ' · ' + map.name), nav);
    if (progress.preview) {
      const current = maps[saved.activeRun.mapId];
      screen.append(element('p', 'q-context', 'You’re previewing this map. Play on your current map to keep your quest together.'),
        link('Play on ' + current.name, address(current, level, skillId, origin, volumeId)));
    } else screen.append(contextLine(progress));
    if (level.volumes && !volume) {
      shelf(saved, map, level, skillId, origin);
      return true;
    }
    const projects = volume ? level.projects.filter(project => project.volumeId === volume.id) : level.projects;
    if (volume?.sheet && projects.length > 1) {
      const intro = element('div', 'pj-library');
      intro.append(element('h2', 'gv-subheading', volume.title), pageLinks(volume.sheet, 'Open volume PDF'));
      screen.append(intro);
    }
    const grid = element('div', 'pj-grid');
    if (projects.length === 1) grid.classList.add('pj-single');
    for (const project of projects) {
      const status = state.projectStatus(saved, level.id, project.id);
      const { draft, latest } = status;
      const card = element('article', 'pj-card');
      card.dataset.project = project.id;
      const title = element('div', 'pj-title');
      const copy = element('div');
      copy.append(element('span', 'gv-caption', project.time), element('h2', '', project.title));
      title.append(picture(project), copy);
      const prep = element('details', 'pj-gather');
      prep.append(element('summary', '', 'Supplies & help' + (project.sheet ? ' · Printable PDF' : '')), materials(project));
      card.append(title, element('p', 'pj-story', project.invitation), prep);
      if (!progress.preview) {
        if (draft && draft.levelVersion !== level.version) {
          card.append(element('p', '', 'Your saved project needs a different edition of this guide.'));
        } else {
          const buttons = row(start(progress, level, project, skillId, origin, status));
          if (draft) buttons.append(element('strong', '', countSteps(draft.checked.length, project)));
          else if (latest) buttons.append(link('Last result', path(latest.visitId, 'reward', latest.attempt.id), 'gv-link'));
          card.append(element('p', 'pj-impact', draft && draft.runId !== progress.quest.runId
            ? 'Started earlier · Choose where the gem goes when you finish.' : impact(progress, project)), buttons);
        }
      }
      grid.append(card);
    }
    screen.append(grid);
    return true;
  }

  function checklist(visit, draft, project) {
    const panel = element('section', 'pj-card pj-steps');
    const tally = element('strong', '', countSteps(draft.checked.length, project));
    tally.setAttribute('role', 'status');
    panel.append(element('h2', '', 'Follow along'), tally,
      element('p', '', 'Check steps to keep your place. You can finish after playing your own way, too.'));
    const list = element('ol');
    for (const [index, step] of project.steps.entries()) {
      const item = element('li');
      const label = element('label');
      const box = element('input');
      box.id = 'pj-step-' + step.id;
      box.type = 'checkbox';
      box.checked = draft.checked.includes(step.id);
      box.addEventListener('change', async () => {
        const ok = await state.setProjectStep(visit.id, draft.id, step.id, box.checked);
        if (!ok) {
          box.checked = !box.checked;
          tally.textContent = 'This visit changed. Reopen the project from Quests.';
        } else tally.textContent = countSteps(list.querySelectorAll(':checked').length, project);
        updateSaveNotice();
      });
      const copy = element('span', '', step.text);
      if (step.label) copy.prepend(element('strong', '', step.label));
      label.append(box, copy);
      if (project.diagrams) label.append(picture(project, index));
      item.append(label);
      list.append(item);
    }
    panel.append(list);
    return panel;
  }

  function finish(visit, draft, progress, project) {
    const { quest } = progress;
    const area = element('div', 'pj-finish');
    const changed = draft.runId !== quest.runId;
    const complete = action('Finish project', async () => {
      const credit = changed ? area.querySelector('input:checked')?.value : undefined;
      const ok = await state.finishProject(visit.id, draft.id, quest.runId, credit);
      return ok ? path(visit.id, 'reward', draft.id) : '#quests';
    });
    if (changed) {
      const options = element('fieldset');
      options.append(element('legend', '', 'You started this before the current quest. Where should the gem go?'));
      complete.disabled = true;
      for (const [value, text] of [['quest', 'Count toward ' + quest.story.title + ' · ' + impact(progress, project)],
        ['family', 'Family only · Leave this quest unchanged.']]) {
        const choice = element('label');
        const radio = element('input');
        radio.type = 'radio';
        radio.name = 'project-credit';
        radio.value = value;
        radio.addEventListener('change', () => { complete.disabled = false; });
        choice.append(radio, document.createTextNode(text));
        options.append(choice);
      }
      area.append(options);
    } else area.append(element('strong', '', impact(progress, project)));
    const pause = action('Pause and end visit', async () => {
      await state.finish(visit.id);
      return path(visit.id, 'close');
    }, 'gv-button secondary');
    area.append(row(complete, pause), element('small', '', 'Find unfinished projects in Quests on this browser. Pausing earns no gem.'));
    return area;
  }

  function session(visit, draft, progress) {
    const { map } = progress;
    const level = collectionFor(map, draft.levelId);
    const project = level?.projects.find(item => item.id === draft.projectId);
    if (!project || level.version !== draft.levelVersion || !level.skillIds.includes(draft.skillId)) {
      screen.append(heading('This guide has changed'), link('Return to Quests', '#quests'));
      return;
    }
    const nav = element('nav', 'q-nav');
    nav.setAttribute('aria-label', 'Project');
    if (project.volumeId) nav.append(link(volumeLabel(project.volumeId),
      address(map, level, draft.skillId, draft.origin, project.volumeId), 'gv-link'));
    nav.append(link(level.title, address(map, level, draft.skillId, draft.origin), 'gv-link'),
      returnLink(map, draft.skillId, draft.origin, visit), link('Quests', '#quests', 'gv-link'));
    const surface = element('div', 'pj-workspace');
    const prep = element('div', 'pj-card pj-prep');
    prep.append(picture(project), element('p', 'pj-story', project.invitation), materials(project));
    const steps = checklist(visit, draft, project);
    steps.append(finish(visit, draft, progress, project));
    surface.append(prep, steps);
    screen.append(heading(project.title, level.title + ' · ' + project.time), nav, contextLine(progress), surface);
  }

  function reward(saved, visit, attempt, progress) {
    const { map } = progress;
    const record = attempt.project;
    const level = collectionFor(map, record.levelId);
    const project = level?.projects.find(item => item.id === record.projectId);
    const panel = element('section', 'pj-result');
    const first = state.projectStatus(saved, record.levelId, record.projectId).firstId === attempt.id;
    const credit = record.credit === 'family' ? 'Family gem only' :
      attempt.goalCredit ? 'Quest task completed' : 'Quest gem earned';
    panel.append(element('h2', 'gv-subheading', record.title),
      element('strong', '', credit + ' · ' + activityFor(map, attempt.activityId).title));
    if (project && level.version === record.levelVersion && level.skillIds.includes(record.skillId)) {
      const actions = row(link(level.title, address(map, level, record.skillId, record.origin)),
        returnLink(map, record.skillId, record.origin, visit));
      if (project.volumeId) actions.prepend(link(volumeLabel(project.volumeId),
        address(map, level, record.skillId, record.origin, project.volumeId)));
      panel.append(element('p', 'pj-story', first ? project.outcome : project.repeat), actions);
    }
    screen.append(panel);
  }

  return { links, paused, render, session, reward, start, address, picture };
};
