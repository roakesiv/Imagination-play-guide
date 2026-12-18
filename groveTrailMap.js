(() => {
  'use strict';

  const svgNamespace = 'http://www.w3.org/2000/svg';

  function make(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  }

  function ink(tag, attributes) {
    const el = document.createElementNS(svgNamespace, tag);
    for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, value);
    return el;
  }

  function placeAt(el, x, y) {
    el.style.left = x + '%';
    el.style.top = y + '%';
  }

  function curve(trails, edge) {
    const start = trails.byId[edge.from];
    const end = trails.byId[edge.to];
    const [c, d] = edge.controls;
    return 'M ' + start.x + ' ' + start.y + ' C ' + c.join(' ') + ', ' + d.join(' ') + ', ' + end.x + ' ' + end.y;
  }

  function point(trails, edge, t) {
    const a = trails.byId[edge.from], b = trails.byId[edge.to];
    const [c, d] = edge.controls;
    const u = 1 - t;
    return {
      x: u*u*u*a.x + 3*u*u*t*c[0] + 3*u*t*t*d[0] + t*t*t*b.x,
      y: u*u*u*a.y + 3*u*u*t*c[1] + 3*u*t*t*d[1] + t*t*t*b.y
    };
  }

  function drawTrail(trails, edge) {
    const group = ink('g', {class: 'gt-trail' + (edge.requires ? ' gt-shortcut' : ''), 'data-trail': edge.id});
    const d = curve(trails, edge);
    for (const layer of ['edge', 'tread', 'dust']) {
      group.append(ink('path', {class: 'gt-' + layer, d}));
    }
    const tracks = ink('g', {class: 'gt-tracks'});
    // A pair of footprints follows the tangent of the road at each bend.
    for (let step = 1; step <= 5; step++) {
      const t = step / 6;
      const p = point(trails, edge, t), next = point(trails, edge, t + .012);
      const angle = Math.atan2(next.y - p.y, next.x - p.x) * 180 / Math.PI;
      const pair = ink('g', {transform: 'translate(' + p.x + ' ' + p.y + ') rotate(' + angle + ')'});
      pair.append(ink('ellipse', {cx: -.39, cy: -.33, rx: .46, ry: .23}),
                  ink('ellipse', {cx: .37, cy: .31, rx: .46, ry: .23}));
      tracks.append(pair);
    }
    group.append(tracks);
    if (edge.fireflies) {
      const lights = ink('g', {class: 'gt-fireflies'});
      for (const [t, offset] of [[.16, -1.6], [.27, 1.7], [.37, -1.8], [.68, 1.5], [.82, -1.7]]) {
        const p = point(trails, edge, t);
        lights.append(ink('circle', {cx: p.x, cy: p.y + offset, r: .82, class: 'gt-firefly-halo'}),
                      ink('circle', {cx: p.x, cy: p.y + offset, r: .36, class: 'gt-firefly'}));
      }
      group.append(lights);
    }
    return group;
  }

  function discoveries(trails, canvas, progress, picture, highlight) {
    const seen = new Set();
    for (const activity of window.groveCatalog.activities) {
      const mark = activity.landmark;
      if (!progress.landmarks.includes(mark.id) || seen.has(mark.id)) continue;
      seen.add(mark.id);
      const place = trails.byId[trails.placeForActivity(activity.id)];
      if (!place) continue;
      const [x, y, size] = trails.scenery[mark.id] || [place.x + 9, place.y - 5, 8];
      const title = trails.discoveryTitle(activity);
      const prop = make('span', 'gt-landmark' + (highlight === mark.id ? ' is-new' : ''));
      prop.dataset.landmark = mark.id;
      prop.setAttribute('role', 'img');
      prop.setAttribute('aria-label', title);
      prop.title = title;
      placeAt(prop, x, y);
      prop.style.width = size + '%';
      prop.append(picture(activity));
      if (progress.quest.landmarks.includes(mark.id)) {
        prop.classList.add('is-earned');
        prop.setAttribute('aria-label', title + ' · earned this quest');
      }
      canvas.append(prop);
    }
  }

  const borders = {
    winter: { description: 'Warm lights nestle in winter greenery.', leaf: '#23614e', vein: '#9fc89d' },
    spring: { description: 'Pink and white spring flowers frame the paths.', leaf: '#5e962e', vein: '#d6ec77' },
    summer: { description: 'Golden summer flowers frame the paths.', leaf: '#40733b', vein: '#bdd875' },
    autumn: { description: 'Copper leaves and acorns frame the autumn paths.', leaf: '#c75f26', vein: '#ffbf5a' }
  };

  // One botanical corner, repeated at the paper edges below all routes and discoveries.
  function seasonalBorder(season) {
    const { leaf, vein } = borders[season];
    const border = ink('svg', {class: 'gt-border', viewBox: '0 0 200 250', 'aria-hidden': 'true', focusable: 'false'});
    const sprig = ink('g', {'stroke-linejoin': 'round', 'stroke-linecap': 'round'});
    sprig.append(ink('path', {d: 'M-1 40 Q6 8 17 7 Q29 3 58 -1', fill: 'none', stroke: '#69431e', 'stroke-width': 1.5}));
    const winter = season === 'winter';
    const shape = winter ? 'M0 0 L4 -4 L4 -2 L11 -4 L8 -1 L16 0 L8 1 L11 4 L4 2 L4 4 Z'
      : 'M0 0 Q4 -7 14 0 Q5 7 0 0';
    for (const [x, y, angle] of [[1,34,-52],[4,24,-100],[6,18,-23],[9,12,-125],[14,8,29],
      [22,6,-53],[27,5,31],[34,4,-24],[40,2,16],[49,1,4]]) {
      const stem = ink('g', {transform: 'translate(' + x + ' ' + y + ') rotate(' + angle + ')'});
      stem.append(ink('path', {d: shape, fill: leaf, stroke: '#443e23', 'stroke-width': .45}),
        ink('path', {d: 'M1 0 H10', stroke: vein, 'stroke-width': .65}));
      sprig.append(stem);
    }
    for (const [x,y,size] of [[6,23,.8], [15,8,1], [36,6,.75], [49,3,.52]]) {
      const bud = ink('g', {transform: 'translate(' + x + ' ' + y + ') scale(' + size + ')'});
      if (winter) {
        bud.append(ink('circle', {r: 6, fill: '#ffdc71', opacity: .32}),
          ink('circle', {r: 3.5, fill: '#ffc14f'}),
          ink('path', {d: 'M0 -5 Q.7 -.7 4 0 Q.7 .7 0 5 Q-.7 .7 -4 0 Q-.7 -.7 0 -5', fill: '#fffbe1'}));
      } else if (season === 'autumn') {
        bud.append(ink('path', {d: 'M-3 0 Q-3 5 0 6 Q3 5 3 0 Z', fill: '#f8b54d', stroke: '#703813', 'stroke-width': .6}),
          ink('path', {d: 'M-4 0 Q0 -7 4 0 Q0 2 -4 0', fill: '#724129'}));
      } else {
        const spring = season === 'spring';
        const petals = spring ? 5 : 8;
        for (let i = 0; i < petals; i++) {
          bud.append(ink('ellipse', {cx: 0, cy: -3.2, rx: spring ? 2.45 : 1.65, ry: 3.5,
            transform: 'rotate(' + i * 360 / petals + ')', fill: spring ? '#fff0f1' : '#ffd83e',
            stroke: spring ? '#dc7890' : '#dd751e', 'stroke-width': .5}));
        }
        bud.append(ink('circle', {r: 2.15, fill: spring ? '#ffae37' : '#9c5424'}));
      }
      sprig.append(bud);
    }
    for (const transform of ['scale(.95)', 'translate(200 0) scale(-.76 .76)',
      'translate(0 250) scale(.85 -.85)', 'translate(200 250) scale(-1.08)']) {
      const corner = sprig.cloneNode(true);
      corner.setAttribute('transform', transform);
      border.append(corner);
    }
    return border;
  }

  function create({map: trails = window.groveTrails, journey, progress, landmarkPicture, highlight, onTravel, onArrive,
    season = progress.quest.seasonKey}) {
    const frame = make('figure', 'gt-map');
    frame.dataset.map = trails.id;
    const name = String(season).split('-')[0];
    const theme = Object.hasOwn(borders, name) ? name : 'winter';
    frame.dataset.season = theme;
    const canvas = make('div', 'gt-terrain');
    const art = make('img', 'gt-country');
    art.src = trails.terrain;
    art.alt = trails.description + ' ' + borders[theme].description;
    art.width = 800;
    art.height = 1000;
    canvas.append(art, seasonalBorder(theme));
    const roads = ink('svg', {class: 'gt-roads', viewBox: '0 0 100 100', preserveAspectRatio: 'none',
      'aria-hidden': 'true', focusable: 'false'});
    canvas.append(roads);
    let current = journey.placeId;
    let traveling = false;
    const visited = new Set(journey.visited);
    const walked = new Set(journey.walked);
    const roadById = new Map();
    for (const edge of trails.edges) {
      if (!trails.isOpen(edge, progress.landmarks)) continue;
      const road = drawTrail(trails, edge);
      road.classList.toggle('is-walked', walked.has(edge.id));
      if (edge.requires && highlight === edge.requires) road.classList.add('is-new');
      roads.append(road);
      roadById.set(edge.id, road);
      if (edge.fireflies) {
        const middle = point(trails, edge, .52);
        const crossing = make('span', 'gt-crossing-label', edge.name);
        placeAt(crossing, middle.x, middle.y - 2.3);
        canvas.append(crossing);
      }
    }
    discoveries(trails, canvas, progress, landmarkPicture, highlight);

    const token = make('span', 'gt-traveler');
    const sprite = make('img', 'gt-traveler-art');
    sprite.src = 'grove/amor-traveler.webp';
    sprite.alt = '';
    token.setAttribute('aria-hidden', 'true');
    token.append(sprite);
    canvas.append(token);
    const stops = new Map();
    for (const place of trails.places) {
      const stop = make(onTravel ? 'button' : 'span', 'gt-stop');
      if (onTravel) {
        stop.type = 'button';
        stop.addEventListener('click', () => travelTo(place.id));
      }
      stop.dataset.place = place.id;
      placeAt(stop, place.x, place.y);
      const stone = make('span', 'gt-stone', trails.seals[place.id]);
      stone.setAttribute('aria-hidden', 'true');
      stop.append(stone, make('span', 'gt-sign', place.name));
      stops.set(place.id, stop);
      canvas.append(stop);
    }
    const caption = make('figcaption', 'gt-caption');
    caption.setAttribute('role', 'status');
    caption.setAttribute('aria-live', 'polite');
    caption.setAttribute('aria-atomic', 'true');
    frame.append(canvas, caption);

    function showPosition() {
      const here = trails.byId[current];
      placeAt(token, here.x, here.y);
      token.dataset.placeId = current;
      caption.textContent = 'Amor is at ' + here.name + '.';
      for (const [id, stop] of stops) {
        const isCurrent = id === current;
        stop.classList.toggle('is-current', isCurrent);
        stop.classList.toggle('is-visited', visited.has(id));
        if (isCurrent) stop.setAttribute('aria-current', 'location');
        else stop.removeAttribute('aria-current');
        if (onTravel) stop.setAttribute('aria-label', (isCurrent ? 'Explore ' : 'Travel to ') + trails.byId[id].name);
      }
    }

    async function walk(route) {
      const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
      for (let i = 1; i < route.length; i++) {
        if (!frame.isConnected) return false;
        const edge = trails.edge(route[i - 1], route[i]);
        if (!edge) return false;
        // Another tab can open a shortcut after this board has been drawn.
        let road = roadById.get(edge.id);
        if (!road) {
          road = drawTrail(trails, edge);
          roadById.set(edge.id, road);
          roads.append(road);
        }
        const dx = trails.byId[route[i]].x - trails.byId[route[i - 1]].x;
        token.style.setProperty('--gt-facing', dx < 0 ? '-1' : '1');
        road.classList.add('is-walking');
        if (!reduceMotion) {
          const forwards = route[i - 1] === edge.from;
          const time = 610;
          const start = performance.now();
          await new Promise(done => {
            function advance(now) {
              if (!frame.isConnected || document.hidden) { done(); return; }
              const t = Math.min(1, (now - start) / time);
              const p = point(trails, edge, forwards ? t : 1 - t);
              placeAt(token, p.x, p.y);
              if (t >= 1) done();
              else requestAnimationFrame(advance);
            }
            advance(start);
          });
        }
        if (!frame.isConnected) return false;
        road.classList.remove('is-walking');
        road.classList.add('is-walked');
        walked.add(edge.id);
        current = route[i];
        visited.add(current);
      }
      showPosition();
      return true;
    }

    async function travelTo(id) {
      if (!onTravel || traveling || !frame.isConnected || !Object.hasOwn(trails.byId, id)) return false;
      traveling = true;
      frame.classList.add('is-moving');
      canvas.setAttribute('aria-busy', 'true');
      for (const stop of stops.values()) stop.setAttribute('aria-disabled', 'true');
      const origin = location.hash;
      try {
        const route = await onTravel(id, current);
        if (!route?.length || !frame.isConnected || location.hash !== origin) return false;
        caption.textContent = 'Traveling to ' + trails.byId[id].name + '…';
        const arrived = await walk(route);
        if (arrived && location.hash === origin) await onArrive?.(id);
        return arrived;
      } finally {
        traveling = false;
        frame.classList.remove('is-moving');
        canvas.removeAttribute('aria-busy');
        for (const stop of stops.values()) stop.removeAttribute('aria-disabled');
      }
    }

    showPosition();
    frame.travelTo = travelTo;
    return frame;
  }

  window.groveTrailMap = { create };
})();
