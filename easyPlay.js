(() => {
  'use strict';

  const options = window.easyIdeaOptions;
  const get = id => document.getElementById('play-' + id);
  const fields = { name: 'Name', creatureMix: 'Creature', colors: 'Colors', magic: 'Magic', home: 'Home' };
  let friend;

  // Use the printable generator's vocabulary. Art and games follow the word
  // chosen, even if the printable options are rearranged or extended.
  const colors = {
    'tangerine and sea blue': ['#ffa24c', '#56a9d8'],
    'mint green and plum': ['#8ddcc1', '#93527c'],
    'honey gold and lavender': ['#ffc64b', '#b6a2ed'],
    'cherry red and pale pink': ['#ee6361', '#ffbacb'],
    'sky blue and sunflower yellow': ['#83c9ff', '#ffcf48'],
    'peacock blue and copper': ['#42a9c4', '#e29358'],
    'moss green and peach': ['#9db267', '#ffb18f'],
    'violet and turquoise': ['#ab8ae4', '#4cc9bd'],
    'coral and cream': ['#fb8976', '#ffeabe'],
    'cobalt and lemon': ['#688ee7', '#f8e462'],
    'raspberry and pistachio': ['#df6481', '#b7d688'],
    'midnight blue and silver': ['#49649e', '#d6e1ec']
  };
  const spells = {
    'folds moonbeams into paper boats': 'Catch a moonbeam in your hands. Fold it into a tiny boat. Who gets the first ride?',
    'grows flowers that ring like bells': 'Curl up your fingers like flower buds. As each one opens, give it a different chime.',
    'catches echoes in bubbles': 'Whisper a secret into a pretend bubble. Pass it to me. When it pops, I’ll echo your words!',
    'knits little clouds into soft bridges': 'Pull two soft clouds together. Walk your fingers across the bridge. What’s on the other side?',
    'draws doorways with chalk': 'Draw a door in the air. Give it a secret knock. I’ll open it and you tell me what we see.',
    'turns a hum into floating lights': 'Hum a little tune. I’ll trace its path of light in the air. Now let’s trade places.',
    'makes smooth stones skip in circles': 'Tap a pretend stone around my palm. How many skips before it splashes? Let’s count together.',
    'reads stories in ripples': 'Draw a ripple in the air for each word. Let’s take turns adding words to a tiny story.',
    'coaxes sleepy seeds to sprout': 'Make a sleeping seed with your fist. I’ll whisper a wake-up word. What grows when you open your hand?',
    'weaves sunbeams into ribbons': 'Catch a sunbeam in each hand. Twist them together and tie a pretend bow. Who gets a gift?',
    'makes fallen leaves dance': 'Wiggle your fingers like leaves in the wind. I’ll make a breeze. What happens when the wind stops?',
    'turns raindrops into tiny mirrors': 'Pretend we’re looking into a raindrop. Make a face and I’ll mirror it. Now you copy me!'
  };
  const greetings = {
    'moon moth with a fox tail': 'Flutter your wings and flick your fluffy tail.',
    'cloud sheep': 'Float in like a cloud and give a sleepy baa.',
    'turtle with a pocket garden': 'Peek out of your shell and offer a tiny flower.',
    'otter with firefly whiskers': 'Rub your paws together to light up your whiskers.',
    'puffin with dragon wings': 'Spread your dragon wings and bow your beak.',
    'mushroom hedgehog': 'Curl into a ball, then pop up like a mushroom.',
    'seahorse with butterfly fins': 'Bob in the waves and flutter your fins.',
    'tiny teacup elephant': 'Make a trunk with your arm and trumpet a tiny tune.',
    'fluffy comet cat': 'Stretch your paws and swish a trail of stars.',
    'panda with fern ears': 'Wiggle your hands like little ferns above your ears.',
    'rabbit with a snail shell': 'Show me one speedy hop and one very slow one.',
    'penguin with a dandelion crest': 'Waddle over and puff the seeds off your fluffy crown.'
  };

  // Small two-color storybook portraits. All paths are local artwork.
  const pair = shape => shape + '<g transform="translate(200 0) scale(-1 1)">' + shape + '</g>';
  const wings = pair('<path d="M78 101Q9 21 16 90Q18 113 41 116Q10 156 64 144L85 127Z"/><path class="ep-main" d="M64 107Q27 61 30 92Q35 107 64 107Z"/>');
  const ears = pair('<circle cx="56" cy="74" r="22"/><circle class="ep-main" cx="56" cy="74" r="11"/>');
  const beak = '<path d="M88 116Q100 106 112 116L100 127Z"/>';
  const portraits = {
    'moon moth with a fox tail': [wings + '<path d="M91 74Q90 37 70 39M109 74Q110 37 130 39" fill="none"/><circle cx="69" cy="39" r="5"/><circle cx="131" cy="39" r="5"/>'],
    'cloud sheep': [pair('<ellipse cx="52" cy="96" rx="24" ry="14"/>'),
      '<path fill="#fffaf4" d="M60 86C27 69 56 43 71 54C66 31 98 25 105 44C127 24 147 51 136 64C163 60 157 96 129 87Q115 95 103 84Q78 100 60 86Z"/>'],
    'turtle with a pocket garden': [pair('<path d="M102 74Q63 61 74 28Q109 39 102 74Z"/>') +
      '<path d="M100 72V43"/><path fill="#ffb593" d="M96 43C76 39 84 21 95 30C97 13 113 20 108 32C126 28 119 52 105 43C105 59 86 54 96 43Z"/>'],
    'otter with firefly whiskers': [ears, pair('<path d="M74 122L26 116M76 132L32 143"/><circle fill="#ffdf77" cx="26" cy="116" r="5"/><circle fill="#ffdf77" cx="32" cy="143" r="4"/>')],
    'puffin with dragon wings': [pair('<path d="M85 117Q46 43 14 64Q39 88 24 116Q51 105 56 135Z"/><path d="M18 65Q58 82 56 124" fill="none"/>'), beak],
    'mushroom hedgehog': ['<path d="M45 146L30 126L44 122L27 96L43 98L38 64H162L157 98L173 96L156 122L170 126L155 146Z"/>',
      '<path d="M36 84C19 67 72 29 100 29S181 67 164 84Q100 76 36 84Z"/><g fill="#fff7d1" stroke="none"><circle cx="65" cy="63" r="9"/><circle cx="105" cy="49" r="10"/><circle cx="134" cy="66" r="7"/></g>'],
    'seahorse with butterfly fins': [wings + '<path d="M81 70L73 42L91 50L100 28L113 52L133 43L122 77Z"/>'],
    'tiny teacup elephant': [pair('<path d="M71 71C-6 29 4 153 55 138L73 107Z"/>'),
      '<path class="ep-main" d="M89 111C83 164 126 169 132 135L120 132Q108 154 111 111"/>'],
    'fluffy comet cat': ['<path d="M48 96L45 43L99 74L155 43L152 96Z"/>',
      '<path fill="#ffdb60" d="M100 60L105 72L118 73L108 82L111 95L100 88L89 95L92 82L82 73L95 72Z"/>'],
    'panda with fern ears': [ears + pair('<path d="M67 76Q30 61 44 32Q70 39 67 76Z"/><path d="M46 39L64 68"/>'),
      pair('<ellipse cx="76" cy="109" rx="17" ry="20" transform="rotate(24 76 109)"/>')],
    'rabbit with a snail shell': [pair('<path d="M74 86C11 24 65 -6 84 71Z"/>') + '<circle cx="151" cy="119" r="33"/><path d="M164 133C195 97 126 88 151 123Q160 127 159 117" fill="none"/>'],
    'penguin with a dandelion crest': ['<path d="M99 76L100 43"/>' + pair('<path d="M100 63L76 48M100 63L89 39"/><circle fill="#fff9cf" cx="76" cy="48" r="8"/><circle fill="#fff9cf" cx="89" cy="39" r="9"/>') + '<circle fill="#fff9cf" cx="100" cy="34" r="10"/>', beak]
  };

  function portrait({ creatureMix, colors: palette }) {
    const [main, trim] = colors[palette] || colors['sky blue and sunflower yellow'];
    const [back, front = ''] = portraits[creatureMix] || [ears];
    const mouth = front === beak || creatureMix === 'tiny teacup elephant' ? '' :
      '<path d="M91 121Q100 132 109 121" fill="none"/>';
    // User-entered names are always written separately through textContent.
    get('portrait').innerHTML = `<svg viewBox="0 0 200 180" style="--ep-main:${main};--ep-trim:${trim}">
      <circle cx="100" cy="91" r="82" fill="#fff9e8"/>
      <ellipse cx="100" cy="156" rx="54" ry="8" fill="#e8dcbe"/>
      <g stroke="#34364b" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" fill="var(--ep-trim)">
        ${back}
        <path class="ep-main" d="M45 117C45 40 155 40 155 117C155 169 45 169 45 117Z"/>
        <path fill="#fff7dc" stroke="none" d="M58 121Q68 86 100 104Q132 86 142 121C142 161 58 161 58 121Z"/>
        ${front}
        ${pair('<ellipse cx="76" cy="109" rx="6" ry="8" fill="#34364b"/><circle cx="74" cy="107" r="2.7" fill="white" stroke="none"/>')}
        ${mouth}
      </g>
      <path fill="#f2b74e" d="M33 31L36 40L45 43L36 46L33 55L30 46L21 43L30 40ZM178 37L181 46L190 49L181 52L178 61L175 52L166 49L175 46Z"/>
    </svg>`;
  }

  function update() {
    const { creatureMix, magic, colors, home, companions } = friend;
    const name = friend.name.trim() || 'Your friend';
    const article = /^[aeiou]/i.test(creatureMix) ? 'An' : 'A';
    portrait(friend);
    get('title').textContent = name;
    get('description').textContent = `${article} ${creatureMix} in ${colors}. ${name} lives in ${home} and ${magic}.`;
    get('hello').textContent = (greetings[creatureMix] || 'Make up a funny walk.') + ` How does ${name} say hello?`;
    get('spell').textContent = spells[magic] || `Can you show me how ${name} ${magic}? I’ll copy you.`;
    get('story').textContent = `Knock, knock! Outside ${home}, we spot ${companions}. What could ${name} do to make a guest feel welcome?`;
  }

  function generate() {
    const next = {};
    for (const key of [...Object.keys(fields), 'companions']) {
      const choices = options[key].filter(value => value !== friend?.[key]);
      next[key] = choices[Math.floor(Math.random() * choices.length)];
      if (key !== 'companions') get(key).value = next[key];
    }
    friend = next;
    update();
    get('status').textContent = 'Meet ' + friend.name + ' and try three new games.';
  }

  function render() {
    // Keep the same friend on Back. No access to the maker or quest saves.
    if (friend) return;
    const screen = document.getElementById('easy-play');
    screen.innerHTML = `
      <header class="world-heading"><h1 id="play-heading" tabindex="-1">Easy Mode</h1></header>
      <article class="ep-card" aria-labelledby="play-title">
        <div id="play-portrait" aria-hidden="true"></div>
        <div class="ep-intro">
          <p class="eyebrow">Meet your new friend</p>
          <h2 id="play-title"></h2>
          <p id="play-description"></p>
        </div>
        <div class="ep-controls">
          <button type="button" id="play-again">Meet another friend</button>
          <span id="play-status" class="visually-hidden" role="status"></span>
          <details id="play-refine"><summary>Change details</summary><div id="play-fields"></div></details>
        </div>
      </article>
      <h2 class="ep-heading">Pick a game to play</h2>
      <ul id="play-games">
        <li><h3>Say hello</h3><p id="play-hello"></p></li>
        <li><h3>Try the magic</h3><p id="play-spell"></p></li>
        <li><h3>Tell a story</h3><p id="play-story"></p></li>
      </ul>
      <a class="guide-link" href="#quests/idea">Play with this creature</a>`;
    for (const [key, title] of Object.entries(fields)) {
      const label = document.createElement('label');
      label.textContent = title;
      const control = document.createElement(key === 'name' ? 'input' : 'select');
      control.id = 'play-' + key;
      if (key === 'name') control.maxLength = 40;
      else for (const value of options[key]) control.append(new Option(value));
      control.addEventListener('input', () => {
        friend[key] = control.value;
        update();
      });
      label.append(control);
      get('fields').append(label);
    }
    get('again').addEventListener('click', generate);
    generate();
  }

  function idea() {
    if (!friend) return null;
    return {
      name: get('title').textContent,
      description: get('description').textContent,
      prompts: ['hello', 'spell', 'story'].map(id => get(id).textContent)
    };
  }

  window.easyPlay = { render, idea };
})();
