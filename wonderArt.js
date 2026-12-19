// Small experiments and make-believe tricks, drawn for the quick activity cards.
(() => {
  'use strict';
  const ink = '#392e48', cream = '#fff9df', gold = '#ffc757', coral = '#f26b58';
  const plum = '#9d466b', fern = '#288371', mint = '#89ddba', blue = '#56a9de';
  const violet = '#8564bf', lilac = '#c8b1ed', pink = '#ffa599', pine = '#195567';
  const white = '#fffef9', ice = '#d5f2fc', orange = '#ed8c3d';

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
  const shadow = (g, x, y, w) => oval(g, x, y, w, 5, '#4029452b');
  const shine = (g, x, y, size, fill = cream) => shape(group(g, x, y, 0, size),
    'M0 -1Q.14 -.14 .85 0Q.14 .14 0 1Q-.14 .14 -.85 0Q-.14 -.14 0 -1Z', fill, 'none');
  const star = (g, x, y, size, angle = -10) => shape(group(g, x, y, angle, size),
    'M0 -12L4 -5L12 -4L6 2L8 10L0 6L-8 10L-6 2L-12 -4L-4 -5Z', gold, ink, 1.6);

  function flutter(g) {
    shadow(g, 32, 104, 23);
    shadow(g, 87, 104, 17);
    line(g, 'M21 16Q33 23 22 30M40 10Q54 18 45 27M78 24V49M88 13V43M99 33V53', pine, 3);
    const sheet = group(g, 35, 52, 14);
    shape(sheet, 'M-28 -10Q-12 -21 21 -15L29 10Q1 9 -20 21Z', white);
    shape(sheet, 'M-19 19Q-14 11 6 7L26 8Q3 8 -19 19Z', ice, 'none');
    line(sheet, 'M-17 -6Q-6 -11 11 -9M-14 0Q-6 -4 2 -4', blue, 2.2);
    shape(g, 'M68 77L72 65L83 59L98 63L106 75L100 89L82 93L72 86Z', white);
    shape(g, 'M69 77L83 79L82 91L73 85ZM84 79L97 64L105 75L96 74Z', '#a8d9ef', 'none');
    line(g, 'M72 66L83 70L87 65M83 70L84 79L76 84M98 63L84 79L95 83L100 78M95 83L96 88', pine, 2);
    line(g, 'M24 79Q32 84 44 81M29 88Q35 90 40 89', fern, 2.4);
    shine(g, 108, 19, 8);
    shine(g, 57, 70, 6);
  }

  function breeze(g) {
    shape(g, 'M-3 84Q67 81 123 84V123H-3Z', '#edaf70');
    line(g, 'M5 90H53M69 108H112M41 113H52', '#ffd496', 3);
    shadow(g, 25, 100, 18);
    shadow(g, 91, 98, 19);
    // Pleats converge at the little brass fastener.
    const fan = group(g, 22, 89, 10);
    shape(fan, 'M-8 5L-24 -46L-12 -60L2 -54L15 -64L27 -52L42 -54L54 -39L6 6Z', coral);
    shape(fan, 'M0 0L-12 -59L2 -54ZM0 0L15 -63L27 -52ZM0 0L42 -53L53 -39Z', gold, 'none');
    line(fan, 'M-12 -59L0 0L2 -54M15 -63L0 0L27 -52M42 -53L0 0', plum, 2);
    line(fan, 'M-18 -34Q12 -47 38 -26', cream, 4);
    dot(fan, 0, 0, 7, gold, ink);
    dot(fan, 0, 0, 2.5, ink);
    line(g, 'M71 29C101 22 101 47 88 43Q81 41 85 36M81 49Q92 46 105 57M65 65Q70 63 74 65', pine, 3);
    shape(g, 'M73 89Q68 82 79 78L77 68L89 72L97 65L101 76Q117 75 109 86L105 94L84 95Z', white);
    line(g, 'M78 79L88 83L94 77M88 83L91 91M101 76L100 84L106 86', '#7ba5ca', 2);
    line(g, 'M53 79H63M44 86H61', pine, 3);
    shine(g, 56, 13, 8, gold);
    shine(g, 108, 31, 7, white);
  }

  function span(g) {
    shadow(g, 60, 101, 53);
    for (const [x, cover] of [[6, fern], [80, violet]]) {
      const book = group(g, x, 69);
      shape(book, 'M33 0H5Q-2 0 -2 8V24Q-2 31 5 31H33V24H28V7H33Z', cover);
      shape(book, 'M31 6H8Q4 6 4 11V21Q4 25 9 25H31Z', cream, ink, 2);
      line(book, 'M12 12H30M17 19H30', '#ca966e', 2);
    }
    shape(g, 'M13 68L20 53H107L112 68Z', '#a4d8ef');
    shape(g, 'M13 68L21 53H104L96 68L89 57H34L27 68Z', white);
    line(g, 'M35 55H88', blue, 1.8);
    // A toy duck rides the folded span.
    shape(g, 'M39 33Q51 39 60 31C53 13 81 9 82 26Q83 33 76 37Q83 54 60 54Q39 55 39 33Z', gold);
    shape(g, 'M80 26L92 30L81 34Q78 32 80 26Z', coral);
    dot(g, 74, 24, 2.7, ink);
    shape(g, 'M49 39Q59 33 65 39Q64 48 53 45Z', orange, ink, 1.8);
    line(g, 'M28 30L21 27M36 22L31 15M94 41L103 40', plum, 3.2);
    shine(g, 14, 45, 7, white);
    shine(g, 99, 17, 9, fern);
  }

  function slide(g) {
    line(g, 'M0 23H120M0 52H120M0 86H120', '#e9ae73', 2);
    line(g, 'M13 10H39M85 51H107M11 41H26', '#fff0ba', 3);
    shape(g, 'M-5 61Q32 58 66 61T111 61L111 109Q86 112 55 109T-5 110Z', mint);
    line(g, 'M101 62V110M95 62V110', fern, 3);
    for (let y = 64; y <= 108; y += 7) line(g, `M112 ${y}l7 2`, pine, 2);
    for (const [x, y] of [[80, 30], [56, 84]]) {
      shadow(g, x + 1, y + 17, 24);
      const sock = group(g, x, y, -11);
      shape(sock, 'M-13 -16H12Q22 -15 22 0T12 16H-13Q-24 16 -24 0T-13 -16Z', coral);
      shape(sock, 'M-13 -15Q-20 -2 -12 15H-4Q-10 0 -4 -15Z', cream, 'none');
      line(sock, 'M-11 -10L-10 -8L-8 -10M-13 -3L-11 0L-9 -3M-12 5L-10 8L-8 5', orange, 1.5);
      oval(sock, 12, 0, 11, 16, pink, ink);
      line(sock, 'M9 12C0 5 6 -14 14 -10C22 -5 16 10 11 6Q8 3 12 -2', plum, 2.5);
    }
    line(g, 'M9 29H44M27 20H48M15 81H25M21 89H27', ink, 3);
    shine(g, 79, 73, 7, white);
  }

  function hum(g) {
    shadow(g, 56, 104, 26);
    const bee = group(g, 59, 65, -12);
    for (const angle of [-39, 22]) {
      const wing = group(bee, -4, -14, angle);
      oval(wing, 0, -14, 11, 20, ice, ink);
      line(wing, 'M-4 -14Q-6 -25 0 -28', white, 3);
    }
    line(bee, 'M-13 16L-20 26M-3 19L-7 29M9 17L13 26', ink, 4);
    shape(bee, 'M-26 -5L-39 0L-25 7Z', ink);
    oval(bee, -4, 0, 28, 21, gold, ink);
    shape(bee, 'M-24 -15Q-18 -20 -12 -20Q-22 -1 -12 19L-22 16Q-30 -1 -24 -15ZM-4 -20H6V20H-4Q-11 1 -4 -20Z', ink, 'none');
    line(bee, 'M11 -16Q9 -30 2 -31M22 -16Q24 -29 31 -28');
    dot(bee, 1, -31, 3, ink);
    dot(bee, 32, -28, 3, ink);
    dot(bee, 17, 0, 19, gold, ink);
    line(bee, 'M7 -2Q10 -6 13 -2M21 -2Q24 -6 27 -2M14 6Q18 10 22 6', ink, 2.4);
    oval(bee, 7, 5, 4, 2.6, coral);
    oval(bee, 28, 5, 4, 2.6, coral);
    line(g, 'M99 48Q106 55 100 64M106 41Q119 55 107 71', pine, 3.2);
    for (const [x, y, angle] of [[22, 34, -14], [95, 99, 11]]) {
      const note = group(g, x, y, angle);
      shape(note, 'M0 0V-19L9 -14L0 -11Z', plum, plum);
      oval(note, -4, 0, 6, 4.5, plum);
    }
    shine(g, 14, 90, 9, fern);
    shine(g, 83, 15, 8, coral);
  }

  function thumb(g) {
    dot(g, 24, 22, 12, gold);
    shape(g, 'M0 60Q63 13 120 54V120H0Z', fern, 'none');
    shape(g, 'M0 52Q51 81 120 50V120H0Z', mint, 'none');
    shape(g, 'M66 33L83 20L101 33V54H66Z', cream);
    shape(g, 'M90 25V14H97V31Z', plum);
    shape(g, 'M60 34L83 13L107 34L102 38L83 23L65 38Z', coral);
    shape(g, 'M77 54V44Q82 37 87 44V54Z', plum);
    dot(g, 94, 41, 3.7, gold, ink);
    shape(g, 'M78 55Q82 61 105 64T128 80V98Q123 78 97 73Q66 65 78 55Z', cream, 'none');
    // The nail and curled fingers distinguish the close thumb from the distant house.
    shape(g, 'M31 112L32 100C9 90 10 65 22 58Q29 53 41 55L42 29C43 12 64 12 65 30L67 60Q81 75 65 98L66 112Z', pink);
    shape(g, 'M46 32Q46 19 54 21Q62 21 61 33Q54 39 46 32Z', '#ffdcbd', plum, 1.8);
    line(g, 'M48 44Q55 48 61 44M61 69Q50 72 48 85', plum, 2);
    for (let i = 0; i < 4; i++) {
      const finger = group(g, 30 + (i - 1) ** 2 * 2, 59 + i * 11, -7, 1 - i * .07);
      shape(finger, 'M-9 -6H7Q17 -6 14 2Q13 7 7 7H-9Q-16 7 -16 0T-9 -6Z', pink, ink, 2.1);
    }
    shape(g, 'M22 103L70 101L73 123H20Z', violet);
    line(g, 'M27 110L64 108', lilac, 3);
    dot(g, 61, 115, 3, gold);
    shine(g, 98, 97, 10);
  }

  function scoop(g) {
    shadow(g, 49, 108, 31);
    const spoon = group(g, 66, 45, 21);
    shape(spoon, 'M-5 23H5Q4 37 9 58C13 78 -13 78 -9 58Q-4 37 -5 23Z', '#a9c4dd');
    line(spoon, 'M1 35L4 60', white, 3);
    shape(spoon, 'M0 31C-37 31 -32 -36 0 -36C32 -36 37 31 0 31Z', white);
    shape(spoon, 'M0 26C-30 26 -27 -31 0 -31C27 -31 30 26 0 26Z', '#a9c4dd', pine, 1.8);
    const face = group(spoon, 0, -2, 180);
    oval(face, 0, 0, 15, 18, '#ffd19b', ink);
    shape(face, 'M-16 1C-23 -23 13 -28 16 -4L15 1L10 -7Q6 -11 -4 -4L-3 -9Q-11 -9 -16 1Z', plum);
    dot(face, -6, 1, 2.2, ink);
    dot(face, 6, 1, 2.2, ink);
    line(face, 'M-5 7Q0 14 5 7');
    line(spoon, 'M-17 -11Q-14 -23 -7 -24M14 12L18 4', white, 3);
    shine(g, 27, 34, 14, gold);
    shine(g, 99, 81, 13, white);
    shine(g, 23, 74, 7, mint);
    dot(g, 36, 15, 3, white);
  }

  function tower(g) {
    shadow(g, 49, 77, 44);
    shape(g, 'M10 74L32 19L76 12L58 67Z', plum);
    shape(g, 'M32 19L76 12L104 64L57 74Z', coral);
    shape(g, 'M32 19L57 74L50 75L32 37L17 74H10Z', cream);
    line(g, 'M39 23L73 18L95 59', pink, 3);
    star(g, 68, 43, 1.13, -9);
    line(g, 'M14 31L8 26M20 23L15 14M89 19L97 12', fern, 3.4);
    const flat = group(g, 74, 93, -9);
    shape(flat, 'M-39 -12H24L39 12H-24Z', '#bf554f');
    shape(flat, 'M-40 -16H23L38 8H-25Z', coral);
    const badge = add(flat, 'g', { transform: 'translate(0 -4) scale(1 .55)' });
    star(badge, 0, 0, 1, 0);
    shine(g, 18, 97, 9, blue);
  }

  function pocket(g) {
    shadow(g, 60, 106, 29);
    shape(g, 'M18 51Q60 32 102 51L92 72H30Z', ink);
    line(g, 'M35 20L43 35M49 9L53 19M77 14L75 22', plum, 3);
    const falling = group(g, 62, 45, 9);
    star(falling, 0, 0, 2.48, 0);
    line(falling, 'M-9 -12L-3 -13L0 -21', cream, 3);
    dot(falling, -8, -2, 2.8, ink);
    dot(falling, 8, -2, 2.8, ink);
    line(falling, 'M-4 4Q0 9 4 4', ink, 2.4);
    shape(g, 'M19 52Q60 63 101 52L94 89L60 109L26 89Z', violet);
    line(g, 'M30 69L33 84L60 100L87 84L90 69', cream, 2).setAttribute('stroke-dasharray', '4 4');
    shape(g, 'M16 49Q60 62 104 49L102 63Q60 76 18 63Z', lilac);
    dot(g, 60, 77, 9, gold, ink);
    line(g, 'M57 74L63 80M63 74L57 80', plum, 2.4);
    shine(g, 98, 27, 13, white);
    shine(g, 16, 35, 9, plum);
    shine(g, 103, 98, 8, cream);
  }

  function rewind(g) {
    shadow(g, 60, 105, 34);
    shape(g, 'M38 27H82Q84 46 65 60V64Q84 78 82 97H38Q36 78 55 64V60Q36 46 38 27Z', ice);
    shape(g, 'M43 39Q60 42 77 39L60 61Z', gold, 'none');
    line(g, 'M60 53V88', orange, 3);
    shape(g, 'M41 95Q60 65 79 95Z', gold, 'none');
    line(g, 'M42 33Q42 41 49 48M43 84L48 76', white, 3);
    for (const y of [23, 95]) {
      const cap = group(g, 60, y);
      shape(cap, 'M-24 -5H24Q35 0 24 6H-24Q-35 0 -24 -5Z', coral);
      line(cap, 'M-21 -1H12', pink, 2.8);
    }
    // The arrow turns back around the glass.
    line(g, 'M92 84C117 46 86 6 48 9Q21 11 13 37M8 23L13 37L27 30', ink, 8);
    line(g, 'M92 84C117 46 86 6 48 9Q21 11 13 37M8 23L13 37L27 30', mint, 4);
    star(g, 18, 70, .87);
    star(g, 101, 20, .8);
    shine(g, 107, 96, 9);
    shine(g, 25, 90, 6);
  }

  const scenes = new Map([
    ['flutter', [flutter, '#b9e5f2', 'A flat sheet and a crumpled paper ball falling side by side']],
    ['breeze', [breeze, '#c2edda', 'A folded paper fan blowing a tissue puff across a table']],
    ['span', [span, '#ffe1b7', 'A toy duck on a folded paper bridge between two books']],
    ['slide', [slide, '#ffce91', 'A rolled sock sliding on a bare table and on a striped towel']],
    ['hum', [hum, '#fff0bf', 'A humming bumblebee with sound waves and music notes']],
    ['thumb', [thumb, '#bde6f4', 'A pink thumb held up in front of a distant cottage']],
    ['scoop', [scoop, pine, 'An upside-down smiling face reflected in a silver spoon']],
    ['tower', [tower, '#d8efe3', 'A card folded into a standing tent beside a flat card']],
    ['pocket', [pocket, '#ffceb5', 'A smiling gold star disappearing into a purple pocket']],
    ['rewind', [rewind, '#8873be', 'An hourglass with a backward arrow and little stars']]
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

  window.wonderArt = Object.freeze({ picture });
})();
