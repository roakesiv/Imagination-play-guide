// The trail and the craft table share the same hills, seen at different times.
(() => {
  'use strict';
  const ink = '#402d49', cream = '#fff5cd', gold = '#ffc54e', coral = '#ed765b';
  const plum = '#774360', pine = '#184959', jade = '#337868', mint = '#8bd7ac';
  let instance = 0;

  function add(parent, tag, attrs) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (parent) parent.append(node);
    return node;
  }
  const path = (g, d, fill, stroke = 'none', width = 2) =>
    add(g, 'path', { d, fill, stroke, 'stroke-width': width });
  const line = (g, d, stroke = ink, width = 2) => path(g, d, 'none', stroke, width);
  const dot = (g, cx, cy, r, fill, stroke = 'none') => add(g, 'circle', { cx, cy, r, fill, stroke });
  const place = (g, x, y, scale = 1, angle = 0) =>
    add(g, 'g', { transform: `translate(${x} ${y}) rotate(${angle}) scale(${scale})` });
  const spark = (g, x, y, s) =>
    path(place(g, x, y, s), 'M0 -1Q.1 -.12 .8 0Q.1 .12 0 1Q-.1 .12 -.8 0Q-.1 -.12 0 -1', cream);

  function landscape(g, dawn, magic) {
    const id = 'yule-sky-' + ++instance;
    const colors = magic ? ['#539fbe', '#a0e5df', '#fff0af'] :
      dawn ? ['#6a6bab', '#f39a89', '#ffdb82'] : ['#242549', '#504574', '#e99583'];
    const sky = add(add(g, 'defs', {}), 'linearGradient', { id, x2: 0, y2: 1 });
    colors.forEach((color, i) => add(sky, 'stop', { offset: i / 2, 'stop-color': color }));
    path(g, 'M0 0H600V178H0Z', 'url(#' + id + ')');
    if (dawn) {
      const sun = place(g, 187, 140);
      for (let i = 0; i < 9; i++) line(place(sun, 0, 0, 1, i * 22.5 - 90), 'M0 -43V-53', cream, 3);
      dot(sun, 0, 0, 69, '#fff1a937');
      dot(sun, 0, 0, 35, cream);
    } else if (!magic) {
      dot(g, 189, 117, 34, '#fff1c118');
      path(g, 'M199 94A24 24 0 1 0 212 127A21 21 0 0 1 199 94', cream);
    }
    for (const [x, y, s] of [[46, 90, 5], [119, 117, 8], [244, 100, 6], [281, 78, 4],
      [387, 92, 5], [444, 117, 8], [478, 97, 4], [551, 88, 6]]) spark(g, x, y, s);
    path(g, 'M0 130Q60 106 134 144T284 146T428 137T600 114V197H0Z', magic ? '#81b594' : '#545b80');
    path(g, 'M0 158Q87 123 194 172T381 168T600 126V214H0Z', magic ? '#69a383' : '#397482');
    path(g, 'M0 157Q132 143 231 185Q341 205 461 162T600 153V280H0Z', jade);
    path(g, 'M0 240Q92 208 205 225Q389 254 600 192V280H0Z', '#265c5a');
  }

  function cottage(g) {
    path(g, 'M328 199C285 217 193 208 228 238S286 258 258 280H368C375 253 281 246 254 233S327 221 344 199Z', '#efa86f');
    line(g, 'M248 243Q315 265 301 280M287 213Q259 217 234 222', '#ffd894', 5);
    for (const [x, y, s] of [[65, 217, 1.3], [123, 201, .7], [498, 208, 1.1], [552, 226, 1.45]]) {
      const tree = place(g, x, y, s);
      line(tree, 'M0 0V-35', ink, 7);
      path(tree, 'M0 -94L-23 -56L-13 -59L-31 -30L-19 -33L-40 -8Q0 -1 40 -8L19 -33L31 -30L13 -59L23 -56Z', pine);
      path(tree, 'M0 -94L3 -67L-16 -57M-8 -49L0 -56L-3 -37L-25 -32M-12 -25L4 -31L-4 -13L-34 -9', '#4f9580');
    }
    const c = place(g, 336, 203);
    path(c, 'M-45 -47V0H82V-47L52 -88H0Z', '#e69966', ink);
    line(c, 'M45 0V-45M80 -45V0', plum, 5);
    path(c, 'M-42 0H42V-46L0 -90L-42 -46Z', '#ffcf8b', ink);
    path(c, 'M-53 -44L0 -98H61L98 -44H45L0 -83L-45 -38Z', '#b75250', ink, 3);
    path(c, 'M0 -98L49 -54H91L98 -44H45L0 -83Z', plum);
    line(c, 'M23 -84H68M37 -71H78M49 -59H85', '#f38d62', 3);
    path(c, 'M51 -81V-113H66V-81ZM48 -113H69V-106H48Z', '#ca795c', ink);
    line(c, 'M56 -119Q50 -124 55 -128', '#fff0ca80', 4);
    dot(c, 0, -54, 11, gold, ink);
    line(c, 'M-9 -54H9M0 -63V-45');
    path(c, 'M-12 0V-23A12 12 0 0 1 12 -23V0Z', pine, ink);
    dot(c, 6, -14, 2.5, gold);
    for (const x of [-28, 28, 63]) {
      const pane = place(c, x, -23);
      dot(pane, 0, 0, 16, '#ffdf605a');
      path(pane, 'M-8 -11H8V11H-8Z', cream, ink);
      line(pane, 'M-8 0H8M0 -11V11M-10 12H10');
    }
    for (const x of [0, 600]) {
      const hedge = add(g, 'g', { transform: `translate(${x} 280) scale(${x ? -1 : 1} 1)` });
      path(hedge, 'M0 -92Q48 -92 52 -55Q96 -76 98 -29Q155 -56 179 0H0Z', '#193f50');
      for (const [a, b] of [[22, -34], [70, -13], [124, -4]]) {
        const leaf = place(hedge, a, b);
        path(leaf, 'M0 0Q-16 -11 -11 -33Q6 -25 0 0M4 0Q8 -24 32 -22Q28 -4 4 0', '#539d80');
        dot(leaf, 2, -7, 5, coral);
        dot(leaf, 10, -2, 4, '#fdaf74');
      }
    }
    for (const [x, y, s] of [[149, 225, 6], [184, 238, 4], [395, 240, 5], [431, 221, 7]]) spark(g, x, y, s);
  }

  function garland(g, litNights) {
    for (const row of [0, 1]) {
      const arc = place(g, row * 300, 0);
      line(arc, 'M0 1Q150 51 300 1', ink, 5);
      line(arc, 'M0 1Q150 51 300 1', '#cfa773', 2);
      for (let i = 0; i < 6; i++) {
        const t = (i + .5) / 6;
        const lamp = place(arc, t * 300, 1 + 100 * t * (1 - t));
        const night = row * 6 + i + 1;
        const on = litNights.has(night);
        lamp.dataset.night = night;
        lamp.dataset.lit = String(on);
        if (on) dot(lamp, 0, 34, 32, '#ffdd7244');
        line(lamp, 'M0 0V8M-5 13A5 5 0 1 1 5 13', cream, 2.5);
        path(lamp, 'M-16 23H16L12 49H-12Z', on ? gold : '#34345e', on ? '#fff397' : '#bebbd6', 3);
        if (on) spark(lamp, 0, 36, 13);
        else line(lamp, 'M-9 30L-7 39', '#716f97', 3);
        path(lamp, 'M-19 23L0 9L19 23ZM-11 49H11L15 55H-15Z', on ? coral : '#8e86ac', ink);
      }
    }
  }

  function craftTable(g, count) {
    path(g, 'M0 0H30V183H570V0H600V206H0Z', plum, ink);
    path(g, 'M0 198H600V280H0Z', '#e19b68', ink);
    line(g, 'M0 242H600M64 272H157M416 224H551', '#aa6054', 3);
    path(g, 'M202 187L417 188L561 280H269Z', '#fff59065');
    path(g, 'M250 198L320 198L424 280H342Z', '#f58d6566');
    path(g, 'M135 277L190 211L375 223L356 280Z', cream, ink);
    const cup = place(g, 105, 247);
    for (const [a, color] of [[-20, gold], [0, mint], [22, coral]]) {
      const pen = place(cup, 0, 0, 1, a);
      path(pen, 'M-8 -33V-128L0 -147L8 -128V-33Z', color, ink);
      path(pen, 'M-8 -128L0 -147L8 -128Z', cream, ink);
      path(pen, 'M-4 -139L0 -147L4 -139Z', ink);
      line(pen, 'M-4 -121V-75', '#ffffff66', 3);
    }
    path(cup, 'M-44 -68H44L35 0H-35Z', pine, ink);
    line(cup, 'M-41 -59H41M-34 -10H34', mint, 4);
    spark(cup, 0, -34, 18);
    for (const [x, y, a, color] of [[212, 244, 15, gold], [296, 251, -19, coral], [482, 238, 25, mint]]) {
      path(place(g, x, y, 1, a), 'M0 -24L7 -8L25 -6L12 6L15 22L0 14L-16 22L-13 5L-25 -6L-7 -9Z', color, ink);
    }
    const sun = place(g, 317, 106);
    line(sun, 'M0 -106V-76', ink, 3);
    dot(sun, 0, 0, 96, '#fff6b886');
    dot(sun, 0, 0, 84, gold, ink);
    dot(sun, 0, 0, 77, '#6ac7cf', ink);
    for (let i = 0; i < 12; i++) {
      const ray = place(sun, 0, 0, 1, 30 * i);
      path(ray, 'M-11 -37L0 -76L11 -37Z', i % 2 ? coral : cream, ink);
    }
    dot(sun, 0, 0, 40, gold, ink);
    for (const x of [-16, 16]) {
      dot(sun, x, -3, 4, ink);
      dot(sun, x * 1.35, 7, 5, coral);
    }
    line(sun, 'M-9 10Q0 21 9 10', ink, 3);
    const stars = [[77, 50], [151, 66], [208, 33], [423, 47], [476, 85], [529, 42], [465, 145]];
    for (const [i, [x, y]] of stars.entries()) {
      if (i < count) {
        dot(g, x, y, 28, '#fff2a152');
        path(place(g, x, y, 1, i % 2 ? 12 : -12),
          'M0 -22L6 -7L22 -5L10 6L13 21L0 13L-13 21L-10 6L-22 -5L-6 -7Z', gold, ink);
        spark(g, x, y, 10);
      } else spark(g, x, y, 8);
    }
  }

  function picture(key, run) {
    const magic = key === 'magic';
    const lit = run?.count || 0;
    const label = magic ? lit + ' of 7 gold stars shine beside the smiling suncatcher.' :
      lit + ' of 12 lanterns lit above the cottage. ' + (lit === 12 ? 'The sun rises over the hills.' : 'The moon shines on the path.');
    const svg = add(null, 'svg', {
      viewBox: '0 0 600 280', role: 'img', 'aria-label': label,
      'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', overflow: 'hidden'
    });
    landscape(svg, !magic && lit === 12, magic);
    if (magic) craftTable(svg, lit);
    else {
      cottage(svg);
      const ids = new Set(run?.entries.map(entry => entry.nightId));
      garland(svg, new Set(window.holidayPlay.nights.filter(item => ids.has(item.id)).map(item => item.number)));
    }
    return svg;
  }

  window.yuleArt = Object.freeze({ picture });
})();
