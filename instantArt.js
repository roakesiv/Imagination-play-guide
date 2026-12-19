// Small storybook scenes for the instant games. Each copy stands on its own.
(() => {
  'use strict';
  const ink = '#392e48', cream = '#fff9df', gold = '#ffc757', coral = '#f26b58';
  const plum = '#9d466b', fern = '#288371', mint = '#89ddba', blue = '#56a9de';
  const violet = '#8564bf', lilac = '#c8b1ed', pink = '#ffa599', pine = '#195567';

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
  const spark = (g, x, y, size, color = cream) => shape(group(g, x, y, 0, size),
    'M0 -1Q.15 -.12 .82 0Q.15 .12 0 1Q-.15 .12 -.82 0Q-.15 -.12 0 -1Z', color, 'none');
  const star = (g, x, y, scale) => shape(group(g, x, y, -10, scale),
    'M0 -11L3 -4L11 -3L6 3L7 10L0 7L-7 10L-6 3L-11 -3L-3 -4Z', gold, ink, 1.8);
  const shadow = (g, x = 60, y = 101, w = 40) => oval(g, x, y, w, 6, '#40294526');

  function knock(g) {
    shadow(g, 57, 103, 48);
    shape(g, 'M20 100V54C20 2 94 2 94 54V100Z', '#e89258');
    shape(g, 'M28 100V54C28 12 86 12 86 54V100Z', fern);
    line(g, 'M43 34V98M58 28V98M73 34V98', '#175b58', 2);
    line(g, 'M24 56Q24 29 47 22', '#ffdc96', 3);
    shape(g, 'M16 99H98L102 106H12Z', gold);
    shape(g, 'M29 51H39L43 55L39 59H29ZM29 81H39L43 85L39 89H29Z', pine);
    dot(g, 61, 55, 12, gold, ink);
    dot(g, 61, 55, 7, '#c97536');
    dot(g, 61, 70, 13, 'none', ink).setAttribute('stroke-width', 8);
    dot(g, 61, 70, 13, 'none', gold).setAttribute('stroke-width', 4);
    dot(g, 61, 55, 5, cream, ink);
    line(g, 'M86 40L96 26M93 50L110 44M94 59L106 65', plum, 4);
    spark(g, 13, 33, 9, cream);
    spark(g, 105, 85, 7, cream);
  }

  function statue(g) {
    shadow(g);
    shape(g, 'M29 89H89L93 101H25Z', violet);
    shape(g, 'M22 83H96V91H22Z', lilac);
    // A fox balancing on one paw, with a star on the other.
    shape(g, 'M63 69Q95 79 90 40C115 57 105 93 62 81Z', '#f39353');
    shape(g, 'M90 40Q104 49 103 63L97 61L92 65L86 62Q91 54 90 40Z', cream);
    shape(g, 'M39 57L27 47Q21 43 18 48Q16 52 23 57L38 68L55 72L51 83H66L64 69L81 53Q84 46 77 46L62 55Z', '#f39353');
    shape(g, 'M53 64Q43 61 40 67L29 74Q26 81 35 81L56 72Z', '#f39353');
    const face = group(g, 51, 39, -9);
    shape(face, 'M-23 5L-26 -22L-9 -12Q1 -16 10 -12L25 -22L22 5L27 9Q0 35 -28 9Z', '#f39353');
    shape(face, 'M-25 9Q-12 5 0 15Q11 5 24 9Q0 31 -25 9Z', cream, 'none');
    line(face, 'M-15 4Q-11 0 -7 4M7 4Q11 0 15 4');
    oval(face, 0, 12, 4, 3, ink);
    star(g, 15, 35, .85);
    spark(g, 94, 20, 9, coral);
    spark(g, 108, 31, 5, violet);
  }

  function sound(g) {
    shadow(g, 57, 102, 31);
    const bell = group(g, 57, 59, -17);
    dot(bell, 0, -29, 10, coral, ink);
    dot(bell, 0, -29, 4, cream);
    dot(bell, 0, 30, 10, coral, ink);
    shape(bell, 'M-34 23C-19 11 -32 -21 0 -26C32 -21 19 11 34 23Z', gold);
    shape(bell, 'M-26 18Q10 18 14 -17Q25 -8 24 8L29 20H-26Z', '#ee953b', 'none');
    shape(bell, 'M-32 20H32Q43 26 34 30H-34Q-43 26 -32 20Z', cream);
    line(bell, 'M-15 1Q-14 -11 -6 -15', cream, 5);
    line(g, 'M18 48Q11 60 20 72M10 39Q-2 62 13 80', plum, 3.5);
    line(g, 'M83 24Q93 27 97 38M85 13Q104 18 109 34', plum, 3.5);
    spark(g, 98, 76, 11, cream);
    spark(g, 21, 22, 7, cream);
  }

  function colors(g) {
    shadow(g, 60, 98, 30);
    for (const [x, y, a, fill] of [[33, 64, -46, coral], [88, 64, 44, blue], [60, 39, 3, gold]]) {
      const leaf = group(g, x, y, a);
      line(leaf, 'M0 22V57', fern, 4);
      shape(leaf, 'M0 -30C-27 -12 -23 18 0 27C23 18 27 -12 0 -30Z', fill);
      line(leaf, 'M0 -14V26M-10 -5L0 3L10 -5M-10 7L0 15L10 7', ink, 2);
      line(leaf, 'M-12 -11L-6 -20', cream, 3);
    }
    spark(g, 25, 22, 8, fern);
    spark(g, 95, 21, 11, coral);
  }

  function wizard(g) {
    shadow(g, 60, 99);
    const hat = group(g, 60, 63, -9);
    shape(hat, 'M-41 15Q-30 2 -19 -29Q-12 -48 8 -44L34 -33L12 -25L36 15Z', violet);
    shape(hat, 'M-30 2Q-25 -8 -15 -30Q-11 -41 -1 -41L-13 1Z', lilac, 'none');
    shape(hat, 'M-47 14Q-55 19 -45 26Q-8 46 43 25Q56 19 45 13L26 7L-31 8Z', violet);
    shape(hat, 'M-31 -2Q0 9 25 -3L35 15Q4 28 -40 14Z', coral);
    star(hat, 0, 10, 1);
    spark(hat, -4, -23, 9, cream);
    dot(hat, 6, -10, 3, gold);
    star(g, 99, 44, .9);
    line(g, 'M35 22Q7 29 14 53L6 47M14 53L22 43', fern, 4);
    spark(g, 88, 13, 8, fern);
  }

  function mouse(g) {
    shadow(g, 54, 91, 39);
    line(g, 'M32 75C10 89 4 62 18 61Q28 60 23 68', plum, 3);
    oval(g, 50, 67, 26, 22, '#ba8491', ink);
    oval(g, 41, 85, 10, 5, pink, ink);
    dot(g, 83, 38, 14, '#ba8491', ink);
    dot(g, 83, 38, 9, pink);
    shape(g, 'M49 57Q60 25 81 45L98 62Q88 80 62 77Q48 74 49 57Z', '#d7a4a3');
    shape(g, 'M58 70Q72 73 94 62Q87 78 63 75Z', cream, 'none');
    dot(g, 51, 41, 18, '#d7a4a3', ink);
    dot(g, 51, 41, 12, pink);
    dot(g, 76, 54, 4, ink);
    dot(g, 75, 53, 1.4, cream);
    dot(g, 97, 61, 4, plum, ink);
    line(g, 'M87 66L105 69M85 70L101 77', ink, 1.8);
    oval(g, 64, 84, 8, 5, pink, ink);
    for (const [x, y, a] of [[69, 106, 96], [87, 93, 49], [106, 87, 28]]) {
      const paw = group(g, x, y, a);
      oval(paw, 0, 2, 4, 3.5, pine);
      for (const i of [-1, 0, 1]) dot(paw, 4.5 * i, i ? -3 : -5, 1.8, pine);
    }
    spark(g, 19, 30, 9, cream);
  }

  function freeze(g) {
    shadow(g, 61, 99);
    shape(g, 'M40 81Q19 97 16 65Q3 95 43 95Z', fern);
    shape(g, 'M40 57L22 39L24 56L11 57L18 63L12 72L41 69Z', violet);
    shape(g, 'M36 44L29 26L44 33L47 13L60 27L72 13L79 36Z', gold);
    shape(g, 'M34 93L38 41C44 17 83 19 85 45C112 42 106 68 79 66L85 96H68L63 89L60 96H34Z', mint);
    oval(g, 61, 78, 13, 14, cream);
    shape(g, 'M35 78L20 84Q11 80 20 74L38 66M77 70L94 80Q104 80 101 72L79 60', mint);
    dot(g, 67, 41, 4, ink);
    dot(g, 66, 40, 1.5, cream);
    dot(g, 94, 50, 2, ink);
    line(g, 'M78 54Q83 60 91 57');
    shape(g, 'M35 52Q55 60 77 55L80 67L69 68L73 81L60 84L57 68L33 64Z', coral);
    for (const [x, y, r] of [[99, 22, 12], [20, 22, 8], [103, 95, 7]]) {
      for (const a of [0, 60, 120]) line(group(g, x, y, a), `M0 -${r}V${r}`, cream, 3.6);
    }
  }

  function mirror(g) {
    shadow(g);
    line(g, 'M60 11V101', '#fffef4', 5);
    for (const side of [1, -1]) {
      const rabbit = add(g, 'g', { transform: `translate(60 0) scale(${side} 1)` });
      const fur = side === 1 ? cream : '#c6e6f6';
      const scarf = side === 1 ? coral : violet;
      dot(rabbit, -48, 82, 7, fur, ink);
      shape(rabbit, 'M-42 95Q-43 66 -34 57L-16 60Q-11 72 -17 88Q-2 89 -8 98H-37Z', fur);
      for (const [x, angle] of [[-37, -19], [-23, 7]]) {
        const ear = group(rabbit, x, 30, angle);
        oval(ear, 0, 0, 7, 19, fur, ink);
        oval(ear, 0, 0, 3, 13, pink);
      }
      oval(rabbit, -28, 50, 20, 16, fur, ink);
      dot(rabbit, -24, 47, 3.3, ink);
      dot(rabbit, -32, 54, 3.3, pink);
      dot(rabbit, -10, 51, 2.5, plum);
      line(rabbit, 'M-19 55Q-17 59 -12 56', ink, 1.8);
      shape(rabbit, 'M-40 63Q-32 67 -16 62L-16 70Q-26 74 -41 71Z', scarf);
      shape(rabbit, 'M-28 74Q-18 74 -12 64C-3 56 0 70 -10 78Q-20 85 -27 82', fur);
    }
    spark(g, 60, 34, 11, gold);
  }

  function parcel(g) {
    shadow(g, 61, 103);
    const box = group(g, 60, 64, -8);
    shape(box, 'M-35 -20H35V31H-35Z', '#fffbf480').setAttribute('stroke-dasharray', '5 6');
    shape(box, 'M-40 -26H40V-12H-40Z', '#fffbf480').setAttribute('stroke-dasharray', '5 6');
    shape(box, 'M-7 -25H7V31H-7Z', coral);
    for (const a of [1, -1]) {
      const ribbon = add(box, 'g', { transform: `scale(${a} 1)` });
      shape(ribbon, 'M0 -26C3 -68 55 -38 19 -28Z', coral);
      line(ribbon, 'M8 -31Q16 -41 23 -36', cream, 2.5);
    }
    dot(box, 0, -27, 8, gold, ink);
    spark(box, 23, 7, 10, violet);
    spark(box, -20, 15, 7, fern);
    spark(g, 15, 23, 11, plum);
    star(g, 102, 82, .84);
  }

  function bakery(g) {
    shadow(g, 60, 104);
    oval(g, 60, 90, 51, 14, mint, ink);
    oval(g, 60, 87, 46, 10, cream);
    shape(g, 'M24 73L96 69L95 86Q65 94 27 88Z', '#d47b44');
    shape(g, 'M18 71Q15 61 36 63L89 60Q106 65 101 72L81 78L69 85L55 77H28Z', gold);
    // The striped sock sticks out from both sides of the toast.
    shape(g, 'M12 48L33 47Q80 65 87 48Q97 30 110 45Q120 65 100 69L27 71L13 74Z', coral);
    shape(g, 'M8 46L21 47L23 74L9 76ZM98 41Q115 35 112 57Q110 63 106 66Q91 60 98 41Z', lilac);
    line(g, 'M31 57V70M41 59V70', cream, 4);
    shape(g, 'M22 46Q18 66 36 59Q42 72 59 60Q73 71 81 58Q99 64 97 49Z', mint);
    shape(g, 'M26 37Q12 29 32 21Q46 14 61 20Q90 10 97 29Q99 35 92 39V52Q62 61 26 51Z', '#eba55b');
    shape(g, 'M32 35Q20 29 37 25Q49 20 61 26Q81 15 91 29Q94 32 86 35V47Q58 53 32 46Z', '#ffe5a8', 'none');
    dot(g, 49, 35, 3, ink);
    dot(g, 72, 35, 3, ink);
    line(g, 'M56 41Q61 46 65 41');
    line(g, 'M9 24L16 28M16 13L21 20M96 12L101 7', plum, 3.5);
  }

  function door(g) {
    shadow(g, 59, 103, 47);
    shape(g, 'M24 98V48C24 -1 96 -1 96 48V98Z', gold);
    shape(g, 'M31 98V48C31 8 89 8 89 48V98Z', '#445096');
    dot(g, 67, 42, 13, cream);
    dot(g, 73, 38, 11, '#445096');
    shape(g, 'M32 68L46 45L65 76L79 54L88 71V97H32Z', lilac, 'none');
    shape(g, 'M32 76Q70 54 88 77V98H32Z', fern, 'none');
    shape(g, 'M32 79Q68 94 88 76V98H32Z', mint, 'none');
    shape(g, 'M64 71Q53 77 65 79T73 99H43Q78 84 62 82T64 71Z', cream, 'none');
    shape(g, 'M38 28L14 43V104L38 96Z', plum);
    line(g, 'M32 43L21 48V90L32 87Z', pink, 2);
    dot(g, 22, 70, 4, gold, ink);
    spark(g, 48, 35, 6);
    spark(g, 103, 36, 11);
    spark(g, 106, 77, 6, gold);
    spark(g, 20, 21, 7);
  }

  function firefly(g) {
    for (const [r, color] of [[45, '#417b79'], [35, '#7da973'], [27, '#e9cd68']]) dot(g, 48, 76, r, color);
    const bug = group(g, 61, 57, 31);
    dot(bug, 0, 21, 21, gold, ink);
    dot(bug, 0, 24, 15, '#fff599');
    spark(bug, 0, 25, 10, cream);
    for (const side of [1, -1]) {
      const wing = add(bug, 'g', { transform: `scale(${side} 1)` });
      shape(wing, 'M4 4C69 -20 43 57 4 4Z', '#abebea');
      line(wing, 'M13 6L34 13', '#65aebd');
      line(wing, 'M6 -23Q8 -39 18 -39');
      dot(wing, 18, -39, 3, gold, ink);
    }
    oval(bug, 0, -10, 22, 19, ink);
    for (const x of [-9, 9]) dot(bug, x, -12, 3.5, cream);
    line(bug, 'M-5 -5Q0 0 5 -5', pink, 2.2);
    spark(g, 17, 27, 9, gold);
    spark(g, 40, 15, 6);
    spark(g, 101, 87, 10, gold);
    spark(g, 81, 104, 5);
  }

  function canoe(g) {
    dot(g, 34, 34, 18, gold);
    oval(g, 60, 87, 54, 17, '#74c7d7');
    shape(g, 'M8 47Q55 63 112 45Q102 80 85 84Q60 89 31 84Q16 78 8 47Z', coral);
    shape(g, 'M8 47Q60 62 112 45Q99 63 61 63Q19 61 8 47Z', '#b56342');
    line(g, 'M21 65Q57 78 100 65', gold, 4);
    line(g, 'M17 89L35 92M83 92L102 89M39 100H60', cream, 3);
    const paddle = group(g, 68, 54, 36);
    shape(paddle, 'M-3 -42H3V14L10 23V47Q0 54 -10 47V23L-3 14Z', '#ffb35e');
    shape(paddle, 'M-8 -40V-47H8V-40Z', gold);
    line(paddle, 'M-4 29V43', cream, 3);
    spark(g, 64, 23, 8);
    spark(g, 100, 35, 6);
  }

  function orchard(g) {
    shadow(g, 61, 102, 48);
    shape(g, 'M35 101Q46 88 46 72L25 50L32 43L52 58L79 41L84 48L62 71Q57 91 70 101Z', '#c37c4a');
    shape(g, 'M27 72C2 74 0 41 22 35C16 15 39 7 50 17C67 0 97 16 91 34C119 44 103 79 79 71Q64 85 50 70Q36 80 27 72Z', fern);
    line(g, 'M15 53Q14 43 28 40M30 31Q31 19 43 22', mint, 4);
    for (const [x, y] of [[57, 32], [31, 57], [83, 53]]) {
      const apple = group(g, x, y);
      line(apple, 'M0 -7Q0 -12 5 -15', ink, 3);
      shape(apple, 'M0 -8C-19 -17 -15 14 0 10C14 14 19 -17 0 -8Z', coral);
      dot(apple, -6, -3, 2.6, cream);
    }
    line(g, 'M75 88C75 67 99 67 99 88', ink, 4);
    shape(g, 'M68 85H106L102 103H73Z', gold);
    line(g, 'M72 92H103M81 87L83 101M94 87L92 101', '#bd6f3d');
    spark(g, 107, 26, 8);
  }

  function robot(g) {
    shadow(g, 55, 104, 38);
    line(g, 'M43 81V98M67 81V98M36 66L19 74L17 85M70 67L94 63L100 46', ink, 10);
    line(g, 'M43 81V98M67 81V98M36 66L19 74L17 85M70 67L94 63L100 46', lilac, 5);
    for (const x of [42, 68]) oval(g, x, 99, 11, 6, blue, ink);
    shape(g, 'M35 55H75V87H35Z', blue);
    shape(g, 'M55 69C46 57 34 71 55 81C76 71 64 57 55 69Z', coral);
    const head = group(g, 54, 39, -6);
    line(head, 'M0 -26V-17', ink, 4);
    dot(head, 0, -26, 5, coral, ink);
    shape(head, 'M-34 -8H34V7H-34Z', blue);
    shape(head, 'M-27 -17H27V18H-27Z', gold);
    shape(head, 'M-21 -11H21V11H-21Z', ink);
    for (const x of [-11, 11]) dot(head, x, -2, 4, mint);
    line(head, 'M-4 4Q0 9 4 4', cream, 2);
    for (const [x, y, angle] of [[16, 87, 185], [101, 40, 14]]) {
      shape(group(g, x, y, angle), 'M-5 -10L-5 -2Q0 3 5 -2V-10C23 9 -22 10 -5 -10Z', coral);
    }
    line(g, 'M88 24L84 16M96 21V11M104 23L110 16', plum, 3);
  }

  function elbows(g) {
    const doodle = 'M53 57C69 49 70 77 47 73C21 68 33 28 64 35C100 43 92 98 51 96C-5 94 0 16 58 14';
    line(g, doodle, violet, 8);
    line(g, doodle, lilac, 2);
    const crayon = group(g, 58, 14, -29);
    shape(crayon, 'M0 0L10 19V84H-10V19Z', violet);
    shape(crayon, 'M-10 23H10V74H-10Z', '#e1c8ff');
    line(crayon, 'M-9 30H9M-9 68H9', plum, 3);
    oval(crayon, 0, 49, 5, 12, violet);
    spark(g, 17, 92, 9, coral);
    star(g, 96, 26, .82);
  }

  function penguin(g) {
    shadow(g, 60, 102, 43);
    for (const x of [42, 78]) oval(g, x, 97, 15, 7, gold, ink);
    shape(g, 'M24 66C27 38 28 15 58 15C91 15 91 42 96 67Q99 99 60 98Q18 99 24 66Z', pine);
    shape(g, 'M60 36C83 11 97 68 60 60C24 69 35 10 60 36Z', cream, 'none');
    oval(g, 60, 76, 26, 21, cream);
    for (const x of [47, 73]) dot(g, x, 42, 3.5, ink);
    shape(g, 'M53 48L60 45L67 48L60 54Z', gold);
    shape(g, 'M28 52Q60 63 91 52L92 62Q60 74 26 62Z', coral);
    const post = group(g, 61, 77, -8);
    shape(post, 'M-26 -15H26V15H-26Z', cream);
    line(post, 'M-26 -15L0 5L26 -15');
    dot(post, 0, 4, 6, coral, ink);
    shape(g, 'M24 63Q17 81 36 84Q47 85 42 74L31 65M94 62Q103 79 85 81Q73 83 78 71L87 63', pine);
    spark(g, 19, 32, 10);
    spark(g, 96, 22, 8);
  }

  function drums(g) {
    shadow(g, 62, 100, 46);
    for (const [x, y, angle, color] of [[83, 53, 10, violet], [36, 65, -9, coral]]) {
      const drum = group(g, x, y, angle);
      shape(drum, 'M-27 0H27L24 30Q0 44 -24 30Z', color);
      line(drum, 'M-23 9L-14 30L-1 14L12 31L23 9', gold, 4);
      oval(drum, 0, 0, 27, 12, gold, ink);
      oval(drum, 0, 0, 22, 8, cream);
    }
    for (const [x, y, angle] of [[33, 49, -25], [79, 37, 30]]) {
      const stick = group(g, x, y, angle);
      line(stick, 'M0 0V-31', ink, 7);
      line(stick, 'M0 0V-31', gold, 3);
      dot(stick, 0, 0, 7, mint, ink);
    }
    line(g, 'M43 20L47 29M59 21L56 29M97 36L106 31', plum, 3);
    spark(g, 16, 44, 6);
  }

  function mud(g) {
    shape(g, 'M28 82C4 72 0 93 17 94Q16 107 47 104Q61 114 85 102Q119 104 109 89Q102 78 85 82Z', '#996148');
    const boot = group(g, 57, 56, -10);
    shape(boot, 'M-26 -29H11V8Q44 6 41 36H-26Z', gold);
    shape(boot, 'M-30 -34H15V-21H-30ZM-27 28H42V37H-27Z', coral);
    line(boot, 'M-19 -12V9M23 15Q30 15 33 21', cream, 4);
    shape(g, 'M20 92Q39 95 34 80Q34 68 46 80Q57 94 72 85C87 76 84 99 103 90L91 99H25Z', '#996148', 'none');
    line(g, 'M25 92Q39 95 34 80Q34 68 46 80Q57 94 72 85C87 76 84 99 103 90', ink, 2);
    line(g, 'M27 96Q33 98 41 96M72 94L85 93', '#dfac75', 3);
    for (const [x, y, angle] of [[15, 64, -35], [94, 45, 29], [107, 61, 52]]) {
      oval(group(g, x, y, angle), 0, 0, 4, 8, '#996148', ink);
    }
    spark(g, 82, 26, 10);
  }

  function clock(g) {
    shadow(g, 60, 103, 28);
    for (const side of [1, -1]) {
      const wing = add(g, 'g', { transform: `translate(60 54) scale(${side} 1)` });
      shape(wing, 'M27 -9C49 -8 54 -34 55 -13Q56 1 47 5Q55 8 41 18Q45 27 28 25L21 12Z', cream);
      line(wing, 'M36 5Q43 4 47 -2M34 15L41 11', blue, 2.5);
    }
    dot(g, 60, 20, 9, gold, ink);
    dot(g, 60, 20, 4, cream);
    dot(g, 60, 57, 36, gold, ink);
    dot(g, 60, 57, 29, cream, ink);
    for (let i = 0; i < 12; i++) dot(group(g, 60, 57, 30 * i), 0, -23, i % 3 ? 1.7 : 2.8, pine);
    line(g, 'M47 49L60 57L72 42', ink, 4);
    dot(g, 60, 57, 5, coral, ink);
    spark(g, 21, 21, 9);
    spark(g, 98, 87, 8, gold);
  }

  const scenes = new Map([
    ['knock', [knock, '#ffdfac']], ['statue', [statue, '#dbeee6']],
    ['sound', [sound, '#ffc9b9']], ['colors', [colors, '#f9edc8']],
    ['wizard', [wizard, '#c6eee4']], ['mouse', [mouse, '#ffdcae']],
    ['freeze', [freeze, '#a5d6ed']], ['mirror', [mirror, '#ffd0cb']],
    ['parcel', [parcel, '#e9dafa']], ['bakery', [bakery, '#ffe2ae']],
    ['door', [door, '#7782bc']], ['firefly', [firefly, pine]],
    ['canoe', [canoe, '#cbeff7']], ['orchard', [orchard, '#c9ebe1']],
    ['robot', [robot, '#ffe5c5']], ['elbows', [elbows, '#fff2d6']],
    ['penguin', [penguin, '#aecfea']], ['drums', [drums, '#ffd1be']],
    ['mud', [mud, '#b8e3c7']], ['clock', [clock, '#b8b8e9']]
  ]);

  function picture(id) {
    if (!scenes.has(id)) return null;
    const [draw, fill] = scenes.get(id);
    const svg = add(null, 'svg', {
      viewBox: '0 0 120 120', 'aria-hidden': 'true', focusable: 'false',
      'stroke-width': 2.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round'
    });
    add(svg, 'rect', { width: 120, height: 120, fill });
    draw(svg);
    return svg;
  }

  window.instantArt = Object.freeze({ picture });
})();
