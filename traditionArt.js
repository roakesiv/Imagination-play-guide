// Little pictures to help children choose a family tradition.
(() => {
  'use strict';
  const ink = '#392e48', cream = '#fff9df', gold = '#ffc757', coral = '#f26b58';
  const plum = '#9d466b', fern = '#288371', mint = '#89ddba', blue = '#56a9de';
  const violet = '#8564bf', lilac = '#c8b1ed', pink = '#ffa599', pine = '#195567';
  const white = '#fffef9', ice = '#d5f2fc', orange = '#ed8c3d', twilight = '#55509b';

  function add(parent, tag, attrs) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (parent) parent.append(node);
    return node;
  }
  const group = (g, x, y, angle = 0, scale = 1) =>
    add(g, 'g', { transform: `translate(${x} ${y}) rotate(${angle}) scale(${scale})` });
  const shape = (g, d, fill, stroke = ink, width = 2.5) =>
    add(g, 'path', { d, fill, stroke, 'stroke-width': width });
  const line = (g, d, stroke = ink, width) => shape(g, d, 'none', stroke, width);
  const oval = (g, cx, cy, rx, ry, fill, stroke = 'none') => add(g, 'ellipse', { cx, cy, rx, ry, fill, stroke });
  const dot = (g, x, y, r, fill, stroke) => oval(g, x, y, r, r, fill, stroke);
  const shadow = (g, x, y, w) => oval(g, x, y, w, 6, '#40294529');
  const shine = (g, x, y, size, fill = cream) => shape(group(g, x, y, 0, size),
    'M0 -1Q.14 -.14 .85 0Q.14 .14 0 1Q-.14 .14 -.85 0Q-.14 -.14 0 -1Z', fill, 'none');
  const star = (g, x, y, scale, angle = -8) => shape(group(g, x, y, angle, scale),
    'M0 -13L4 -5L13 -4L6 2L8 11L0 7L-8 11L-6 2L-13 -4L-4 -5Z', gold, ink, 1.6);

  function song(g) {
    dot(g, 60, 67, 50, '#8071ba');
    dot(g, 60, 67, 40, '#e89a89');
    shape(g, 'M0 84Q26 71 61 83Q89 68 120 82V120H0Z', ice, 'none');
    shadow(g, 60, 95, 44);
    shape(g, 'M28 60L60 32L92 60V94H28Z', '#f9be78');
    shape(g, 'M74 49V30H86V55Z', plum);
    line(g, 'M73 30H87', white, 5);
    shape(g, 'M15 62Q34 51 60 23Q85 51 105 62L98 70Q80 61 60 41Q41 61 22 70Z', coral);
    shape(g, 'M16 62Q32 51 54 26Q60 18 67 27Q88 51 104 62Q92 67 78 51Q73 54 60 34Q45 54 39 52Q25 66 16 62Z', white, ink, 2);
    shape(g, 'M50 94V77C50 62 70 62 70 77V94Z', fern);
    dot(g, 65, 83, 2, gold);
    for (const x of [39, 81]) {
      const pane = group(g, x, 77);
      shape(pane, 'M-7 -9H7V9H-7Z', cream);
      line(pane, 'M0 -7V7M-5 0H5', orange, 2.5);
    }
    dot(g, 60, 56, 5.6, gold, ink);
    shape(g, 'M50 95H70Q90 101 81 120H46Q67 106 50 95Z', white, 'none');
    for (const [x, y, angle, fill] of [[19, 40, -12, gold], [103, 36, 3, mint]]) {
      const note = group(g, x, y, angle);
      shape(note, 'M0 0V-24L12 -17L0 -13Z', fill, fill, 3.4);
      oval(note, -5, 0, 7, 5, fill);
    }
    shine(g, 39, 14, 7);
    shine(g, 108, 78, 8);
    shine(g, 14, 102, 7, violet);
  }

  function tree(g) {
    oval(g, 60, 101, 46, 8, '#7fbb92');
    shape(g, 'M43 101Q53 94 54 81L27 56L34 52L56 67L53 29H64L63 54L83 34L90 41L65 65L65 73L93 58L96 65L67 84Q67 94 78 101Z', '#b5714e');
    line(g, 'M59 94L60 73', '#ffd29a', 3.5);
    for (const [x, y, a, s, fill] of [
      [34, 34, -25, 1, mint], [84, 33, 22, 1, gold], [59, 24, -7, 1.07, coral],
      [22, 58, -29, 1.04, gold], [95, 59, 22, 1.03, pink],
      [48, 53, 11, 1, pink], [73, 53, -17, .9, mint],
      [37, 76, -14, .79, coral], [82, 78, 11, .75, fern]
    ]) {
      const leaf = group(g, x, y, a, s);
      shape(leaf, 'M0 14C-27 -3 -10 -20 0 -9C10 -20 27 -3 0 14Z', fill);
      line(leaf, 'M-9 -3Q-9 -7 -6 -7', cream, 2.8);
    }
    shine(g, 16, 18, 8, fern);
    shine(g, 105, 22, 6, plum);
    shine(g, 102, 93, 7, orange);
  }

  function wish(g) {
    shadow(g, 59, 104, 49);
    shape(g, 'M27 100V19Q60 5 93 19V100Z', orange);
    shape(g, 'M34 99V25Q60 14 86 25V99Z', twilight);
    shape(g, 'M35 85L62 55L85 81V98H35Z', violet, 'none');
    shape(g, 'M38 99L58 57H66L82 99Z', lilac, 'none');
    line(g, 'M44 92H75M48 84H71M52 76H68', cream, 2);
    dot(g, 63, 47, 21, '#ffa59991');
    star(g, 63, 47, 1.4);
    line(g, 'M54 45H59L61 39', cream, 2.6);
    shape(g, 'M37 22L10 34V109L37 99Z', fern);
    shape(g, 'M31 33L16 40V65L31 59ZM31 76L16 82V98L31 92Z', mint);
    dot(g, 19, 72, 4.5, gold, ink);
    line(g, 'M99 29L108 21M100 43L112 39M99 57L107 62', plum, 3.5);
    shine(g, 77, 29, 5);
    shine(g, 45, 65, 6);
    shine(g, 103, 83, 9, fern);
  }

  function wave(g) {
    shadow(g, 80, 94, 32);
    shape(g, 'M54 91V40C54 5 108 5 108 40V91Z', gold);
    shape(g, 'M61 91V41C61 13 101 13 101 41V91Z', fern);
    line(g, 'M72 33V88M82 27V89M92 33V88', pine, 2);
    dot(g, 81, 41, 10, ice, ink);
    line(g, 'M71 41H91M81 31V51', ink, 2);
    dot(g, 94, 66, 4, gold, ink);
    shape(g, 'M49 89H112V97H49Z', coral);
    // A paw peeks in from the bottom of the frame.
    const paw = group(g, 43, 76, -16);
    shape(paw, 'M-20 54L-16 21C-33 8 -39 -17 -26 -18Q-31 -39 -15 -34C-12 -51 6 -50 8 -35Q27 -42 25 -20C42 -18 32 10 19 20L22 60Z', '#f29956');
    for (const [x, y, angle] of [[-20, -14, -20], [-7, -27, -5], [10, -23, 10], [22, -10, 25]]) {
      oval(group(paw, x, y, angle), 0, 0, 5, 7, plum);
    }
    shape(paw, 'M-16 5Q-5 -18 9 -4Q27 14 8 14Q1 10 -7 15Q-21 17 -16 5Z', plum, 'none');
    shape(paw, 'M-20 25Q0 31 21 25L25 39Q4 47 -21 39Z', violet);
    line(paw, 'M-13 33Q0 37 15 33', lilac, 3.5);
    line(g, 'M7 35Q11 22 23 18M15 35L23 28M42 12L43 23', plum, 3.4);
    shine(g, 95, 107, 8, fern);
  }

  function rain(g) {
    oval(g, 57, 104, 42, 8, '#92cbea');
    line(g, 'M25 102H41M71 105H93', white, 2.5);
    const umbrella = group(g, 60, 60, 12);
    line(umbrella, 'M0 -40V28Q0 44 -14 41Q-22 39 -22 29', ink, 9);
    line(umbrella, 'M0 -40V28Q0 44 -14 41Q-22 39 -22 29', gold, 4.3);
    shape(umbrella, 'M-49 7Q-46 -30 0 -35Q43 -32 49 7Q35 -5 23 7Q0 -5 -23 7Q-36 -5 -49 7Z', blue);
    shape(umbrella, 'M-23 7Q-17 -28 0 -35Q18 -24 23 7Q0 -5 -23 7Z', '#3772bb');
    line(umbrella, 'M-37 -7Q-32 -16 -23 -20M-32 -6L-29 -9', ice, 3.5);
    dot(umbrella, 0, -37, 4.8, gold, ink);
    for (const [x, y, s] of [[16, 22, .86], [45, 13, .63], [97, 23, 1], [109, 49, .64], [19, 77, 1], [94, 90, .8]]) {
      const drop = group(g, x, y, 15, s);
      shape(drop, 'M0 -10C-4 -4 -12 7 0 9C12 7 4 -4 0 -10Z', blue, pine, 2.1);
      line(drop, 'M-3 2L-2 4', white, 2);
    }
    shine(g, 72, 86, 8, white);
  }

  function chair(g) {
    shadow(g, 58, 102, 43);
    shape(g, 'M28 72H38L34 101H24ZM82 72H92L96 101H86Z', pine);
    shape(g, 'M28 68L24 30Q25 18 37 21Q61 8 83 21Q95 18 96 30L92 68Z', fern);
    shape(g, 'M36 64L33 33Q60 19 87 33L84 64Z', mint);
    shape(g, 'M20 70Q60 57 100 70V80Q60 86 20 80Z', plum);
    shape(g, 'M16 72Q18 61 33 60H88Q102 61 104 72Q60 79 16 72Z', coral);
    line(g, 'M28 68Q42 64 55 66', '#ffd3b3', 3.5);
    const crown = group(g, 61, 30, -7);
    shape(crown, 'M-27 -11L-12 -2L0 -20L12 -2L27 -11L21 13Q0 19 -21 13Z', gold);
    for (const [x, y] of [[-27, -11], [0, -20], [27, -11]]) dot(crown, x, y, 3.7, coral, ink);
    line(crown, 'M-20 7Q0 11 20 7', orange, 3.5);
    shape(crown, 'M0 -6L6 2L0 9L-6 2Z', violet, ink, 2);
    for (const x of [14, 106]) {
      shine(g, x, 39, 9, violet);
      dot(g, x, 54, 2.6, fern);
    }
    shine(g, 60, 95, 10, coral);
  }

  function table(g) {
    for (const x of [7, 42, 77, 112]) {
      line(g, `M${x} -7V127M-7 ${x}H127`, '#fff8e558', 13);
    }
    shadow(g, 60, 101, 35);
    oval(g, 60, 76, 34, 29, mint, ink);
    oval(g, 60, 75, 27, 22, cream, fern);
    line(g, 'M41 82Q52 93 68 89', '#f5d499', 3);
    line(g, 'M15 64V96M105 64V96', ink, 7.5);
    line(g, 'M15 64V96M105 64V96', ice, 3);
    shape(g, 'M8 49V65Q15 73 22 65V49', ice);
    line(g, 'M15 49V60');
    oval(g, 105, 56, 7, 11, ice, ink);
    dot(g, 60, 36, 26, '#fff9df99');
    star(g, 60, 36, 1.74, 5);
    line(g, 'M49 32L55 32L58 26', cream, 3);
    line(g, 'M19 25L30 29M33 10L40 18M91 13L84 21M101 31L93 33', plum, 3.3);
    shine(g, 49, 66, 6, orange);
    shine(g, 70, 71, 8, gold);
  }

  function story(g) {
    dot(g, 89, 30, 20, gold);
    dot(g, 97, 24, 17, twilight);
    shine(g, 104, 37, 7);
    shine(g, 13, 26, 7);
    shine(g, 65, 14, 6, mint);
    shadow(g, 60, 104, 41);
    shape(g, 'M5 67L53 69L60 77L70 69L115 67L109 103Q87 99 65 108H54Q29 99 11 103Z', plum);
    shape(g, 'M60 100Q38 90 15 95L9 59Q37 53 60 66Q81 53 111 59L105 95Q85 90 60 100Z', cream);
    line(g, 'M60 68V98', '#b6805b', 2.5);
    line(g, 'M23 76L40 78M23 85L49 88M75 78L98 74M73 87L96 83', '#ca965f', 2.7);
    // The last curl of a dragon disappears into the page.
    shape(g, 'M30 26L17 38L24 42L14 53L25 56L20 68L38 66Z', coral);
    shape(g, 'M64 81Q25 78 23 49C20 25 48 13 55 33Q57 41 49 45C49 35 34 35 36 47Q38 61 70 63Z', mint);
    shape(g, 'M66 72Q36 67 31 50Q34 69 64 79Z', gold, 'none');
    shape(g, 'M48 43L42 38L41 54L57 49L52 45Z', fern, ink, 2);
    dot(g, 49, 65, 2.4, fern);
    dot(g, 57, 68, 2, fern);
    shine(g, 81, 61, 9, coral);
    shine(g, 36, 12, 6, gold);
  }

  function cheer(g) {
    shadow(g, 60, 104, 34);
    for (const side of [1, -1]) {
      const half = add(g, 'g', { transform: `translate(60 0) scale(${side} 1)` });
      line(half, 'M22 36C54 17 47 61 18 60', ink, 10);
      line(half, 'M22 36C54 17 47 61 18 60', gold, 5);
      shine(half, 15, 14, 8, cream);
      dot(half, 47, 58, 3.3, violet);
      line(half, 'M40 14L36 21M40 87L47 81', plum, 4);
      line(half, 'M18 76L24 81', fern, 4);
    }
    shape(g, 'M54 64H66Q63 80 77 85V91H43V85Q57 80 54 64Z', gold);
    shape(g, 'M36 87H84L89 103H31Z', violet);
    shape(g, 'M49 92H71V99H49Z', gold, ink, 1.8);
    shape(g, 'M30 28H90Q89 69 60 72Q31 69 30 28Z', gold);
    shape(g, 'M40 59Q72 75 83 32H88Q85 68 60 70Q48 68 40 59Z', orange, 'none');
    shape(g, 'M30 22H90Q99 27 90 32H30Q21 27 30 22Z', gold);
    line(g, 'M33 26H63M38 39Q38 46 42 51', cream, 3.5);
    shape(g, 'M60 38L64 45L72 46L66 52L67 60L60 56L53 60L54 52L48 46L56 45Z', coral, ink, 2);
    line(g, 'M9 15Q20 12 15 24M104 99Q99 110 110 108', coral, 3.4);
    shine(g, 109, 21, 7, fern);
    shine(g, 14, 74, 10, white);
  }

  function season(g) {
    const sun = group(g, 97, 27, 0, .86);
    for (let angle = 0; angle < 360; angle += 45) line(group(sun, 0, 0, angle), 'M0 -17V-22', orange, 3.5);
    dot(sun, 0, 0, 12, gold, ink);
    line(sun, 'M-6 -3Q-5 -7 -1 -7', cream, 2.5);
    const twig = 'M20 109Q50 90 66 35M46 82L31 56M56 65L87 71M39 91L69 96';
    line(g, twig, ink, 8);
    line(g, twig, '#bb7450', 3.5);
    for (const [x, y, a, fill] of [[35, 64, -32, mint], [79, 69, 79, coral], [61, 95, 94, gold], [31, 99, -55, fern]]) {
      const leaf = group(g, x, y, a);
      shape(leaf, 'M0 0C-18 -4 -13 -23 0 -35C14 -22 19 -5 0 0Z', fill);
      line(leaf, 'M0 -1V-24M-6 -16L0 -10L6 -16', ink, 1.9);
    }
    const bud = group(g, 63, 29, 4);
    shape(bud, 'M0 11C-19 0 -8 -12 0 -19C11 -11 17 2 0 11Z', pink);
    line(bud, 'M-4 -4L-1 -11', cream, 3);
    shape(bud, 'M0 14Q-13 11 -14 -3Q-4 -1 0 5Q5 -1 13 -3Q14 9 0 14Z', fern);
    shine(g, 40, 17, 9, violet);
    shine(g, 103, 99, 8, coral);
  }

  const scenes = new Map([
    ['winter-song', [song, twilight, 'Music notes around a glowing cottage in the snow']],
    ['thank-you-tree', [tree, '#fff0c7', 'A little tree with heart-shaped leaves']],
    ['new-year-wish', [wish, '#ffdebd', 'An open door with a golden star beyond it']],
    ['welcome-wave', [wave, '#bfe8f4', 'A friendly paw waving by a green door']],
    ['rain-parade', [rain, '#c0ecf1', 'A blue umbrella catching raindrops above a puddle']],
    ['birthday-chair', [chair, '#ffe0b7', 'A golden crown on a special birthday chair']],
    ['table-spark', [table, '#ffbcaa', 'A glowing star above a plate, fork and spoon']],
    ['story-relay', [story, twilight, 'A dragon tail curling out of an open book under the moon']],
    ['tiny-cheer', [cheer, '#bde6d4', 'A golden trophy surrounded by colorful confetti']],
    ['season-sign', [season, '#daeff9', 'A sunlit twig with bright leaves and a new bud']]
  ]);

  function picture(id) {
    if (!scenes.has(id)) return null;
    const [draw, fill, label] = scenes.get(id);
    const svg = add(null, 'svg', {
      viewBox: '0 0 120 120', role: 'img', 'aria-label': label, focusable: 'false',
      'stroke-width': 2.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round'
    });
    add(svg, 'rect', { width: 120, height: 120, fill });
    draw(svg);
    return svg;
  }

  window.traditionArt = Object.freeze({ picture });
})();
