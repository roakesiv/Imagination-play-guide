// Small, self-contained illustrations for each stop in the winter stories.
(() => {
  'use strict';

  const ink = '#432e48', plum = '#614064', cream = '#fff1c1', honey = '#ffc451';
  const coral = '#ed765b', mint = '#87d5ad', jade = '#36796f', pine = '#205466';
  const wood = '#b05d42', oak = '#e79a57', rose = '#ffa69e', ivory = '#fffce3';
  let instance = 0;

  function add(parent, tag, attrs) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (parent) parent.append(node);
    return node;
  }

  const path = (g, d, fill, stroke = 'none', width = 2) =>
    add(g, 'path', { d, fill, stroke, 'stroke-width': width });
  const draw = (g, d, stroke = ink, width) => path(g, d, 'none', stroke, width);
  const oval = (g, cx, cy, rx, ry, fill, stroke = 'none') =>
    add(g, 'ellipse', { cx, cy, rx, ry, fill, stroke });
  const box = (g, x, y, width, height, fill, rx = 2, stroke = ink) =>
    add(g, 'rect', { x, y, width, height, fill, rx, stroke });
  const place = (g, x, y, scale = 1, flip = false) =>
    add(g, 'g', { transform: `translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})` });

  function sparkle(g, x, y, size, color = ivory) {
    path(place(g, x, y, size), 'M0 -1Q.1 -.15 .75 0Q.1 .15 0 1Q-.1 .15 -.75 0Q-.1 -.15 0 -1', color);
  }

  function firefly(g, x, y, size = 1) {
    const f = place(g, x, y, size);
    oval(f, -3, 1, 29, 29, '#ffe57430');
    oval(f, -3, 1, 18, 18, '#ffd84655');
    path(f, 'M0 -3C-21 0 -24 -20 -14 -16Q-4 -14 0 -3C-5 -24 13 -23 6 -10L3 -3Z', '#c8f6f3', ivory, 1.5);
    oval(f, -4, 2, 8, 6, '#ffed56', ink);
    path(f, 'M0 -3Q-4 1 0 7Q12 3 5 -4Z', ink);
    oval(f, 6, -2, 5, 5, ink);
    oval(f, 8, -3, 1.4, 1.4, ivory);
    draw(f, 'M8 -6Q8 -12 13 -11', ink, 1.5);
  }

  // The mouse's feet sit at the local origin, facing right.
  function mouse(g, x, y, size = 1, flip = false) {
    const m = place(g, x, y, size, flip);
    oval(m, 0, -1, 27, 4, '#47213d44');
    draw(m, 'M-12 -7C-53 12 -53 -24 -38 -17Q-33 -15 -36 -11', ink, 4.5);
    draw(m, 'M-12 -7C-53 12 -53 -24 -38 -17Q-33 -15 -36 -11', rose, 2.4);
    oval(m, 15, -35, 9, 10, '#b57556', ink);
    path(m, 'M-20 -7C-23 -31 -2 -39 14 -34Q22 -32 28 -23L34 -20Q31 -11 14 -10L11 -4Q-16 3 -20 -7Z', '#e19e76', ink);
    path(m, 'M-4 -4Q-5 -18 16 -18L32 -20Q29 -13 13 -12L9 -6Z', cream);
    oval(m, 1, -35, 12, 12, '#e19e76', ink);
    oval(m, 1, -35, 8, 8, '#ffb0a4');
    oval(m, 20, -25, 2.7, 3.4, ink);
    oval(m, 20.5, -26, 1, 1, ivory);
    oval(m, 33, -21, 3, 2.6, ink);
    oval(m, 15, -20, 4, 2.5, coral);
    draw(m, 'M27 -18L38 -17M26 -17L36 -13', ink, 1);
    for (const toe of [-8, 10]) oval(m, toe, -2, 6, 3, rose, ink);
  }

  function lantern(g, x, y, size) {
    const l = place(g, x, y, size);
    oval(l, 0, 3, 42, 42, '#ffcf5930');
    oval(l, 0, 3, 30, 30, '#ffe48552');
    oval(l, 0, -22, 6, 9, 'none', ink);
    path(l, 'M-15 -11H15L11 17H-11Z', honey, ink);
    path(l, 'M-9 -8H9L6 14H-6Z', ivory);
    path(l, 'M-18 -11L0 -25L18 -11ZM-10 17H10L14 22H-14Z', coral, ink);
    sparkle(l, 0, 3, 10, honey);
  }

  function garland(g, y) {
    draw(g, `M0 ${y}Q170 ${y + 68} 340 ${y}`, ink);
    for (let i = 0; i < 11; i++) {
      const t = (i + .5) / 11;
      const flag = place(g, 340 * t, y + 136 * t * (1 - t));
      path(flag, 'M-10 0H10L0 20Z', [coral, honey, mint, rose][i % 4], ink, 1.5);
    }
  }

  function hills(g, sky) {
    box(g, 0, 0, 340, 215, sky, 0, 'none');
    oval(g, 268, 44, 26, 26, '#ffcf8035');
    oval(g, 268, 44, 19, 19, cream);
    for (const [x, y, s] of [[20, 30, 6], [84, 57, 3], [156, 21, 7], [221, 47, 5], [312, 70, 6]]) {
      sparkle(g, x, y, s);
    }
    path(g, 'M0 103Q58 56 131 100Q182 116 234 88T340 88V215H0Z', '#487a85');
    path(g, 'M0 142Q102 90 156 117Q263 149 340 101V215H0Z', '#66a58b');
    path(g, 'M0 160Q80 126 154 150T340 135V215H0Z', jade);
    for (const x of [0, 340]) {
      const shrub = place(g, x, 187, 1, x === 340);
      path(shrub, 'M0 -90Q30 -92 27 -55Q65 -63 62 -28Q86 -37 98 0V30H0Z', pine);
      path(shrub, 'M6 -6Q-3 -57 22 -55Q29 -27 6 -6M23 3Q28 -35 53 -27Q45 -4 23 3M34 13Q69 -14 74 9Z', '#569b81');
      for (const [a, b] of [[14, -23], [21, -20], [17, -15], [61, -10]]) oval(shrub, a, b, 3, 3, coral);
    }
  }

  function gate(g, chapter) {
    path(g, 'M148 123Q195 139 143 164Q90 190 84 215H297Q164 189 189 165Q221 135 148 123', '#e9ba80');
    for (const x of [0, 340]) {
      const side = place(g, x, 0, 1, x === 340);
      for (const y of [123, 154]) box(side, -5, y, 97, 13, wood);
      for (const post of [16, 47]) path(side, `M${post} 174v-62l9 -11 9 11v62Z`, oak, ink);
      box(side, 78, 74, 24, 107, wood, 3);
      box(side, 81, 79, 9, 96, oak, 2, 'none');
      path(side, 'M103 97L128 85V162L103 177Z', '#eea358', ink);
      draw(side, 'M105 115L128 102M105 159L128 146M105 115L126 146', wood, 4);
      lantern(side, 90, 54, 1);
    }
    if (chapter === 2) garland(g, -8);
    if (chapter === 1) {
      for (let i = 0; i < 6; i++) {
        const p = place(g, 155 + i * 6 + (i % 2) * 10, 202 - i * 12, 1 - i * .08);
        oval(p, 0, 0, 4, 5, ink);
        for (const dx of [-4, 0, 4]) oval(p, dx, -7, 1.6, 1.6, ink);
      }
      mouse(g, 246, 199, 1.18, true);
    } else if (chapter === 2) {
      mouse(g, 111, 192, 1.18);
      mouse(g, 214, 202, .94, true);
      mouse(g, 277, 189, .75, true);
    } else {
      draw(g, 'M31 189C42 134 161 207 194 118S115 74 178 54', cream, 1.4).setAttribute('stroke-dasharray', '2 6');
      firefly(g, 89, 168, .7);
      firefly(g, 161, 150, .85);
    }
    firefly(g, 171, 65, 1.15);
  }

  function cottage(g, chapter) {
    box(g, 0, 0, 340, 215, '#f9d9a2', 0, 'none');
    for (let x = 8; x < 340; x += 27) draw(g, `M${x} 0v167`, '#f0ca95', 3);
    box(g, 0, 158, 340, 57, oak, 0, 'none');
    draw(g, 'M0 158H340M0 181H340M0 206H340', wood, 2);
    oval(g, 169, 186, 123, 22, coral, ink);
    oval(g, 169, 186, 105, 16, '#f39872', cream);
    box(g, 206, 17, 100, 88, wood, 7);
    box(g, 212, 23, 88, 76, pine, 4);
    oval(g, 278, 42, 11, 11, cream);
    draw(g, 'M256 24V99M212 62H300', oak, 5);
    for (const x of [201, 311]) {
      path(place(g, x, 0, 1, x === 311), 'M-7 14H32Q31 49 9 64Q22 80 20 103H-8Z', '#de6b61', ink);
    }
    box(g, 190, 103, 131, 8, oak);
    // Storybook shelf, in the same corner on each visit.
    box(g, 24, 65, 139, 104, wood, 4);
    box(g, 33, 75, 121, 83, plum, 2);
    box(g, 18, 60, 150, 12, oak, 4);
    box(g, 31, 111, 126, 8, oak);
    for (const x of [39, 99]) {
      path(place(g, x, 0), 'M0 126H49L45 157H5Z', mint, ink);
      box(g, x + 14, 135, 21, 9, cream);
    }
    [mint, coral, honey, '#c3b3ed'].forEach((color, i) => {
      const h = i % 2 ? 25 : 31;
      box(g, 39 + i * 11, 110 - h, 11, h, color);
    });
    oval(g, 124, 94, 16, 16, honey, ink);
    path(g, 'M124 78Q141 94 124 110Q108 94 124 78', coral, ink);
    box(g, 37, 39, 34, 20, '#74bfbb');
    path(g, 'M33 39L54 20L75 39Z', coral, ink);
    lantern(g, 129, 40, .8);
    if (chapter === 0) {
      box(g, 224, 137, 52, 22, honey, 9);
      box(g, 234, 121, 28, 21, coral, 5);
      for (const x of [234, 266]) oval(g, x, 158, 8, 8, ink, cream);
    } else if (chapter === 1) {
      mouse(g, 216, 178, 1.1);
      path(g, 'M166 163Q212 172 274 159L267 189H174Z', '#78b9b4', ink);
      draw(g, 'M174 171Q230 179 268 168', cream, 4);
    } else {
      garland(g, -17);
      box(g, 191, 164, 104, 29, jade, 6);
      box(g, 178, 157, 131, 12, cream);
      for (const x of [208, 241, 274]) {
        path(place(g, x, 0), 'M-13 138C-23 119 23 119 13 138L9 157H-9Z', oak, ink);
        box(g, x - 13, 139, 26, 16, rose);
        oval(g, x, 124, 4, 4, coral, ink);
      }
      mouse(g, 117, 196, .87);
    }
    firefly(g, 181, 74, .97);
  }

  function garden(g, chapter) {
    if (chapter === 2) garland(g, -2);
    for (const [x, y, color] of [[32, 123, rose], [90, 86, honey], [255, 107, rose], [308, 136, honey]]) {
      const flower = place(g, x, y);
      draw(flower, 'M0 0Q-12 32 0 79', pine, 5);
      path(flower, 'M-3 61Q-37 45 -33 24Q-6 26 -3 61M-5 49Q-1 19 25 19Q25 41 -5 49', mint, pine);
      for (let a = 0; a < 360; a += 72) {
        oval(flower, 0, -13, 10, 14, color, ink).setAttribute('transform', `rotate(${a})`);
      }
      oval(flower, 0, 0, 10, 10, cream, ink);
    }
    draw(g, 'M148 193L175 71', ink, 12);
    draw(g, 'M148 193L175 71', oak, 8);
    if (chapter === 1) {
      path(g, 'M118 55H196V38L238 73L196 109V92H118Z', honey, ink);
      draw(g, 'M138 73H206M192 60L206 73L192 86', wood, 6);
      mouse(g, 201, 194, 1.16, true);
    } else {
      path(g, 'M159 106Q128 115 134 131T101 159L110 139Q126 149 122 131T159 106Z', rose, ink);
      path(g, 'M175 35L190 64L223 69L198 92L204 125L175 109L145 125L151 92L127 69L160 64Z', honey, ink);
      sparkle(g, 175, 81, 26);
      if (chapter === 2) mouse(g, 229, 195, .86, true);
    }
    firefly(g, 224, 52, 1);
  }

  function hill(g, chapter) {
    for (const x of [53, 258]) box(g, x, 168, 29, 54, wood);
    box(g, 28, 159, 284, 24, oak, 6);
    draw(g, 'M40 174H149M214 167H265M181 176H291', wood, 2);
    function brick(x, y, n, color) {
      for (let i = 0; i < n; i++) box(g, x + i * 18 + 4, y - 5, 10, 7, color);
      box(g, x, y, n * 18, 20, color, 3);
      draw(g, `M${x + 4} ${y + 4}h${n * 18 - 8}`, '#ffffff77', 2);
    }
    if (chapter === 2) {
      garland(g, -5);
      brick(99, 139, 8, coral);
      mouse(g, 148, 134, 1.2);
      draw(g, 'M196 106V69L218 63V97', cream, 4);
      for (const [x, y] of [[191, 106], [213, 97]]) oval(g, x, y, 7, 5, cream);
    } else {
      for (const x of [102, 192]) {
        brick(x, 139, 2, jade);
        brick(x, 119, 2, honey);
        brick(x, 99, 2, coral);
      }
      brick(84, 79, 9, '#76bccc');
      brick(84, 59, 2, coral);
      brick(210, 59, 2, coral);
      if (chapter === 1) mouse(g, 165, 75, .98);
      else {
        draw(g, 'M164 74V18', ink, 4);
        path(g, 'M165 18Q179 13 201 27L165 43Z', coral, ink);
      }
    }
    brick(42, 139, 2, rose);
    lantern(g, 274, 134, 1);
    firefly(g, 62, 76);
  }

  function creek(g, chapter) {
    path(g, 'M140 106Q270 114 195 143Q143 164 293 215H33Q52 178 135 157T140 106Z', '#55a9b8');
    path(g, 'M2 143Q124 44 281 127L257 151Q123 95 30 171Z', wood, ink);
    draw(g, 'M16 119Q148 21 271 104M18 140Q140 47 276 128', oak, 7);
    for (const [x, y] of [[34, 94], [82, 70], [226, 66], [270, 90]]) box(g, x, y, 9, 48, oak);
    lantern(g, 151, 49, .94);
    for (const [x, y] of [[167, 153], [152, 161], [151, 176], [147, 189], [170, 201]]) {
      draw(g, `M${x} ${y}h22`, honey, 4);
      draw(g, `M${x + 10} ${y - 5}h19`, cream, 2);
    }
    if (chapter === 1) mouse(g, 85, 111, .9);
    if (chapter === 2) {
      for (const [x, y] of [[22, 37], [69, 21], [186, 22], [296, 53], [315, 98]]) {
        draw(g, `M${x} ${y}l-5 11`, '#b5f6fd', 3);
      }
      mouse(g, 66, 188, .87);
    }
    firefly(g, 234, 108, 1.04);
  }

  function tree(g, chapter) {
    path(g, 'M61 196Q107 183 113 129L93 84L53 51L74 42L129 80L143 33H163L154 109L195 69L218 74L165 130Q149 184 199 198Q153 200 131 184Q101 200 61 196Z', wood, ink);
    draw(g, 'M101 184Q140 163 119 109M149 171Q139 151 156 123L178 101', oak, 4);
    path(g, 'M25 46Q4 7 61 14Q104 -14 140 12Q199 -18 229 24Q290 27 254 68Q253 91 205 76Q178 99 142 73Q114 103 83 82Q38 103 26 77Q0 76 25 46', pine, ink);
    for (const [x, y] of [[41, 65], [78, 36], [126, 65], [155, 23], [217, 51]]) {
      path(place(g, x, y), 'M0 0Q-27 -2 -24 -17Q-5 -16 0 0Q5 -17 25 -16Q26 0 0 0', jade);
      oval(g, x, y, 4, 4, coral);
    }
    for (const [x, y] of [[57, 130], [174, 63], [228, 104]]) {
      draw(g, `M${x} ${y - 48}v48`, cream, 1.5);
      sparkle(g, x, y, 19, honey);
      sparkle(g, x, y, 10);
    }
    if (chapter) mouse(g, 215, 195, 1.16, true);
    if (chapter === 2) mouse(g, 84, 191, .83);
    firefly(g, 170, 124, 1.13);
  }

  const scenes = {
    gate: [gate, 'Fireflies light an open gate', 'Tiny tracks cross the gate', 'Mice gather at the gate'],
    cottage: [cottage, 'Toys tucked away on a tidy shelf', 'A mouse in a little bed', 'Three fresh muffins in the cottage'],
    garden: [garden, 'A star wand among the flowers', 'A mouse follows a garden arrow', 'Bunting over the star garden'],
    hill: [hill, 'A brick lookout on the workbench', 'A mouse atop the brick lookout', 'A mouse sings on a tiny stage'],
    creek: [creek, 'Lantern light on the creek', 'A mouse on the bridge', 'The mouse listens to the rain'],
    tree: [tree, 'Golden wishes in the branches', 'A mouse under the Wish Tree', 'Friends beneath the shining tree']
  };

  function picture(placeId, chapterIndex) {
    if (!Object.hasOwn(scenes, placeId) || ![0, 1, 2].includes(chapterIndex)) return null;
    const scene = scenes[placeId];
    const svg = add(null, 'svg', {
      viewBox: '0 0 340 215', role: 'img', 'aria-label': scene[chapterIndex + 1],
      'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': 2, overflow: 'hidden'
    });
    if (placeId !== 'cottage') {
      const id = 'winter-sky-' + ++instance;
      const sky = add(add(svg, 'defs', {}), 'linearGradient', { id, x2: 0, y2: 1 });
      add(sky, 'stop', { offset: 0, 'stop-color': ['#343763', '#355989', '#632f62'][chapterIndex] });
      add(sky, 'stop', { offset: .68, 'stop-color': ['#ffba8d', '#85dbcc', '#fda278'][chapterIndex] });
      hills(svg, 'url(#' + id + ')');
    }
    scene[0](svg, chapterIndex);
    return svg;
  }

  window.winterArt = Object.freeze({ picture });
})();
