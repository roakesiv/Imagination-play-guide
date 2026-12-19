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

  function mittens(g) {
    const h = paper(g, -3, '#eafafa');
    for (const side of [-1, 1]) {
      const m = add(h, 'g', { transform: `scale(${side} 1) translate(49 0) rotate(10)` });
      path(m, 'M-21 39L-42 10Q-53 -16 -30 -10L-24 -4V-27C-23 -64 27 -62 27 -26L22 38Z', red);
      line(m, 'M-19 -18Q2 -11 22 -18M-16 19Q2 25 20 19', gold, 6);
      for (const x of [-14, 1, 16]) dot(m, x, 3, 5, milk);
      path(m, 'M-25 33Q0 38 25 33L26 50Q0 57 -25 51Z', mint);
      line(m, 'M-13 40V48M0 41V49M13 40V48', green);
    }
    heart(h, 0, -35, .55, plum);
  }

  function mouseFace(g, x, y, scale) {
    const m = group(g, x, y, 0, scale);
    for (const side of [-20, 20]) {
      dot(m, side, -17, 15, lilac, ink);
      dot(m, side, -17, 8, '#ffbdab');
    }
    oval(m, 0, 0, 26, 22, lilac, ink);
    for (const x of [-10, 10]) dot(m, x, -3, 3.5, ink);
    oval(m, 0, 7, 5, 4, ink);
    line(m, 'M-16 5L-33 3M-16 10L-32 15M16 5L33 3M16 10L32 15');
  }

  function scarf(g) {
    const h = paper(g, 3, milk);
    mouseFace(h, -47, -20, 1.05);
    const s = group(h, 0, 14, -9);
    for (const y of [-16, -6, 4, 14]) line(s, `M-91 ${y}l13 2M78 ${y}l13 3`, plum, 6);
    const stripes = [red, gold, green, gold];
    for (let i = 0; i < 9; i++) {
      const band = group(s, -68 + i * 17, 0);
      path(band, 'M-9 -20H8L10 19H-7Z', stripes[i % stripes.length]);
    }
    sparkle(h, 56, -42, 1.05, gold);
    sparkle(h, 24, -26, .7, green);
  }

  function lights(g) {
    const h = paper(g, -3, '#344a70');
    line(h, 'M-83 43C-84 -59 12 -73 12 0S-71 24 -32 -2S35 0 68 -34', mint, 5);
    for (const [x, y] of [[-83, 43], [-79, 7], [-61, -24], [-30, -41], [1, -31],
      [12, 0], [2, 30], [-28, 31], [-42, 8], [-15, -11], [34, -17]]) dot(h, x, y, 8, gold, milk);
    const bug = group(h, 69, -36, 34);
    for (const x of [-13, 13]) oval(bug, x, -9, 9, 13, '#bef2ff', ink);
    dot(bug, 0, 6, 13, gold, ink);
    dot(bug, 0, -8, 9, ink);
    sparkle(bug, 0, 8, .55);
    sparkle(h, 60, 22, 1.1);
    sparkle(h, 28, 40, .75, gold);
  }

  function quilt(g) {
    const h = paper(g, 2, '#fff2d5');
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 4; col++) {
        const q = group(h, -57 + col * 38, -38 + row * 38);
        const pattern = (row + col) % 3;
        path(q, 'M-19 -19H19V19H-19Z', [red, mint, blue][pattern]);
        if (pattern === 0) {
          for (const x of [-8, 8]) for (const y of [-8, 8]) dot(q, x, y, 4, milk);
        } else if (pattern === 1) {
          line(q, 'M-13 -10H13M-13 0H13M-13 10H13', pine, 5);
        } else star(q, 0, 0, .59);
      }
    }
  }

  function tracks(g) {
    const h = paper(g, -4, '#effaff');
    for (const [x, y, angle] of [[-77, 45, 40], [-57, 13, 27], [-20, 6, 71], [12, -22, 47], [52, -35, 78]]) {
      const paw = group(h, x, y, angle);
      oval(paw, 0, 4, 11, 8, plum);
      for (const dx of [-11, 0, 11]) dot(paw, dx, dx ? -8 : -13, 4.3, plum);
    }
    for (const [x, y] of [[76, 40], [45, 38], [27, 14], [-16, -25], [-48, -44]]) {
      line(group(h, x, y, -51), 'M0 9V-12M-10 -6L0 1L10 -6', pine, 5);
    }
    for (const [x, y] of [[-83, -24], [-16, 44], [7, -50], [81, -8]]) sparkle(h, x, y, .84, blue);
  }

  function hills(g) {
    const h = paper(g, 3, '#e0f6fc');
    dot(h, 56, -43, 17, gold, ink);
    const wave = 'M-84 7Q-44 -22 1 0T84 0';
    [red, gold, green, blue, lilac].forEach((color, i) => {
      const band = group(h, 0, -29 + i * 18);
      line(band, wave, color, 18);
      if (i === 0 || i === 3) line(band, wave, milk, 4).setAttribute('stroke-dasharray', '8 11');
      if (i === 2) {
        for (const [x, y] of [[-72, 0], [-49, -7], [-26, -8], [-3, -2], [20, 7], [43, 11], [66, 8]])
          dot(band, x, y, 5, 'none', milk);
      }
    });
  }

  function scribble(g) {
    const h = paper(g, -4, '#fff7df');
    line(h, 'M-39 25L-45 51H-57M-5 28V55H-17M28 22L36 46H48M43 6C89 6 87 -55 67 -39Q54 -26 85 -19', pine, 6);
    const curl = 'M-49 27C-97 5 -19 -49 -44 -47S-69 36 -32 31S9 -54 -18 -45S-47 37 -6 33S48 -55 14 -48S-10 39 30 26S70 -37 47 -35S18 11 50 9';
    line(h, curl, green, 13);
    line(h, curl, mint, 6);
    for (const x of [-28, 3]) {
      dot(h, x, -15, 15, milk, ink);
      dot(h, x + 3, -13, 6, ink);
    }
    path(h, 'M-25 7Q-10 14 4 5Q-5 35 -25 7Z', red);
    heart(h, -75, -26, .45, red);
  }

  function menu(g) {
    const h = paper(g, 3, milk);
    mouseFace(h, 0, -29, .9);
    heart(h, -58, -34, .44, red);
    heart(h, 58, -34, .44, red);
    for (const x of [-61, 0, 61]) dot(h, x, 23, 28, '#daeff6', pine);
    const cheese = group(h, -61, 24, -9);
    path(cheese, 'M-19 -6L7 -19L19 -6V12H-19Z', gold);
    line(cheese, 'M-18 -6H18');
    for (const x of [-10, 8]) dot(cheese, x, 3, 4, '#d87c30');
    path(h, 'M0 43C-43 0 42 -2 0 43Z', red);
    path(h, 'M0 3L12 9L6 13L0 10L-9 15L-14 8Z', green);
    for (const x of [-7, 0, 7]) dot(h, x, x ? 21 : 29, 2.5, milk);
    dot(h, 61, 23, 19, '#eda755', ink);
    for (const [x, y] of [[57, 13], [71, 19], [51, 25], [63, 32]]) dot(h, x, y, 3.6, ink);
  }

  function windows(g) {
    const h = paper(g, -3, '#36486b');
    path(h, 'M64 -59Q46 -22 86 -29C56 5 23 -51 64 -59Z', gold, 'none');
    sparkle(h, 83, -51, .6);
    sparkle(h, 74, 17, .91);
    path(h, 'M-81 -30L-12 -64L56 -30Z', red);
    path(h, 'M-74 -29H49V57H-74Z', '#f5af80');
    for (let col = 0; col < 3; col++) {
      for (let row = 0; row < 2; row++) {
        const p = group(h, -51 + col * 39, -6 + row * 40);
        if ((col + row) % 2) {
          path(p, 'M-16 -16H16V16H-16Z', pine);
          line(p, 'M0 -16V16M-16 0H16', blue);
        } else {
          path(p, 'M-16 -16H16V16H-16Z', gold);
          path(p, 'M-12 15V-6L-5 -1H5L12 -7V15Z', col === 1 ? mint : milk);
          for (const eye of [-5, 5]) dot(p, eye, 7, 2.5, ink);
        }
      }
    }
  }

  function train(g) {
    const h = paper(g, 3, '#fff5dc');
    line(h, 'M-90 43H88M-72 15H73', ink, 5);
    heart(h, -58, -18, .78, red);
    star(h, 0, -20, .94);
    for (let i = 0; i < 5; i++) oval(group(h, 58, -20, 72 * i), 0, -13, 8, 10, lilac, ink);
    dot(h, 58, -20, 8, gold, ink);
    for (const [x, color] of [[-58, mint], [0, blue], [58, red]]) {
      const car = group(h, x, 10);
      path(car, 'M-25 -15H25L22 15H-22Z', color);
      line(car, 'M-16 -7H16', milk, 4);
      for (const dx of [-14, 14]) dot(car, dx, 22, 10, gold, ink);
    }
    sparkle(h, -29, -45, .68, green);
    sparkle(h, 28, -34, .63, plum);
  }

  function crowns(g) {
    const h = paper(g, -3, '#e9f6ff');
    oval(h, 0, 22, 59, 36, mint, ink);
    for (const x of [-32, 32]) {
      dot(h, x, -3, 21, mint, ink);
      dot(h, x, -3, 13, milk, ink);
      dot(h, x, -2, 6, ink);
      oval(h, x, 25, 9, 5, '#ff9f92');
    }
    line(h, 'M-18 26Q0 47 18 26', ink, 4);
    path(h, 'M-33 -25L-41 -55L-17 -39L1 -63L18 -38L41 -54L32 -25Q0 -19 -33 -25Z', gold);
    for (const x of [-22, 0, 22]) dot(h, x, x ? -33 : -44, 5, x ? plum : red);
    heart(h, -75, -9, .47, red);
    heart(h, 72, -25, .61, red);
  }

  function comic(g) {
    const h = paper(g, 2, milk);
    for (const [x, r] of [[-62, 10], [0, 17], [62, 21]]) {
      const p = group(h, x, 0);
      path(p, 'M-28 -50H28V50H-28Z', '#bfe6f6');
      path(p, 'M-28 19L28 38V50H-28Z', milk);
      dot(p, 0, 28 - r, r, milk, ink);
      if (x < 62) {
        line(p, 'M-20 -14L-8 -10M-23 -5L-14 -2', blue, 4);
        sparkle(p, 12, -30, .68);
      } else {
        dot(p, 0, -24, 14, milk, ink);
        for (const dx of [-5, 5]) dot(p, dx, -28, 2.5, ink);
        line(p, 'M-5 -21Q0 -16 5 -21');
        path(p, 'M-14 -13H14V-5H10L17 5L9 9L2 -5H-14Z', red);
        dot(p, -2, 5, 3, ink);
        dot(p, -2, 15, 3, ink);
      }
    }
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

  function appleBake(g) {
    oval(g, 150, 144, 104, 18, '#60385130');
    path(g, 'M38 95L56 130Q65 150 87 150H213Q235 150 244 130L262 95Z', red);
    path(g, 'M71 48H229Q238 48 243 60L252 74H271Q286 88 272 92H261Q265 114 241 114H59Q35 114 39 92H28Q14 88 29 74H48L57 60Q62 48 71 48Z', '#ffa27f');
    path(g, 'M76 57H224L248 104H52Z', '#ba6639');
    for (const [x, y, a] of [[85, 65, -22], [126, 65, 8], [168, 65, -8], [210, 66, 16],
      [78, 89, 10], [119, 90, -8], [158, 89, 25], [192, 87, -13], [224, 92, 17]]) {
      const slice = group(g, x, y, a);
      path(slice, 'M-21 -10Q-4 -2 18 -13Q28 6 7 12Q-15 18 -21 -10Z', gold, '#9d502d', 2.3);
      line(slice, 'M-10 -3Q1 0 12 -5', '#ffea9e', 4);
      line(slice, 'M-6 5L-3 4M6 3L9 1', '#b8612d', 2);
    }
    for (const x of [109, 150, 191]) {
      line(group(g, x, 24), 'M0 15C-15 4 14 -5 0 -16', milk, 5);
      heart(g, x, 131, .38, milk);
    }
  }

  function miniPizza(g) {
    plate(g);
    for (const [x, y, angle] of [[95, 72, -8], [203, 93, 14]]) {
      const pizza = group(g, x, y, angle);
      oval(pizza, 0, 9, 56, 43, '#c97741', ink);
      oval(pizza, 0, 0, 56, 43, '#ffcc80', ink);
      oval(pizza, 0, -1, 49, 36, '#db4a40');
      path(pizza, 'M-41 -5Q-49 -16 -24 -20Q-16 -36 3 -28Q17 -35 25 -23Q48 -21 40 -5Q53 10 29 18Q31 35 8 27Q-9 37 -19 24Q-42 27 -39 11Q-50 4 -41 -5Z', '#ffe499', 'none');
      for (const [a, b, turn] of [[-24, -7, -32], [9, -16, 31], [-7, 14, 22], [28, 5, -60]]) {
        path(group(pizza, a, b, turn), 'M-10 -5Q-2 0 8 -5L10 2Q0 8 -10 2Z', green, pine, 1.5);
      }
      line(pizza, 'M-34 5L-26 8M-10 -17L-3 -20M9 15L16 18', milk, 4);
    }
  }

  function cup(g, x, color, layers) {
    const c = group(g, x, 38);
    oval(c, 0, 119, 65, 10, '#66395732');
    path(c, 'M-59 0H59L48 110Q46 127 0 123Q-45 126 -48 110Z', '#ddf6fc');
    path(c, 'M-53 2H53L42 106Q0 123 -42 106Z', color, 'none');
    if (layers) {
      path(c, 'M-50 24Q-4 39 50 24L48 46Q13 60 -48 46ZM-46 68Q10 83 46 68L44 90Q-2 106 -44 90Z', '#f6869a', 'none');
    }
    oval(c, 0, 0, 59, 16, '#ddf6fc', ink);
    oval(c, 0, 2, 51, 11, color, 'none');
    line(c, 'M-42 21L-38 61M-37 73L-36 86', '#ffffffc0', 6);
  }

  function parfait(g) {
    cup(g, 150, milk, true);
    line(g, 'M119 40Q132 31 161 35T175 45Q153 50 141 42', '#f6869a', 4);
    heart(g, 59, 64, .69, red);
    heart(g, 237, 102, .53, plum);
    sparkle(g, 80, 115, 1.2);
    sparkle(g, 243, 42, 1.45);
  }

  function smoothie(g) {
    cup(g, 179, '#f38aa3');
    for (const [x, y, r] of [[160, 37, 5], [185, 44, 3], [208, 38, 4], [181, 70, 4],
      [210, 93, 3], [173, 119, 3]]) dot(g, x, y, r, '#ffd1d2');
    path(g, 'M41 43L57 41C60 103 103 117 153 117L158 130C101 172 29 119 41 43Z', gold);
    path(g, 'M41 44L35 27L49 24L57 41Z', green);
    line(g, 'M54 71Q66 114 124 125', milk, 5);
    line(g, 'M153 117L158 130', ink, 6);
    sparkle(g, 85, 62, 1.33);
    sparkle(g, 255, 103, 1);
  }

  function bowl(g, x, color, filling) {
    const b = group(g, x, 81);
    oval(b, 0, 73, 79, 11, '#5d355331');
    path(b, 'M-94 0Q-79 76 0 76Q79 76 94 0Z', color);
    line(b, 'M-68 37Q0 76 68 37', milk, 5);
    oval(b, 0, 0, 94, 39, milk, ink);
    oval(b, 0, 2, 84, 31, filling);
    return b;
  }

  function beanDip(g) {
    const b = bowl(g, 128, blue, '#dda471');
    const swirl = 'M3 1C23 -8 35 10 3 13C-51 18 -66 -15 -7 -20Q21 -23 49 -11';
    line(b, swirl, '#ae683f', 9);
    line(b, swirl, '#ffd294', 4);
    const spoon = group(b, 53, -10, -26);
    path(spoon, 'M5 -6L94 -9Q112 0 94 9L5 6Z', mint);
    oval(spoon, 0, 0, 22, 13, '#bed7e3', ink);
    line(spoon, 'M-14 -3Q-7 -11 8 -7', milk, 4);
    path(b, 'M28 -4Q45 -15 67 -4V11H27Z', '#dda471', 'none');
    line(b, 'M28 -4Q45 -15 67 -4', '#ffd294', 4);
  }

  function cucumber(g) {
    const b = bowl(g, 117, lilac, '#d1e9ad');
    line(b, 'M-69 2C-44 -28 53 -22 55 1S-50 25 -30 2Q-19 -8 10 -2', milk, 7);
    for (const [x, y, angle] of [[-63, 11, -8], [-42, -9, 42], [-11, -19, -25],
      [-35, 10, 65], [4, 17, 14], [31, -10, -31], [14, 2, 44], [56, 11, 18], [68, -6, -45]]) {
      line(group(b, x, y, angle), 'M-5 0H5', green, 4);
    }
    const c = group(g, 221, 132, 25);
    path(c, 'M-22 0V-94C-22 -130 22 -126 22 -94V0Z', green);
    line(c, 'M-11 -91Q-3 -111 5 -102M-11 -79V-25', mint, 5);
    oval(c, 0, 0, 22, 15, '#e9f5bb', ink);
    for (const angle of [0, 120, 240]) oval(group(c, 0, 0, angle), 0, -7, 3, 5, '#a9cf7d');
  }

  function oats(g) {
    const b = bowl(g, 140, plum, '#eec28b');
    for (const [x, y, angle] of [[-64, 7, 35], [-51, -10, 64], [-36, 16, -16],
      [-9, -22, 10], [2, 21, 37], [35, 14, 8], [66, 0, -23], [36, -13, 44]]) {
      oval(group(b, x, y, angle), 0, 0, 6, 3, milk);
    }
    const swirl = 'M4 1Q-5 -6 -14 0C-29 10 36 19 42 2S-58 -26 -52 4';
    line(b, swirl, '#d37b28', 11);
    line(b, swirl, gold, 7);
    path(g, 'M238 11C224 37 250 56 269 39C256 77 186 33 238 11Z', gold);
    sparkle(g, 263, 17, .79);
    sparkle(g, 176, 23, .87);
    sparkle(g, 54, 33, 1.16);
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
    ['mittens', [mittens, '#ffd5bb', 'Two red mittens with matching yellow stripes and white dots']],
    ['scarf', [scarf, '#c1e3ee', 'A mouse peeking over a long striped scarf with fringed ends']],
    ['lights', [lights, '#ffdfad', 'A firefly at the end of a curling trail of golden dots']],
    ['quilt', [quilt, '#bbdecb', 'Twelve blanket squares with repeating dots, stripes and stars']],
    ['tracks', [tracks, '#c9cbf4', 'Purple paw prints and bird tracks crossing the snow']],
    ['hills', [hills, '#ffd8bf', 'Five wavy bands with dashes and loops under a yellow sun']],
    ['scribble', [scribble, '#b8e5d9', 'A smiling scribble with big eyes, three legs and a curly tail']],
    ['menu', [menu, '#f6c9d2', 'A mouse choosing between cheese, a strawberry and a cookie']],
    ['windows', [windows, '#c1dcfa', 'Three cats peeking out of lit windows under a crescent moon']],
    ['train', [train, '#c1ebe0', 'Three little train cars carrying a heart, a star and a flower']],
    ['crowns', [crowns, '#ffcfbf', 'A smiling frog wearing a golden zigzag crown with colorful jewels']],
    ['comic', [comic, '#ffddb3', 'Three pictures of a snowball growing bigger and becoming a snowman']],
    ['muffin', [muffin, '#ffdbc0', 'Two golden banana muffins in striped paper cups']],
    ['biscuit', [biscuit, '#ded7fa', 'Star and round biscuits with colorful icing']],
    ['rolls', [rolls, '#bde6d3', 'Three golden bread rolls on a blue plate']],
    ['apple-bake', [appleBake, '#c2e7e5', 'Soft apple pieces dusted with cinnamon in a red baking dish']],
    ['mini-pizza', [miniPizza, '#ded7fa', 'Two English muffin pizzas with tomato sauce, melted cheese and green sweet pepper']],
    ['parfait', [parfait, '#b6e5de', 'A clear cup with layers of pink mashed strawberries and white yogurt']],
    ['bean-dip', [beanDip, '#fdd7c2', 'A spoon swirling creamy light brown pinto bean dip in a blue bowl']],
    ['cucumber', [cucumber, '#ffdebe', 'A cucumber beside pale green yogurt dip with little flecks of dill']],
    ['smoothie', [smoothie, '#c2e4f2', 'A yellow banana beside a pink banana and berry smoothie']],
    ['oats', [oats, '#a9b9e0', 'A crescent moon over a bowl of overnight oats with a golden applesauce swirl']],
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
