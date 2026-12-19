// Standalone pictures for the two skill quests. Only the award carries a gold star.
(() => {
  'use strict';
  const ink = '#432e48', cream = '#fff1c1', gold = '#ffc451', coral = '#ed765b';
  const jade = '#36796f', mint = '#87d5ad', sky = '#76bccc', pine = '#205466';

  function add(g, tag, attrs) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (g) g.append(node);
    return node;
  }
  const path = (g, d, fill, stroke = ink) => add(g, 'path', { d, fill, stroke });
  const dot = (g, cx, cy, r, fill, stroke = 'none') => add(g, 'circle', { cx, cy, r, fill, stroke });
  const group = (g, transform) => add(g, 'g', { transform });

  function award(g) {
    const star = group(g, 'translate(258 43) scale(.92)');
    dot(star, 0, 0, 42, '#ffc45140');
    dot(star, 0, 0, 32, cream);
    path(star, 'M0 -29L9 -10L30 -8L15 7L19 27L0 17L-19 27L-15 7L-30 -8L-9 -10Z', gold);
    path(star, 'M-20 -5L-5 -7L0 -20L2 -3L-9 3Z', '#fff9a1', 'none');
    for (const [x, y, s] of [[33, 63, 1], [64, 84, .62], [82, 25, 1.2], [223, 84, .84], [280, 83, .76]]) {
      path(group(g, `translate(${x} ${y}) scale(${s})`),
        'M0 -13Q1 -2 10 0Q1 2 0 13Q-1 2 -10 0Q-1 -2 0 -13Z', '#fffce3', 'none');
    }
  }

  function tower(g, complete) {
    path(g, 'M0 115Q63 76 133 108T300 94V180H0Z', jade, 'none');
    path(g, 'M0 145Q80 110 170 134T300 114V180H0Z', mint, 'none');
    add(g, 'ellipse', { cx: 150, cy: 157, rx: 121, ry: 14, fill: jade });
    function brick(x, y, studs, fill) {
      const width = studs * 18;
      for (let i = 0; i < studs; i++) {
        add(g, 'rect', { x: x + i * 18 + 4, y: y - 6, width: 10, height: 7, rx: 2, fill, stroke: ink });
      }
      add(g, 'rect', { x, y, width, height: 20, rx: 3, fill, stroke: ink });
      path(g, `M${x + 4} ${y + 5}h${width - 8}`, 'none', '#ffffff9c');
    }
    path(g, 'M149 58V9', 'none');
    path(g, 'M149 10Q165 3 180 12T207 12Q190 36 149 30Z', complete ? gold : coral);
    brick(78, 138, 8, sky);
    brick(96, 118, 3, gold);
    brick(150, 118, 3, coral);
    brick(96, 98, 6, '#beaae2');
    brick(96, 78, 3, coral);
    brick(150, 78, 3, gold);
    brick(78, 58, 8, sky);
    for (const x of [78, 132, 186]) brick(x, 38, 2, coral);
    path(g, 'M132 158V135A18 18 0 0 1 168 135V158Z', '#994b45');
    path(g, 'M150 118V157M138 136H144M138 150H144', 'none');
    dot(g, 159, 142, 3, gold);
    for (const x of [114, 172]) {
      path(group(g, `translate(${x} 85)`), 'M0 23V8A7 7 0 0 1 14 8V23Z', complete ? cream : pine);
    }
    brick(33, 138, 2, coral);
    brick(231, 138, 2, gold);
    if (complete) {
      for (const x of [33, 231]) {
        brick(x, 118, 2, sky);
        path(group(g, `translate(${x} 118)`), 'M-4 0L18 -29L40 0Z', coral);
      }
    }
  }

  function bird(g, complete) {
    path(g, 'M-7 157Q128 156 310 107V124Q99 173 -7 180Z', '#b05d42');
    path(g, 'M179 139Q249 124 293 113', 'none', '#e79a57');
    function oak(transform, fill) {
      const leaf = group(g, transform);
      path(leaf, 'M0 0Q-28 -8 -11 -14C-36 -24 -22 -36 -11 -30C-27 -48 -9 -56 -6 -43Q1 -69 8 -43C19 -56 28 -39 11 -30C28 -35 28 -18 11 -14Q26 -7 0 0Z', fill);
      path(leaf, 'M0 2V-40M0 -17L11 -24M0 -28L-10 -36', 'none', jade);
    }
    oak('translate(59 147) rotate(-48)', mint);
    oak('translate(70 152) rotate(-4) scale(.86)', gold);
    oak('translate(231 125) rotate(56)', mint);
    oak('translate(245 133) rotate(143) scale(.85)', gold);
    const nut = group(g, 'translate(208 149) rotate(21)');
    path(nut, 'M-13 -8Q-15 12 0 20Q15 12 13 -8Z', '#efa65f');
    path(nut, 'M-16 -5C-18 -23 18 -23 16 -5Q0 1 -16 -5Z', '#914b43');
    path(nut, 'M0 -18L-5 -24', 'none');
    for (const x of [132, 158]) {
      const foot = group(g, `translate(${x} ${x === 132 ? 144 : 139})`);
      path(foot, 'M-7 -22L0 0L9 3M0 0L-4 6', 'none').setAttribute('stroke-width', 3);
    }
    path(g, 'M126 100L51 111L69 122L57 132Q104 132 139 117Z', '#40659f');
    path(g, 'M187 60L215 69L188 80Z', gold);
    path(g, 'M100 73Q100 45 127 35L116 25Q133 19 143 24L139 14Q194 17 195 69Q201 124 150 132Q90 132 100 73Z', sky);
    path(g, 'M135 75Q165 51 194 72Q199 120 150 130Q123 130 108 106Z', cream, 'none');
    dot(g, 174, 53, 8, ink);
    dot(g, 176, 50, 2.8, '#fffce3');
    dot(g, 162, 68, 5, '#ffa69e');
    if (complete) {
      path(g, 'M103 78Q146 91 192 76L195 90Q150 108 99 91Z', coral);
      path(g, 'M166 85Q172 111 193 119L182 133Q161 116 153 90Z', coral);
      path(g, 'M174 114L167 119M180 119L172 124', 'none', cream);
    }
    path(g, 'M146 89Q139 120 75 112Q90 101 104 81Q126 55 146 89Z', '#466bb1');
    path(g, 'M103 97L116 83M114 101L126 88', 'none', mint).setAttribute('stroke-width', 4);
  }

  function picture(id, complete = false) {
    if (id !== 'lego' && id !== 'nature') return null;
    const subject = id === 'lego' ? 'A colorful brick tower' : 'A blue bird perched above an acorn';
    const svg = add(null, 'svg', {
      viewBox: '0 0 300 180', role: 'img', 'aria-label': subject + (complete ? ' with a gold star' : ''),
      'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', overflow: 'hidden'
    });
    add(svg, 'rect', { width: 300, height: 180, fill: complete ? '#504577' : '#cae8df' });
    dot(svg, 149, 98, 89, complete ? '#85659b' : cream);
    if (id === 'lego') tower(svg, complete);
    else bird(svg, complete);
    if (complete) award(svg);
    return svg;
  }

  window.sideArt = Object.freeze({ picture });
})();
