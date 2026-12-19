// One invitation at a time. The route suggests a next stop but never locks a place.
window.createWinterView = function ({ screen, element, link, action, heading, row, symbol, path,
  familyGems, side, resume }) {
  const state = window.groveState;
  const winter = state.winter;
  const stories = window.winterStories;
  const maps = window.groveTrails.maps;
  const base = '#quests/winter';
  const light = 'gv-button secondary';

  function image(src, alt = '', style = '') {
    const node = element('img', style);
    node.src = 'grove/' + src + '.webp';
    node.alt = alt;
    return node;
  }

  function lantern(lit) {
    const icon = element('span', 'w-lamp');
    icon.dataset.lit = lit;
    icon.setAttribute('aria-hidden', 'true');
    icon.append(element('i'));
    return icon;
  }

  function invitation(saved) {
    const run = winter.current(saved);
    const card = link('', base, 'w-invite');
    const title = run ? run.ended ? 'See the story ending' : 'Continue guided adventure' : 'Let’s go on an adventure';
    const details = element('span', '', run ? run.story.title :
      'Follow Amor, play twice at each stop and light the way home.');
    if (run) details.append(element('span', 'w-total', run.lit + ' of 6 lanterns lit'));
    const copy = element('span');
    copy.append(element('small', '', 'Winter stories · Guided play'), element('strong', '', title), details);
    if (run && !run.ended) {
      const partial = run.slots[run.placeId] === 1 ? run.placeId :
        run.story.stops.find(stop => run.slots[stop.placeId] === 1)?.placeId;
      if (partial) {
        const place = maps[run.story.mapId].byId[partial];
        copy.append(element('span', 'w-partial', place.name + ' · 1 of 2 sparks'));
      }
    }
    card.append(image('amor-traveler'), copy, symbol('›', 'w-arrow'));
    return card;
  }

  function offerSpark(saved, visit, attempt) {
    const id = winter.eligible(saved, visit.id, attempt.id);
    if (!id) return;
    const run = winter.current(saved);
    const note = element('div', 'w-offer');
    note.append(element('p', '', run.story.title + ' · Your gem already counts.'),
      action('Add a spark at ' + maps[run.story.mapId].byId[id].name, async () => {
        const included = await winter.include(run, visit.id, attempt.id);
        if (included) return base;
        note.replaceChildren(link('See the latest progress', base));
      }, light));
    screen.append(note);
  }

  function introduction(next, run) {
    const first = next === 0 && !run;
    const world = next === null;
    const title = world ? 'Welcome to Ninesia' : first ? 'Welcome to Amor’s Grove' : 'Back to Amor’s Grove';
    screen.append(heading(title, world ? 'Winter stories · River Valley' : 'Ninesia · River Valley'));
    const spread = element('section', 'w-book w-intro');
    const scene = element('div', 'w-scene' + (world ? ' w-valley' : ''));
    scene.append(image(world ? 'river-valley' : 'map',
      world ? 'A bridge between River Village and the woods' : 'A sunlit grove, with a cottage beside the creek'));
    if (world) scene.append(element('span', 'w-village', 'River Village'), element('span', 'w-woods', 'Amor’s Grove'));
    scene.append(image('amor-traveler', 'Amor', 'w-amor'));
    const page = element('div', 'w-page');
    if (world) {
      page.append(element('p', 'gv-kicker', 'Three winter adventures'),
        element('h2', '', '“Quick, over the bridge!”'),
        element('p', '', 'Amor has spotted a firefly in River Valley. It’s daylight, and the little one still hasn’t found its way home.'),
        link('Follow Amor to the Grove', base + '/grove', 'gv-button primary'));
    } else {
      const story = stories[next];
      page.append(element('p', 'gv-kicker', 'Winter story ' + (next + 1) + ' of ' + stories.length),
        element('h2', '', story.title), element('p', '', story.intro),
        element('p', 'w-tip', 'Play a little at a time. You can visit any stop, repeat a game or invent your own.'),
        action('Let’s go!', async () => {
          await winter.start(run);
          return base;
        }));
    }
    spread.append(scene, page);
    screen.append(spread, row(link('Back to Quests', '#quests', 'gv-link')));
  }

  function meter(saved, run) {
    const strip = element('div', 'w-meter');
    const lights = element('span', 'w-lights');
    for (const stop of run.story.stops) lights.append(lantern(run.slots[stop.placeId]));
    strip.append(lights, element('strong', '', run.lit + ' of 6 lit'), familyGems(state.progress(saved).total));
    return strip;
  }

  function board(run, choose) {
    const map = maps[run.story.mapId];
    const stage = element('div', 'w-board');
    stage.setAttribute('role', 'group');
    stage.setAttribute('aria-label', 'Choose a stop in ' + map.name);
    stage.append(image('map', '', 'w-land'));
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    const stops = run.story.stops.map(s => map.byId[s.placeId]);
    for (const [index, place] of stops.entries()) {
      const next = stops[(index + 1) % stops.length];
      const edge = map.edge(place.id, next.id);
      if (!edge) continue;
      const way = document.createElementNS(svg.namespaceURI, 'path');
      const points = edge.from === place.id ? edge.controls : [...edge.controls].reverse();
      way.setAttribute('d', 'M' + place.x + ',' + place.y + ' C' + points.join(' ') + ' ' + next.x + ',' + next.y);
      svg.append(way);
    }
    stage.append(svg);
    for (const place of stops) {
      const n = run.slots[place.id];
      const button = action('', () => choose(place.id), 'w-pin');
      button.style.left = place.x + '%';
      button.style.top = place.y + '%';
      button.dataset.place = place.id;
      button.dataset.lit = n;
      button.setAttribute('aria-pressed', String(run.placeId === place.id));
      button.setAttribute('aria-label', place.name + ' · ' + (n === 2 ? 'Lantern lit' : n + ' of 2 sparks'));
      const count = element('span');
      count.append(lantern(n), document.createTextNode(n === 2 ? '✓' : n + '/2'));
      button.append(count, element('b', '', place.name));
      stage.append(button);
    }
    return stage;
  }

  function sharedVisit(saved, run) {
    const visit = saved.visits.find(item => item.id === saved.activeVisitId);
    if (!visit || !run.links.some(ref => visit.attempts.some(play => play.id === ref.id))) return;
    const note = element('div', 'w-offer');
    note.append(element('p', '', 'Your shared spark is here. Its gem stays in the Explore & Play visit. Finish each visit separately for its report.'),
      link('Return to Explore & Play', resume(saved), light));
    screen.append(note);
  }

  function ending(saved, run) {
    const { story, chapter } = run;
    const next = stories[chapter + 1];
    screen.append(heading(story.endingTitle, 'Winter story ' + (chapter + 1) + ' complete'));
    const panel = element('section', 'w-book w-ending');
    const pictures = element('div', 'w-scenes');
    for (const stop of story.stops) pictures.append(window.winterArt.picture(stop.placeId, chapter));
    const copy = element('div', 'w-page');
    copy.append(element('p', 'gv-kicker', 'All six lanterns lit'), element('h2', '', story.title),
      element('p', '', story.ending), familyGems(state.progress(saved).total),
      element('h3', '', next ? 'Next time · ' + next.title : 'All three winter stories complete!'),
      link(next ? 'Start the next quest' : 'Play the stories again', base + '/next', 'gv-button primary'));
    panel.append(pictures, copy);
    screen.append(panel, row(link('Quests', '#quests'), link('Recent visits', '#quests/visits'),
      link('Family memories', '#quests/memories')));
    sharedVisit(saved, run);
  }

  function render(saved, step) {
    const run = winter.current(saved);
    if (!run) return introduction(step === 'grove' ? 0 : null, null);
    if (run.ended) {
      if (step === 'next') return introduction((run.chapter + 1) % stories.length, run);
      return ending(saved, run);
    }
    const { story, placeId, pick, slots, chapter } = run;
    const map = maps[story.mapId];
    const place = map.byId[placeId];
    const stop = story.stops.find(s => s.placeId === placeId);
    const score = slots[placeId];
    const page = element('div', 'w-page');
    page.setAttribute('aria-live', 'polite');
    const header = heading(story.title, 'Amor’s Grove · Winter story ' + (chapter + 1) + ' of ' + stories.length);
    header.classList.add('w-heading');
    screen.append(header, meter(saved, run));
    const spread = element('section', 'w-book');
    // Keep each decision on one history entry. Home and Back cannot repeat a play.
    async function refresh(result, message) {
      const ok = await result;
      if (!page.isConnected) return;
      const draft = page.querySelector('#winter-own[open] input')?.value;
      window.groveView.render(location.hash.slice(1), false);
      const panel = screen.querySelector('.w-page');
      if (!panel) return;
      if (!ok && draft) {
        const edit = panel.querySelector('#winter-idea');
        if (edit) {
          edit.value = draft;
          edit.closest('details').open = true;
        } else {
          panel.append(element('p', 'w-tip', 'Your uncounted idea · ' + draft));
        }
      }
      if (!ok || message) {
        if (ok && message) {
          const latest = state.read();
          const play = winter.current(latest)?.visits.at(-1)?.attempts.at(-1);
          const builder = state.side.current(latest, 'lego');
          if (builder?.entries.some(entry => entry.attemptId === play?.id)) {
            message += builder.complete ? ' · Master Builder star earned!' : ' · Master Builder ' + builder.count + ' of 7';
          }
        }
        const note = element('p', 'w-feedback', ok ? message : 'Your place changed in another tab. Check the latest stop before counting a play.');
        note.setAttribute('role', 'status');
        panel.prepend(note);
      }
      // Do not let a double tap confirm the next invitation at the same spot.
      if (ok && message) {
        const again = panel.querySelector('.gv-actions .primary');
        if (again) {
          again.disabled = true;
          setTimeout(() => { again.disabled = false; }, 450);
        }
      }
      const focus = panel.querySelector('h2');
      focus.tabIndex = -1;
      focus.focus({ preventScroll: true });
      if (panel.getBoundingClientRect().bottom > window.innerHeight) panel.scrollIntoView({ block: 'nearest' });
    }
    function choose(id) {
      if (id === placeId) {
        page.scrollIntoView({ block: 'nearest' });
        return;
      }
      return refresh(winter.select(run, id));
    }
    spread.append(board(run, choose), page);
    const stepName = place.name + ' · ' + score + ' of 2 sparks';
    page.append(element('p', 'gv-kicker', stepName));
    if (score === 2) {
      const offset = story.stops.indexOf(stop) + 1;
      const next = story.stops.slice(offset).concat(story.stops.slice(0, offset)).find(s => slots[s.placeId] < 2);
      page.append(element('h2', '', 'Lantern lit!'), window.winterArt.picture(placeId, chapter),
        element('p', '', stop.reward));
      if (next) page.append(action('On to ' + map.byId[next.placeId].name, () => choose(next.placeId)));
      else page.append(action(story.finish, () => refresh(winter.end(run))));
    } else {
      const idea = stop.ideas[pick];
      const confirm = name => refresh(winter.play(run, name), '+1 family gem · ' + (score ? 'Two sparks!' : 'One more spark!'));
      const own = element('details', 'w-own');
      own.id = 'winter-own';
      const label = element('label', '', 'What did you do? (optional)');
      const input = element('input');
      input.type = 'text';
      input.maxLength = 100;
      input.id = 'winter-idea';
      label.append(input);
      own.append(element('summary', '', 'We did our own thing'), label,
        action('Count our idea', () => confirm(input.value)));
      page.append(element('h2', '', stop.title), element('p', '', idea.prompt),
        row(action('We did it!', () => confirm()), action('Another idea', () =>
          refresh(winter.select(run, placeId, 1 - pick)), light)), own);
    }
    const options = row();
    const visit = run.visits.at(-1);
    if (visit && !visit.closed) {
      options.append(action('Finish for today', async () =>
        await winter.pause(run) ? path(visit.id, 'report') : '#quests', light));
    }
    options.append(link('Back to Quests', '#quests', 'gv-link'),
      link('Family memories', '#quests/memories', 'gv-link'));
    screen.append(spread, options);
    sharedVisit(saved, run);
    const sides = element('nav', 'sq-links');
    sides.setAttribute('aria-label', 'Side quests');
    for (const key of state.side.keys) {
      if (state.side.current(saved, key) || (key === 'lego' && placeId === 'hill') ||
          (key === 'nature' && placeId === 'creek')) {
        sides.append(side.shortcut(saved, key));
      }
    }
    if (sides.childElementCount) screen.append(sides);
  }

  return { render, invitation, offerSpark };
};
