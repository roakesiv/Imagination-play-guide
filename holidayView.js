// The calendar suggests a night. It never gates a game or writes progress.
window.createHolidayView = function ({ screen, element, heading, row, symbol, link, action, context,
  path, projects, address, words, card, meter, tally, launchButton }) {
  const state = window.groveState;
  const side = state.side;
  const { nights, magic } = window.holidayPlay;
  const keys = ['yule', 'magic'];
  const has = key => keys.includes(key);
  const games = key => key === 'yule' ? nights : magic;
  const game = id => nights.find(item => item.id === id) || magic.find(item => item.id === id);
  const route = (key, item) => address(key) + '/' + item.id;
  const lit = (run, item) => run?.entries.some(entry => entry.nightId === item.id);
  const label = item => 'Night ' + item.number + ' · ' + item.date;
  const prize = { yule: 'Keeper of the Returning Light', magic: 'Winter Lightmaker' };

  function reward(saved, attempt) {
    for (const key of keys) {
      const run = side.current(saved, key);
      const entry = run?.entries.find(item => item.attemptId === attempt.id);
      if (!entry) continue;
      const note = run.complete && entry === run.entries.at(-1) ? 'See your award →' :
        key === 'yule' ? 'Night ' + game(entry.nightId).number + ' is glowing!' : 'A spark of Winter Magic!';
      screen.append(card(saved, key, note));
    }
    if (attempt.holidayId === 'memory-star') {
      screen.append(link('Keep a family memory', '#quests/memories/new', 'gv-link'));
    }
  }

  function nextNight(run) {
    const today = new Date();
    const day = today.getDate();
    const index = today.getMonth() === 11 ? day - 21 : today.getMonth() === 0 && day === 1 ? 11 : -1;
    const tonight = nights[index];
    return tonight && !lit(run, tonight) ? tonight : nights.find(item => !lit(run, item));
  }

  function top(saved, key, title, subtitle, detail) {
    const header = heading(title, subtitle);
    header.classList.add('sq-heading');
    const nav = row(link('Quests', '#quests', 'gv-link'));
    if (detail) nav.prepend(link(words[key].title, address(key), 'gv-link'));
    if (state.winter.current(saved)) nav.append(link('Guided adventure', '#quests/winter', 'gv-link'));
    screen.append(header, nav);
  }

  function status(key, run) {
    const result = element('h2', '', run?.complete ? prize[key] : tally(key, run));
    result.id = 'sq-status';
    result.tabIndex = -1;
    return result;
  }

  function board(saved, key, run) {
    const yule = key === 'yule';
    const section = element('section', 'hp-board');
    section.dataset.side = key;
    const scene = window.yuleArt.picture(key, run);
    const panel = element('div', 'hp-panel');
    panel.append(status(key, run));
    if (run) panel.append(meter(key, run));
    if (run?.complete) {
      const stars = run.round + (run.round === 1 ? ' star' : ' stars');
      panel.append(element('strong', 'hp-stars', '★ ' + stars + ' earned · ' + run.count + ' of ' + side.limit(key)),
        element('p', 'hp-story', yule ?
          '“Look! All twelve lanterns are shining. The sun is peeking over the hills, and every little friend has found the way home.”' :
          '“Follow the colors on the floor! Your seven little wonders have filled the cottage with light.”'),
        row(launchButton(key, run), link('Keep a family memory', '#quests/memories/new', 'gv-link')),
        element('p', 'hp-note', 'A new round keeps your stars, gems and other quests.'));
    } else {
      const story = yule ? [
        '“The lantern trail is dark,” whispers Amor. “Will you help me bring the light back, one little spark at a time?”',
        '“Look how far we can see! Which little lantern shall we wake next?”',
        '“Just one dark lantern left. I can almost see the sunrise!”'
      ] : [
        '“Can we catch the sun in a window or fit the Earth in our hands? Let’s try a little winter magic!”',
        '“The stars are coming out in our window! What shall we try next?”',
        '“One last little wonder will fill the window with stars!”'
      ];
      const stage = !run?.count ? 0 : run.count === side.limit(key) - 1 ? 2 : 1;
      panel.append(element('p', 'hp-story', story[stage]));
      if (!run) {
        panel.append(launchButton(key, run), element('p', 'hp-note', 'Only new play counts. You can peek at any activity first.'));
      } else {
        if (run.round > 1) panel.append(element('strong', 'hp-stars', '★ ' + (run.round - 1) + ' earned'));
        if (yule) {
          const next = nextNight(run);
          panel.append(link('Night ' + next.number + ' · ' + next.title, route(key, next), 'gv-button primary'));
        } else {
          panel.append(element('p', 'hp-note', 'Pick any seven plays below. Trying a favorite again counts.'));
        }
      }
    }
    section.append(scene, panel);
    screen.append(section);
  }

  function menu(saved, key, run) {
    const yule = key === 'yule';
    const intro = yule ?
      'Dec 21 to Jan 1 is our family’s story calendar. Each night pairs a little learning with a game we made up. Play in any order, skip days or catch up. Each night lights once.' :
      'Mix crafts and experiments. Quick crafts, kit activities and finished suncatcher, paper lantern or wish chain projects count too. One play earns one gem, even when it helps several quests.';
    screen.append(element('h2', 'gv-subheading', yule ? 'Choose a night' : 'Choose a little wonder'),
      element('p', 'hp-note', intro));
    const menu = element('ol', 'hp-grid');
    menu.dataset.side = key;
    const sources = !yule && run ? side.attempts(saved) : null;
    const played = run && !yule ? run.entries.map(entry => sources.get(entry.attemptId)) : [];
    for (const item of games(key)) {
      const choice = link('', route(key, item), 'hp-choice');
      const count = yule ? Number(!!lit(run, item)) :
        played.filter(p => (p.holidayId || p.project?.projectId) === item.id).length;
      choice.dataset.game = item.id;
      const copy = element('span');
      copy.append(element('small', '', yule ? label(item) : item.kit.split(' · ')[0]),
        element('strong', '', item.title));
      choice.append(symbol(item.icon, 'hp-icon'), copy);
      if (count) {
        choice.classList.add('hp-lit');
        choice.append(element('span', 'hp-check', yule ? '★ Lit' : '✓ ×' + count));
      } else choice.append(symbol('›', 'sq-arrow'));
      const li = element('li');
      li.append(choice);
      menu.append(li);
    }
    screen.append(menu);
    if (played.length) {
      const log = element('ol', 'hp-log');
      for (const play of played) log.append(element('li', '', play.quickTitle || play.holidayTitle || play.project.title));
      screen.append(element('h2', 'gv-subheading', 'Our little wonders'), log);
    }
    if (!yule) screen.append(row(link('Magic & experiments', '#quests/quick/wonders'),
      link('Quick crafts', '#quests/quick/crafts'), link('Our activity kits', '#quests/quick/kits')));
    screen.append(card(saved, yule ? 'magic' : 'yule'));
  }

  function guide(saved, item) {
    const level = window.groveCatalog.levels.find(level => level.projects?.some(project => project.id === item.id));
    if (!level) return null;
    const project = level.projects.find(project => project.id === item.id);
    const progress = state.projectStatus(saved, level.id, item.id);
    const button = projects.start(context(saved), level, project, level.skillIds[0], 'skills', progress);
    button.textContent = progress.draft ? 'Resume project guide' : 'Use the project guide';
    button.setAttribute('aria-label', button.textContent + ' · ' + project.title);
    button.className = 'gv-button secondary';
    return { button, draft: progress.draft };
  }

  function controls(saved, key, run, item) {
    const area = element('div', 'hp-controls');
    area.append(status(key, run));
    if (!run) {
      area.append(element('p', 'hp-note', 'Start this quest before you count the game.'), launchButton(key, run));
    } else if (run.complete || lit(run, item)) {
      const title = run.complete ? 'See your award' : 'Already lit · Choose another night';
      area.append(link(title, address(key), 'gv-button primary'));
    } else {
      const project = guide(saved, item);
      const sources = key === 'magic' ? side.attempts(saved) : null;
      const repeated = sources && run.entries.some(entry => {
        const play = sources.get(entry.attemptId);
        return (play.holidayId || play.project?.projectId) === item.id;
      });
      const confirm = action(repeated ? 'We played again!' : 'We did it!', async () => {
        const result = await side.play(saved, key, item.id);
        if (result) return path(result.visitId, 'reward', result.attemptId);
        if (!area.isConnected) return;
        window.groveView.render(location.hash.slice(1), false);
        const notice = element('p', 'gv-notice', 'Your progress changed. Check the latest count before playing again.');
        notice.setAttribute('role', 'status');
        screen.prepend(notice);
      });
      const options = row(confirm);
      if (project) {
        if (project.draft) options.replaceChildren(project.button);
        else options.append(project.button);
      }
      area.append(options, element('p', 'hp-note', project?.draft ?
        'You have a project in progress. Finish it in the guide to count this play once.' :
        project ? 'Count this play here or finish it in the guide. Either way, one gem.' :
          'Play it your way. Confirm once for one family gem.'));
    }
    return area;
  }

  function detail(saved, key, run, item) {
    const panel = element('section', 'hp-detail');
    panel.dataset.side = key;
    const lesson = element('section', 'hp-lesson');
    lesson.append(symbol(item.icon, 'hp-token'), element('p', 'gv-kicker', 'A little learning'),
      element('h2', 'gv-subheading', item.theme), element('p', '', item.learn));
    if (item.source) {
      const source = link(item.source[0], item.source[1], 'hp-source');
      source.target = '_blank';
      source.rel = 'noopener noreferrer';
      const more = element('details');
      more.append(element('summary', '', 'For grown-ups'), source);
      lesson.append(more);
    }
    const play = element('section', 'hp-play');
    const steps = element('ol');
    for (const line of item.steps) steps.append(element('li', '', line));
    play.append(element('p', 'gv-kicker', 'Read aloud as Amor'), element('p', 'hp-story', item.story),
      element('strong', 'hp-kit', item.kit), steps, controls(saved, key, run, item));
    panel.append(lesson, play);
    screen.append(panel);
    const other = key === 'yule' ? 'magic' : 'yule';
    if (games(other).includes(item) && !run?.complete) {
      const companion = side.current(saved, other);
      if (!companion?.complete && !lit(companion, item)) {
        screen.append(link(companion ? 'Also counts toward ' + words[other].title :
          'Start ' + words[other].title + ' first to count this play there too', address(other), 'gv-link'));
      }
    }
  }

  function render(saved, key, gameId) {
    const run = side.current(saved, key);
    const item = games(key).find(game => game.id === gameId);
    if (item) {
      top(saved, key, item.title, key === 'yule' ? label(item) : 'Winter Magic · Light in the Darkness', true);
      detail(saved, key, run, item);
    } else {
      const name = key === 'yule' ? 'Lantern Trail of Returning Light' : 'Light in the Darkness';
      top(saved, key, words[key].title, name + (run ? ' · Round ' + run.round : ''));
      board(saved, key, run);
      menu(saved, key, run);
    }
  }

  return { has, game, lit, render, reward };
};
