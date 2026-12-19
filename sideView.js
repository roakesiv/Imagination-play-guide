// A family can follow either goal or both, from either map. Every way to play
// below uses an existing activity, project or discovery confirmation.
window.createSideView = function ({ screen, element, heading, row, symbol, link, action,
  context, choose, path, projects, discovery }) {
  const state = window.groveState;
  const side = state.side;
  const { levels, groups, byId } = window.groveCatalog;
  const workshop = levels.find(level => level.id === 'lego-workshop');
  const wildlife = levels.find(level => level.id === 'winter-wildlife');
  const address = key => '#quests/side/' + key;
  const words = {
    yule: { title: 'The Twelve Nights of Yule', goal: '12 lanterns · Dec 21 – Jan 1', unit: 'lanterns' },
    magic: { title: 'Winter Magic', goal: '7 crafts or experiments', unit: 'plays' },
    lego: {
      title: 'Grove Master Builder', goal: '7 LEGO builds', unit: 'builds',
      invitation: '“Can you build a lookout tall enough for a firefly? Let’s fill the workshop with seven creations!”',
      rules: 'Finish a LEGO Workshop project, a Build something card or a guided building game. A fresh build from the same plan counts again.',
      ending: 'Seven builds! Amor can see all the way to the river from your tower. What will you build for the view?'
    },
    nature: {
      title: 'Winter Nature Explorer', goal: '7 different clues', unit: 'clues',
      invitation: '“A feather, a rustle, a leaf. How many different clues can we find together?”',
      rules: 'Mark different field cards, then finish the outing. Seen, heard and unsure all count. Each card counts once, including the mystery card. One walk can add several clues and earns one gem.',
      ending: 'Seven different clues! The little bird found a branch above your trail. Which discovery would you show Amor first?'
    }
  };
  const holidays = window.createHolidayView({ screen, element, heading, row, symbol, link, action, context,
    path, projects, address, words, card, meter, tally, launchButton });

  function tally(key, run) {
    if (!run) return words[key].goal;
    const score = run.count + ' of ' + side.limit(key);
    return run.complete ? '★ Complete · ' + score : score + ' ' + words[key].unit;
  }

  function meter(key, run) {
    const track = element('span', 'sq-meter');
    track.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < side.limit(key); i++) {
      const earned = key === 'yule' ? holidays.lit(run, window.holidayPlay.nights[i]) : i < run.count;
      track.append(element('i', earned ? 'sq-earned' : ''));
    }
    return track;
  }

  function card(saved, key, message) {
    const run = side.current(saved, key);
    const item = link('', address(key), 'sq-card');
    item.dataset.side = key;
    const copy = element('span', 'sq-copy');
    copy.append(element('strong', '', words[key].title), element('span', '', tally(key, run)));
    if (run) copy.append(meter(key, run));
    if (message) copy.append(element('span', 'sq-reason', message));
    const art = holidays.has(key) ? window.yuleArt.picture(key, run) :
      window.sideArt.picture(key, !!run?.complete);
    item.append(art, copy, symbol('›', 'sq-arrow'));
    return item;
  }

  function shelf(saved) {
    const section = element('section', 'sq-shelf');
    const cards = element('div', 'sq-pair');
    for (const key of ['yule', 'magic', 'lego', 'nature']) cards.append(card(saved, key));
    section.append(element('h2', 'gv-subheading', 'Side quests'), cards);
    return section;
  }

  function shortcut(saved, key) {
    const run = side.current(saved, key);
    const label = run || holidays.has(key) ? words[key].title + ' · ' + tally(key, run) : 'Try a side quest · ' + words[key].goal;
    const entry = link(label, address(key), 'sq-shortcut');
    entry.dataset.side = key;
    return entry;
  }

  function reward(saved, attempt) {
    holidays.reward(saved, attempt);
    const key = side.kind(attempt);
    const run = side.current(saved, key);
    if (!run) return;
    const matches = run.entries.filter(entry => entry.attemptId === attempt.id);
    let message;
    if (run.complete && run.entries.at(-1).attemptId === attempt.id) message = 'You did it! See your award →';
    else if (matches.length) message = key === 'lego' ? 'This build counts toward your tower.' :
      matches.length === 1 ? 'One new clue on this outing.' : matches.length + ' new clues on this outing.';
    else if (key === 'nature' && !run.complete) message = 'Finish an outing with a new field card to add a clue.';
    else return;
    screen.append(card(saved, key, message));
  }

  function collection(saved, key, run) {
    const list = element('ol', 'sq-collection');
    const sources = side.attempts(saved);
    for (const entry of run.entries) {
      const source = sources.get(entry.attemptId);
      const tile = element('li');
      if (key === 'nature') {
        const clue = wildlife.cards.find(item => item.id === entry.cardId);
        tile.append(discovery.picture(wildlife, clue), element('span', '', clue?.title || 'Earlier clue'));
      } else {
        const project = workshop.projects.find(item => item.id === source.project?.projectId);
        tile.append(project ? projects.picture(project) : symbol('🧱'),
          element('span', '', source.project?.title || source.label || 'Our build ' + (list.childElementCount + 1)));
      }
      list.append(tile);
    }
    return list;
  }

  function destinations(saved, key) {
    const progress = context(saved);
    const { map, season } = progress;
    const visit = saved.visits.find(item => item.id === saved.activeVisitId);
    if (key === 'lego') {
      const skill = groups.find(group => group.id === 'make-magic');
      const pending = visit?.attempts.find(item => item.activityId === 'build' && !item.completed);
      const quick = pending ? link('Resume our build', path(visit.id, 'activity', pending.id)) :
        action('Build something', () => choose(null, byId.build, 'skill', map, skill), 'gv-button secondary');
      const actions = row(link('LEGO Workshop', projects.address(map, workshop, skill.id, 'skills'), 'gv-button primary'), quick);
      const draft = saved.projects?.find(project => project.levelId === workshop.id);
      const project = draft && workshop.projects.find(item => item.id === draft.projectId);
      if (project) {
        const resume = projects.start(progress, workshop, project, skill.id, 'skills', { draft });
        resume.textContent = 'Resume ' + project.title;
        actions.append(resume);
      }
      return actions;
    }
    const pending = visit?.attempts.find(item => item.levelId && !item.completed);
    const level = window.groveSeasons.discovery(season);
    const target = map.id + '/' + level.id + '/skills';
    const actions = row(link(level.title, '#quests/level/' + target, 'gv-button primary'),
      link('Our field guide', '#quests/collection/' + target));
    if (pending) actions.prepend(link('Resume discovery', path(visit.id, 'activity', pending.id)));
    return actions;
  }

  function launchButton(key, run) {
    const launch = action(run ? 'Play another round' : 'Start side quest', async () => {
      await side.start(key, run?.id ?? null);
      if (!launch.isConnected) return;
      window.groveView.render(location.hash.slice(1), false);
      document.getElementById('sq-status')?.focus();
      const confirm = screen.querySelector('.hp-controls .gv-actions .primary');
      if (confirm) {
        confirm.disabled = true;
        setTimeout(() => { confirm.disabled = false; }, 450);
      }
    });
    return launch;
  }

  function render(saved, key, gameId) {
    if (holidays.has(key)) return holidays.render(saved, key, gameId);
    const run = side.current(saved, key);
    const copy = words[key];
    const section = element('section', 'sq-page');
    section.dataset.side = key;
    const panel = element('div', 'sq-content');
    const completed = run?.complete;
    const title = completed ? 'You earned your star!' : run ? tally(key, run) : copy.goal;
    const status = element('h2', '', title);
    status.tabIndex = -1;
    status.id = 'sq-status';
    panel.append(status);
    if (run) panel.append(meter(key, run));
    panel.append(element('p', 'sq-story', completed ? copy.ending : copy.invitation));
    if (!completed) panel.append(element('p', '', copy.rules));
    if (!run || completed) {
      panel.append(launchButton(key, run), element('p', 'sq-note', run ?
        'A new round starts at zero. Your stars, gems and previous visits stay.' :
        'Count new play from now on. Your adventure keeps its place.'));
    } else {
      panel.append(destinations(saved, key));
      if (key === 'lego') panel.append(element('p', 'sq-note', 'Already built something? Choose Build something and confirm it once.'));
    }
    const art = element('div', 'sq-art');
    art.append(window.sideArt.picture(key, !!completed));
    const earned = run ? run.round - (completed ? 0 : 1) : 0;
    if (earned) art.append(element('strong', '', '★ ' + earned + (earned === 1 ? ' star earned' : ' stars earned')));
    section.append(art, panel);
    const header = heading(copy.title, run ? 'Side quest · Round ' + run.round : 'Side quest');
    header.classList.add('sq-heading');
    const nav = row(link('Quests', '#quests', 'gv-link'));
    if (state.winter.current(saved)) nav.append(link('Guided adventure', '#quests/winter', 'gv-link'));
    screen.append(header, nav, section);
    if (run?.count) {
      screen.append(element('h2', 'gv-subheading', key === 'lego' ? 'Our builds' : 'Our clues'), collection(saved, key, run));
    }
    screen.append(card(saved, key === 'lego' ? 'nature' : 'lego'));
  }

  return { render, shelf, shortcut, reward, game: holidays.game, tally, title: key => words[key].title };
};
