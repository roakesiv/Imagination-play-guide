// Paper examples, kitchen plates and kit booklets share the Grove's palette.
(() => {
  'use strict';
  const ink = '#422f49', milk = '#fffcef', gold = '#ffca50', red = '#ef6457', plum = '#934868';
  const pine = '#215665', green = '#389376', mint = '#87dcb4', blue = '#609ed4', lilac = '#ac95dc';

  function add(parent, tag, attrs) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (parent) parent.append(node);
    return node;
  }
  const group = (g, x, y, angle = 0, scale = 1) =>
    add(g, 'g', { transform: `translate(${x} ${y}) rotate(${angle}) scale(${scale})` });
  const path = (g, d, fill, stroke = ink, width = 3) => add(g, 'path', { d, fill, stroke, 'stroke-width': width });
  const line = (g, d, color = ink, width = 3) => path(g, d, 'none', color, width);
  const oval = (g, cx, cy, rx, ry, fill, stroke = 'none') => add(g, 'ellipse', { cx, cy, rx, ry, fill, stroke });
  const dot = (g, x, y, r, fill, stroke) => oval(g, x, y, r, r, fill, stroke);
  const star = (g, x, y, s, color = gold) => path(group(g, x, y, -7, s),
    'M0 -22L7 -7L23 -5L11 7L14 23L0 15L-16 22L-12 6L-24 -5L-7 -8Z', color);
  const heart = (g, x, y, s, color) => path(group(g, x, y, 5, s),
    'M0 22C-50 -12 -15 -35 0 -15C19 -36 48 -8 0 22Z', color);
  const sparkle = (g, x, y, s, color = milk) =>
    path(group(g, x, y, 0, s), 'M0 -15Q2 -2 12 0Q2 2 0 15Q-2 2 -12 0Q-2 -2 0 -15Z', color, 'none');

  function marker(g, x, y, angle, color) {
    const m = group(g, x, y, angle);
    path(m, 'M-4 2V-7L4 -10V2Z', color);
    path(m, 'M-9 12L-6 1H6L9 12V94H-9Z', milk);
    path(m, 'M-9 13H9V34H-9ZM-9 78H9V104Q9 108 5 108H-5Q-9 108 -9 104Z', color);
    line(m, 'M-4 18V29M-4 85V101', '#ffffff99');
  }

  function paper(g, angle, color) {
    const page = group(g, 141, 90, angle);
    path(page, 'M-97 -70H107V79H-97Z', '#402d4930', 'none');
    path(page, 'M-103 -75H103V74H-103Z', color, '#59435c', 2);
    for (const x of [-88, 88]) {
      const tape = group(page, x, x < 0 ? -63 : 63, -32);
      path(tape, 'M-28 -8H28L24 -3L28 1L24 8H-28L-24 2L-28 -2L-24 -6Z', '#ffcc71da', 'none');
    }
    marker(g, 264, 50, -10, angle > 0 ? green : red);
    return page;
  }

  function stocking(g) {
    const h = paper(g, -4, milk);
    line(h, 'M25 -42Q21 -74 39 -61Q49 -52 30 -41', ink, 10);
    line(h, 'M25 -42Q21 -74 39 -61Q49 -52 30 -41', green, 5);
    path(h, 'M-18 -39L40 -37L40 18Q46 42 18 50L-37 65Q-68 69 -69 38Q-70 17 -50 13L-17 7Z', red);
    path(h, 'M-49 13Q-27 26 -36 64Q-68 69 -69 38Q-70 17 -49 13ZM40 13Q14 18 17 50Q47 43 40 13Z', mint);
    path(h, 'M-25 -52L45 -49L44 -26Q28 -21 11 -26Q-11 -21 -26 -28Z', '#fff0cb');
    line(h, 'M-17 -14L-4 -6L9 -16L22 -6L39 -13', milk, 5);
    star(h, -4, 24, .72);
    sparkle(h, -59, -27, 1, gold);
    sparkle(h, 68, 23, 1.25, green);
  }

  function tree(g) {
    const h = paper(g, 4, '#fff5db');
    path(h, 'M-12 39L11 41V65L-13 66Z', '#b66b42');
    path(h, 'M0 -52L-39 -9L-22 -11L-57 21L-35 19L-74 52L68 50L36 18L55 18L23 -11L39 -10Z', green);
    line(h, 'M-22 -12Q-3 -1 26 -12M-37 18Q-10 35 39 19', '#ffe88c', 4);
    for (const [x, y, color] of [[0, -22, red], [-20, 8, gold], [16, 6, lilac],
      [-41, 37, red], [0, 39, milk], [40, 36, gold]]) dot(h, x, y, 7, color, ink);
    star(h, 0, -50, .83);
    for (const [x, y] of [[-68, -16], [65, -29], [80, 8]]) sparkle(h, x, y, 1, red);
  }

  function chain(g) {
    const h = group(g, 150, 90, -13);
    for (const x of [-82, 82]) oval(h, x, 20, 41, 52, '#5a325b2b');
    function band(d, color, shine) {
      line(h, d, ink, 23);
      line(h, d, color, 18);
      line(h, shine, '#ffffff9c', 4);
    }
    // The middle strip goes behind both end loops and back through their centers.
    band('M-76 0C-76 -40 76 -40 76 0', gold, 'M-52 -17Q-33 -26 2 -26');
    band('M-82 -48C-124 -48 -125 49 -82 49S-39 -48 -82 -48Z', red, 'M-106 0Q-104 -36 -83 -42');
    band('M82 -48C40 -48 39 49 82 49S125 -48 82 -48Z', green, 'M58 -1Q60 -36 81 -42');
    band('M-76 0C-76 40 76 40 76 0', gold, 'M-22 24Q0 29 27 23');
    for (const x of [-82, 82]) {
      dot(h, x, 49, 5, milk);
      dot(h, x + 14, 44, 4, milk);
      dot(h, x - 14, 44, 4, milk);
    }
    star(h, -29, -59, .58);
    sparkle(h, 40, 67, 1.3, plum);
  }

  function creature(g) {
    const h = paper(g, 3, '#e4f8fc');
    path(h, 'M16 43L18 -19L78 -13L77 43Z', '#f2ab6a');
    path(h, 'M3 -14L45 -55L92 -11L77 -7L45 -34L16 -7Z', plum);
    path(h, 'M36 44V16C36 -6 64 -7 64 16V44Z', ink);
    line(h, 'M-85 49Q-26 38 86 47', blue, 5);
    path(h, 'M-68 -1L-80 -35Q-77 -43 -48 -24Q-35 -29 -25 -23Q3 -45 1 -31L-6 -3Z', lilac);
    path(h, 'M-72 -2C-59 -37 -6 -33 -3 -2L8 34L-3 31Q-4 57 -20 45L-48 46Q-66 56 -67 34L-80 37Z', mint);
    oval(h, -36, 4, 28, 19, milk);
    for (const x of [-48, -24]) dot(h, x, 1, 4, ink);
    line(h, 'M-42 9Q-36 17 -30 9');
    path(h, 'M-66 21Q-36 30 -6 21L-5 31L-17 34L-12 53L-25 56L-30 35Q-55 36 -69 31Z', red);
    sparkle(h, -28, -46, 1.05, blue);
  }

  function card(g) {
    oval(g, 155, 155, 117, 12, '#48274732');
    path(g, 'M72 27L194 13L257 135L126 154Z', '#efba74');
    path(g, 'M74 26L191 15L227 145L116 156Z', milk);
    const front = group(g, 120, 88, -7);
    path(front, 'M-44 -66H81L44 66H-80Z', mint);
    path(front, 'M-37 -57H69L36 56H-67Z', milk, pine, 2);
    heart(front, 0, -1, 1.56, red);
    line(front, 'M-22 -10Q-28 -21 -18 -21', milk, 4);
    star(front, 41, -37, .56);
    sparkle(front, -45, 30, 1.12, green);
    marker(g, 240, 55, -22, red);
  }

  function snowflake(g) {
    const h = paper(g, -3, '#3a4c7a');
    for (let i = 0; i < 6; i++) {
      const arm = group(h, 0, 0, 7 + i * 60);
      line(arm, 'M0 0V-59M-14 -54L0 -40L14 -54M-10 -35L0 -26L11 -35', '#a3edf3', 6);
      dot(arm, 0, -61, 5, milk);
      dot(arm, -16, -23, 3, gold);
    }
    star(h, 0, 0, .82);
    for (const x of [-78, 78]) {
      sparkle(h, x, -10, 1.18);
      sparkle(h, x - 9, 28, .62, gold);
    }
  }

  function map(g) {
    const h = paper(g, -3, '#fff1c4');
    const track = 'M-79 42C-65 -1 -16 66 5 25S-85 12 -46 -33Q-28 -53 24 -31';
    line(h, track, '#f9cb91', 17);
    line(h, track, plum, 5).setAttribute('stroke-dasharray', '7 10');
    line(h, 'M-89 30L-67 53M-69 30L-89 53', red, 7);
    for (const [x, y] of [[-81, -13], [-14, 1], [45, 48], [74, 26]]) {
      line(h, `M${x} ${y}v-10`, ink, 4);
      path(group(h, x, y), 'M0 -36L-13 -8H13Z', green);
    }
    path(h, 'M26 -35H75V2H26ZM60 -55H70V-35H60Z', red);
    path(h, 'M15 -27L49 -63L85 -27Z', milk);
    star(h, 50, -40, .53);
    path(h, 'M35 1V-18H48V1ZM56 -18H68V-6H56Z', gold);
  }

  function plate(g) {
    oval(g, 151, 111, 124, 57, '#5d355331');
    oval(g, 150, 100, 126, 60, '#84d4c8', ink);
    oval(g, 150, 96, 116, 53, milk, pine);
    oval(g, 150, 98, 96, 40, '#ffdfad');
  }

  function muffin(g) {
    plate(g);
    const banana = group(g, 79, 42, -13, .87);
    path(banana, 'M-34 -29Q-28 24 43 -8L46 1Q-26 62 -46 -29Z', gold);
    path(banana, 'M-47 -28H-34L-37 -40H-49Z', green);
    line(banana, 'M-33 -11Q-18 15 22 3', milk, 4);
    line(banana, 'M43 -7L46 0', ink, 5);
    for (const [x, y, color] of [[184, 62, red], [119, 95, green]]) {
      const m = group(g, x, y);
      path(m, 'M-43 0H43L31 46H-31Z', color);
      line(m, 'M-25 10L-19 42M-9 10L-6 42M8 10L6 42M25 10L19 42', '#ffffff80', 5);
      path(m, 'M-42 8Q-60 -11 -34 -25Q-28 -44 -7 -41Q15 -51 32 -28Q58 -20 44 7Q20 18 8 10Q-5 18 -26 9Z', '#e59444');
      path(m, 'M-41 -11Q-30 -23 -27 -29Q-19 -40 -3 -37Q19 -46 31 -21Q8 -6 -7 -12Q-25 -4 -41 -11Z', '#ffce71', 'none');
      for (const [a, b] of [[-22, -18], [-9, -6], [11, -24], [25, -11], [0, -30]]) dot(m, a, b, 3, '#90503e');
    }
  }

  function biscuit(g) {
    plate(g);
    const a = group(g, 100, 74, -7);
    star(a, 0, 0, 2.15, '#be743c').setAttribute('stroke-width', 1.5);
    star(a, 0, -4, 2.09, '#ffbd62').setAttribute('stroke-width', 1.3);
    star(a, 0, -4, 1.55, '#fffae0').setAttribute('stroke', 'none');
    dot(a, 0, 0, 9, red, ink);
    const b = group(g, 192, 91, 14);
    dot(b, 0, 3, 50, '#b86a37', ink);
    dot(b, 0, -3, 49, '#ffbd62', ink);
    dot(b, 0, -3, 39, milk);
    heart(b, 0, -4, 1, red);
    for (let i = 0; i < 12; i++) dot(group(b, 0, -3, 30 * i), 0, -33, 3.3, i % 2 ? blue : green);
  }

  function rolls(g) {
    plate(g);
    for (const [x, y, a] of [[147, 54, 7], [98, 97, -13], [193, 103, -18]]) {
      const r = group(g, x, y, a);
      oval(r, 0, 0, 53, 37, '#ffcd79', ink);
      oval(r, 0, -6, 48, 29, '#db843a');
      for (const x of [-24, 0, 24]) {
        const slash = group(r, x, -8, 29);
        path(slash, 'M0 -21Q-12 0 0 17Q8 -1 0 -21Z', '#ffe7b3', '#b96632', 1.5);
      }
      line(r, 'M-26 25Q-16 31 6 30', milk, 3.5);
    }
  }

  function booklet(g, science) {
    const b = group(g, 130, 94, -6);
    path(b, 'M-103 -58H103V65H-103Z', science ? pine : plum);
    path(b, 'M-96 -63Q-28 -77 0 -54Q26 -75 96 -62V51Q33 40 0 60Q-31 40 -96 51Z', milk);
    line(b, 'M0 -54V60', '#caa996', 4);
    for (const x of [-78, 17]) {
      line(b, `M${x} 18h56M${x} 31h34`, '#d4b799', 5);
    }
    return b;
  }

  function craftKit(g) {
    const b = booklet(g, false);
    star(b, -49, -23, 1.14);
    heart(b, 47, -22, 1, red);
    marker(g, 264, 35, 14, blue);
    marker(g, 240, 59, 23, red);
    star(g, 177, 129, 1.22, mint);
    sparkle(g, 21, 35, 1, plum);
    sparkle(g, 72, 21, .8, green);
  }

  function scienceKit(g) {
    const b = booklet(g, true);
    path(b, 'M-55 -50C-58 -35 -85 -19 -68 0Q-56 13 -42 0C-26 -19 -49 -31 -55 -50Z', blue);
    line(b, 'M-65 -16Q-69 -7 -61 -5', milk, 4);
    const lens = group(g, 173, 67, -46);
    path(lens, 'M-10 42H10V113Q0 130 -10 113Z', gold);
    line(lens, 'M-8 63H8M-8 71H8');
    dot(lens, 0, 0, 55, pine, ink);
    dot(lens, 0, 0, 44, '#c6eef1', ink);
    path(lens, 'M0 27Q-40 -5 0 -35Q40 -9 0 27Z', mint);
    line(lens, 'M0 35V-20M-11 -7L0 3L11 -7M-10 6L0 15L9 7', green);
    line(lens, 'M-36 -7Q-34 -22 -20 -31', milk, 5);
  }

  const examples = new Map([
    ['stocking', [stocking, '#b0e0d1', 'A red stocking with a gold star and green heel']],
    ['tree', [tree, '#ffd3bf', 'A paper tree with colorful ornaments and a star']],
    ['chain', [chain, '#ffedcd', 'Three linked paper loops in red, yellow and green']],
    ['creature', [creature, '#c9c4ed', 'A smiling winter creature in a scarf beside a little house']],
    ['card', [card, '#ffdbbf', 'A folded holiday card with a heart and a star']],
    ['snowflake', [snowflake, '#cde5ed', 'A six-armed blue snowflake on dark paper']],
    ['map', [map, '#abdece', 'A winding trail through trees to a red workshop']],
    ['muffin', [muffin, '#ffdbc0', 'Two golden banana muffins in striped paper cups']],
    ['biscuit', [biscuit, '#ded7fa', 'Star and round biscuits with colorful icing']],
    ['rolls', [rolls, '#bde6d3', 'Three golden bread rolls on a blue plate']],
    ['craft-kit', [craftKit, '#f7c9c5', 'An open craft booklet, paper star and markers']],
    ['science-kit', [scienceKit, '#c7e5ee', 'A magnifying glass over a leaf in an experiment booklet']]
  ]);

  function picture(id) {
    if (!examples.has(id)) return null;
    const [draw, fill, label] = examples.get(id);
    const svg = add(null, 'svg', {
      viewBox: '0 0 300 180', role: 'img', 'aria-label': label,
      'stroke-width': 2.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round'
    });
    add(svg, 'rect', { width: 300, height: 180, fill });
    draw(svg);
    return svg;
  }

  window.quickArt = Object.freeze({ picture });
})();
