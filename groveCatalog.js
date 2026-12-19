(() => {
  function sheet(title, ref, filename) {
    return { title, ref, file: 'printables/amor-grove/' + filename + '.pdf' };
  }

  const starter = sheet('Print for Amor’s Grove', 'Pine Cone Protection Charms and The Lavender Wand · 2 pages', 'starter-crafts');
  const keepsake = sheet('Our First Winter Story', 'Starter p. 8', 'family-keepsake');
  const winterRecord = sheet('Our winter field record', 'Pack 2A · PDF p. 10 · binder folio 20', 'winter-field-record');
  const fieldKit = sheet('Winter Wildlife Discovery Pack', 'Listening Creek · 12 pages · US Letter', 'winter-wildlife-discovery');

  function landmark(id, name, icon, x, y, title) {
    return { id, name, icon, x, y, title };
  }

  const activities = [
    {
      id: 'pine-cone', title: 'Paint a pine cone', icon: '🌲',
      invitation: 'My tree has a branch for a family wish. Will you paint a pine cone for it? Pick a color or a symbol. What would you like your charm to remind us of?',
      materials: ['A clean, dry pine cone', 'Washable paint and a brush', 'Paper for drips', 'Optional string or ribbon for hanging'],
      parentTip: 'Brush off the cone first. One child can pick the color, another can paint a mark, and another can name the wish. The sheet has space for the wish and a picture.',
      pages: [sheet('Pine Cone Protection Charms', 'Starter p. 5', 'pine-cone-charms')],
      landmark: landmark('wish-tree-charm', 'Wish tree charm', '🎀', 24, 42, 'A painted pine cone hangs from the wish tree.'),
      firstReward: 'Your wish has a place in my tree! You earned one magic gem.',
      repeatReward: 'Another wish for my tree! You earned one magic gem.'
    },
    {
      id: 'flower-wand', title: 'Make a flower wand', icon: '🪄',
      invitation: 'My wand shop is waiting for its first wand. Will you make one? I like lavender, but you get to choose the flower. What magic shall we imagine it can do?',
      materials: ['A fallen stick', 'Lavender, another flower, or a paper flower', 'Ribbon, yarn, or twine'],
      parentTip: 'Lay the flower alongside the stick and help wrap it. One child can choose the flower, one can arrange it, and one can invent its magic. Name the wand or give it a wave.',
      pages: [sheet('The Lavender Wand', 'Starter p. 6', 'lavender-wand')],
      landmark: landmark('wand-shop', 'Wand shop', '🏪', 76, 66, 'The wand shop opens.'),
      firstReward: 'You made a wand! You earned one magic gem. Look, the wand shop is open!',
      repeatReward: 'Another wand for the grove! You earned one magic gem.'
    },
    {
      id: 'winter-walk', title: 'Take a winter nature walk', icon: '🥾',
      invitation: 'What sign of winter can you find for my grove?',
      materials: ['A spot to look outside', 'Optional pencil for field notes'],
      parentTip: 'A short look outside counts. Green grass, muddy ground, or a shadow can start a conversation. The scavenger hunt gives you things to notice, and the field notes have room to draw a find.',
      pages: [sheet('Winter on the Central Coast', 'Starter p. 4 · scavenger hunt', 'winter-walk'), sheet('Our First Winter Walk', 'Starter p. 7 · field notes', 'field-notes'), fieldKit],
      landmark: landmark('creek-field-sign', 'Creek field sign', '🪧', 51, 55, 'A field sign appears beside the creek.'),
      firstReward: 'You found a sign of winter! Let’s put a field sign by my creek.',
      repeatReward: 'What a good eye you have for winter. Thank you for looking again!'
    },
    {
      id: 'listen', title: 'Listen for near and far sounds', icon: '👂',
      invitation: 'Will you listen with me? Point to a sound close by. Can you hear one farther away?',
      materials: ['A place by a window or outdoors'],
      parentTip: 'Pause together and listen. Let each child point toward a sound before anyone names it. If you like, add the sounds to the listening map.',
      pages: [sheet('Where the sounds are', 'Pack 2B · PDF p. 10 · binder folio 30', 'sound-map')],
      landmark: landmark('listening-bench', 'Listening bench', '🪑', 10, 17, 'A listening bench appears in the grove.'),
      firstReward: 'You found faraway sounds and nearby ones! Here’s a bench where we can sit and listen.',
      repeatReward: 'What did our listening ears catch this time?'
    },
    {
      id: 'water-drop', title: 'Try a water-drop experiment', icon: '💧',
      invitation: 'I wonder where a drop of water goes. Will it do the same thing on these two papers?',
      materials: ['Water and a spoon or dropper', 'A paper towel', 'Wax paper', 'A tray or plate'],
      parentTip: 'Set both papers on the tray. Predict what will happen. Place one drop on each dry surface, then look together for a bead or a spreading patch.',
      pages: [sheet('Where will the drop go?', 'Pack 2B · PDF p. 6 · binder folio 26', 'water-drop')],
      landmark: landmark('creek-water-table', 'Creek water table', '🚰', 49, 82, 'A water table appears by the creek.'),
      firstReward: 'You watched those drops so closely! Our creek has its very own water table.',
      repeatReward: 'Another tiny experiment! What did your drop do this time?'
    },
    {
      id: 'art', title: 'Make art for the grove', icon: '🎨',
      invitation: 'What caught your eye today? Will you draw it for my grove?',
      materials: ['Paper or your field record', 'Something to draw with'],
      parentTip: 'A line, a color, or a whole scene can tell the story. Add the picture to a winter field record if you have one started.',
      pages: [winterRecord],
      landmark: landmark('gallery-picture', 'Gallery picture', '🖼️', 8, 59, 'The first picture hangs in the grove gallery.'),
      firstReward: 'Look! The first picture in my gallery is yours.',
      repeatReward: 'You made more art for my grove! Tell me about a part you like.'
    },
    {
      id: 'read', title: 'Read with Amor', icon: '📖',
      invitation: 'Everyone’s ears are perked up for a story. Bring me any book. Which part should we read together?',
      materials: ['Any book'],
      parentTip: 'Invite a child to turn the pages or tell you what is happening in a picture. Rereading the same book counts each time.',
      pages: [],
      landmark: landmark('reading-basket', 'Book basket', '📚', 32, 66, 'A book basket appears beneath the reading tree.'),
      firstReward: 'A story for my reading tree! I’ve set out a basket for our books.',
      repeatReward: 'I love hearing a story with you. Which part shall we remember?'
    },
    {
      id: 'kindness', title: 'Be kind to a friend', icon: '💗',
      invitation: 'Can you do one kind thing for someone, or tell me what you already did?',
      materials: ['Just a kind idea or a memory'],
      parentTip: 'Holding a door, sharing a toy, or listening to someone all count. Give the child a turn to name their own idea.',
      pages: [],
      landmark: landmark('friendship-lantern', 'Friendship lantern', '🏮', 51, 28, 'Amor’s friendship lantern lights up.'),
      firstReward: 'Your kindness made my friendship lantern glow!',
      repeatReward: 'Thank you for sharing another kind thing with me.'
    },
    {
      id: 'clean-up', title: 'Help clean up', icon: '🧹',
      invitation: 'My friends are coming over! Can you put a few things away to make a cozy spot?',
      materials: ['One small spot to tidy'],
      parentTip: 'Choose a job with a visible finish, such as returning a few blocks to their box. Let the children decide when their spot feels cozy.',
      pages: [],
      landmark: landmark('cottage-windows', 'Cottage windows', '🏡', 72, 29, 'The windows in Amor’s cottage shine.'),
      firstReward: 'What a cozy spot! Look how the windows in my cottage shine.',
      repeatReward: 'That little place feels cozy again. Thank you for helping!'
    },
    {
      id: 'new-food', title: 'Try a new food', icon: '🍎',
      invitation: 'What would you like to taste with me?',
      materials: ['A food the family chooses'],
      parentTip: 'Let the child choose their own taste and describe it in their own words.',
      pages: [],
      landmark: landmark('tasting-bowl', 'Tasting bowl', '🥣', 89, 34, 'A tasting bowl appears in the kitchen.'),
      firstReward: 'Our kitchen has a tasting bowl! What did you notice about your food?',
      repeatReward: 'Another taste to remember! How would you describe it?'
    },
    {
      id: 'bake', title: 'Bake something', icon: '🥄',
      invitation: 'What could we bake together for our table?',
      materials: ['A family recipe and its ingredients', 'The tools your recipe needs'],
      parentTip: 'Let a child scoop, stir, or help shape the dough. A grown-up can handle the oven.',
      pages: [],
      landmark: landmark('bread-basket', 'Bread basket', '🥖', 93, 60, 'A bread basket appears in the kitchen.'),
      firstReward: 'It smells lovely! There’s a bread basket on my table now.',
      repeatReward: 'Something else for our table! What did you help bake today?'
    },
    {
      id: 'build', title: 'Build something', icon: '🧱',
      invitation: 'A little mouse is looking for a snug spot. Can you build a shelter with LEGO, blocks or anything handy? Tell me what you made.',
      materials: ['LEGO, blocks, Magna-Tiles, a railroad, or another construction set'],
      parentTip: 'The children can build together or bring you something they already made. Ask them to show you one part of it.',
      pages: [],
      landmark: landmark('clearing-workshop', 'Clearing workshop', '🛖', 11, 86, 'A workshop appears in the clearing.'),
      firstReward: 'You built something in my clearing! Now we have a workshop.',
      repeatReward: 'Something new from our builders! Show me how it works.'
    },
    {
      id: 'learn', title: 'Learn something new', icon: '🔍',
      invitation: 'My discovery book has a blank page. Show or tell me one thing you figured out today.',
      materials: ['A discovery to share'],
      parentTip: 'Invite a demonstration, a gesture, or a few words. A small discovery counts.',
      pages: [],
      landmark: landmark('discovery-book', 'Discovery book', '📖', 30, 91, 'A discovery book opens in the grove.'),
      firstReward: 'A discovery! My book has opened for what you learned.',
      repeatReward: 'One more discovery for my book. Thank you for teaching me!'
    },
    {
      id: 'celebrate', title: 'Celebrate a holiday', icon: '🎉',
      invitation: 'What does your family do for this occasion? Pick one tradition to share.',
      materials: ['Anything your family uses for its tradition'],
      parentTip: 'A song, a family saying, or a favorite holiday custom can be the whole activity.',
      pages: [],
      landmark: landmark('celebration-lantern', 'Celebration lantern', '🕯️', 67, 90, 'A celebration lantern appears.'),
      firstReward: 'Thank you for sharing your tradition! I’ve hung a celebration lantern.',
      repeatReward: 'What a lovely way to celebrate together!'
    },
    {
      id: 'custom', title: 'Do your own', icon: '✨',
      invitation: 'What would you like to do for my grove?',
      materials: ['Whatever your idea calls for'],
      parentTip: 'Follow the children’s idea. You can name it now, add a name when you come back, or leave it untitled.',
      pages: [],
      landmark: landmark('family-star', 'Family star', '🌟', 89, 86, 'A family star appears in the grove.'),
      firstReward: 'That idea was yours! Look at the family star you brought to my grove.',
      repeatReward: 'Another idea all your own! Thank you for sharing it with me.'
    }
  ];

  // Browse the same activity records without changing their map stops or save IDs.
  const groups = [
    { id: 'art-stories', title: 'Art & Stories', hint: 'Reading and drawing', ids: ['read', 'art'] },
    { id: 'nature', title: 'Nature', hint: 'Walks and listening', ids: ['winter-walk', 'listen'] },
    { id: 'magic', title: 'Magic', hint: 'Wands and experiments', ids: ['flower-wand', 'water-drop'] },
    { id: 'holiday', title: 'Holiday & Traditions', hint: 'Family celebrations', ids: ['celebrate'] },
    { id: 'imagination', title: 'Imagination', hint: 'Invent a task or share a discovery', ids: ['custom', 'learn'] },
    { id: 'make-magic', title: 'Make & Magic', hint: 'LEGO, blocks and crafts', ids: ['build', 'pine-cone'] },
    { id: 'help-house', title: 'Help & House', hint: 'Cleaning and kindness', ids: ['clean-up', 'kindness'] },
    { id: 'bake-eat', title: 'Bake & Eat', hint: 'Cooking and tasting', ids: ['bake', 'new-food'] }
  ];

  // Guided ways to play existing cards. The linked activity supplies the
  // materials, printable, qualifying action and single confirmation.
  const guides = [
    {
      activityId: 'listen', title: 'Draw a sound map', hint: 'A quiet game by a window',
      steps: [
        'Draw a dot for where you are. Sit together until you hear something.',
        'Point toward the sound. Draw a mark on that side of the dot. Is it near or far?',
        'Trade places and listen again. Can someone follow your marks to find a sound?'
      ]
    },
    {
      activityId: 'water-drop', title: 'The mystery of the missing drop', hint: 'Two papers, a spoon and a little water',
      steps: [
        'Set the two papers side by side. Which one do you think will hold a round drop?',
        'Put a single drop on each paper. Watch the edges and describe the shapes you see.',
        'Gently tilt the tray together. Did either drop move? Draw or tell what happened.'
      ]
    },
    {
      activityId: 'pine-cone', title: 'A wish in every scale', hint: 'A pine cone charm for your family',
      steps: [
        'Pick a family wish and invent a tiny symbol for it. A dot or a stripe works.',
        'Paint one scale at a time. Each player can add a color, a mark or a wish.',
        'Choose a place for the dry charm and tell someone what its colors mean.'
      ]
    }
  ];

  // Published v1 saves identify a quest only by past adventures. Keep these
  // definitions in release order, even when the playable catalog changes.
  const originalQuests = [
    {
      id: 'cozy-clearing', version: 1, mapId: 'amor-grove', goal: 10,
      title: 'A Cozy Clearing',
      intro: 'My little friends need a cozy place to sleep. Can we build them a shelter and tuck them in with a story?',
      ending: 'Listen! The clearing is full of tiny snores. You gave everyone a safe, warm place to dream.',
      tasks: ['kindness', 'read', 'clean-up', 'listen', 'art', 'build']
    },
    {
      id: 'winter-parade', version: 1, mapId: 'amor-grove', goal: 10,
      title: 'The Winter Parade',
      intro: 'The first frost is here! Will you help me gather winter wonders for a parade through the grove?',
      ending: 'The parade winds past the creek, waving your pictures in the air. What a way to welcome winter!',
      tasks: ['kindness', 'read', 'clean-up', 'winter-walk', 'art', 'learn']
    }
  ];
  for (const story of originalQuests) {
    Object.freeze(story.tasks);
    Object.freeze(story);
  }
  Object.freeze(originalQuests);
  const quests = originalQuests.map(story => ({ ...story, tasks: [...story.tasks] }));
  quests.push({
    id: 'river-lanterns', version: 1, mapId: 'river-village', goal: 10,
    title: 'Lanterns on the River',
    intro: 'Can we make a trail of light for our friends? Let’s build a little lantern stand and draw a sign to guide them home.',
    ending: 'One light, then two, then a whole river of stars! Our friends followed your signs all the way home.',
    tasks: ['kindness', 'read', 'clean-up', 'listen', 'art', 'build']
  });

  quests.push({
    id: 'village-market', version: 1, mapId: 'river-village', goal: 10,
    title: 'Market Day',
    intro: 'Can you help us make a stall and draw a sign for the market?',
    ending: 'Your sign brings everyone together in the square.',
    tasks: ['kindness', 'winter-walk', 'art', 'learn', 'build', 'clean-up']
  });

  // Same actions and discoveries, with invitations that fit the second map.
  const villageText = {
    'pine-cone': { invitation: 'Will you paint a pine cone for the village? Choose a color or a symbol for your family wish.' },
    'winter-walk': { invitation: 'What sign of winter can you find outside today?' },
    art: { title: 'Make art for the village', invitation: 'Could you draw a sign that helps a friend find the river?' },
    build: { invitation: 'Could you build a stand for a tiny pretend lantern? Show me how to make it stand tall.' },
    custom: { invitation: 'What would you like to do for the village?' }
  };

  // Tile numbers refer to the drawings on the printed cards. Only the stable IDs are saved.
  function card(id, group, title, hint, tile) {
    return { id, group, title, hint, tile };
  }
  function challenge(id, title, cardId, prompt, activityId = 'winter-walk') {
    return { id, title, cardId, prompt, activityId };
  }
  const winterWildlife = {
    id: 'winter-wildlife', version: 1, view: 'discovery', title: 'Winter Wildlife Discovery',
    guideId: 'local-wildlife', skillId: 'nature', mapIds: ['amor-grove', 'river-village'], seasons: ['winter'],
    invitation: 'Can you find a clue about who lives near us? Even a rustle in the leaves is a good mystery.',
    sheet: fieldKit, art: 'grove/winter-wildlife.webp',
    actions: ['winter-walk', 'listen'],
    actionLabels: { 'winter-walk': 'We looked for winter clues', listen: 'We listened for sounds' },
    challenges: [
      challenge('quiet-owl', 'Quiet Owl', 'great-horned-owl', 'Listen for 20 seconds. Point to a sound nearby, then one far away. A quiet moment counts too.', 'listen'),
      challenge('bird-detective', 'Bird Detective', 'black-phoebe', 'Look for a bird from a window or path. What color is it? If the birds are hiding, point to a good perch.'),
      challenge('acorn-pantry', 'Acorn Pantry', 'acorn', 'Look under an oak or up at its trunk. Can you spot an acorn cap, a leaf or a little hole? Leave it there.'),
      challenge('winter-colors', 'Winter Color Hunt', 'toyon', 'Point to three winter colors. Try a green leaf, a red berry or brown bark. One color is plenty for little explorers.'),
      challenge('tiny-tracks', 'Tiny Tracks', 'footprints', 'From the path, look for tiny prints, a chewed leaf or a shiny trail. Draw a shape in the air. Who might have left it?'),
      challenge('creek-watch', 'Creek Watch', 'creek', 'Look at rain on a window or a puddle from dry ground. Is the water still or moving? A rain picture works too.'),
      challenge('same-spot', 'Same Spot, New Day', 'live-oak', 'Look again at a familiar tree or patch of grass. What changed since last time? What stayed the same?'),
      challenge('make-a-mystery', 'Make a Mystery Card', 'mystery', 'Choose a clue you can’t name. Describe it to a grown-up or draw it. What would you like to know?')
    ],
    cards: [
      card('black-phoebe', 'Birds', 'Black Phoebe', 'Look for a dark head, a white belly and a tail that bobs. Does it fly back to the same perch?', 1),
      card('junco', 'Birds', 'Dark-eyed Junco', 'Look for a tiny hop on the ground or white flashes at the edges of a tail.', 2),
      card('scrub-jay', 'Birds', 'California Scrub-Jay', 'Look for blue wings, a gray back and a long tail. Is it carrying something?', 3),
      card('hummingbird', 'Birds', 'Anna’s Hummingbird', 'Can you spot a tiny bird hovering or hear a buzz near flowers?', 4),
      card('towhee', 'Birds', 'California Towhee', 'Watch for a brown bird scratching under a bush. Can you hear a sharp chip?', 5),
      card('woodpecker', 'Birds', 'Acorn Woodpecker', 'Look for a bright red cap or a tree trunk dotted with little holes.', 6),
      card('great-horned-owl', 'Birds', 'Great Horned Owl', 'Listen for soft hoots. What else can you hear? Let the owl stay where it is.', 7),
      card('live-oak', 'Plants', 'Coast Live Oak', 'Compare a leafy tree with bare branches nearby. Can you spot dark, cupped leaves?', 8),
      card('acorn', 'Plants', 'Acorn', 'Look for a nut with a tiny scaly cap. How many empty caps can you count?', 9),
      card('toyon', 'Plants', 'Toyon or winter berries', 'Find a cluster of red berries with your eyes. Many plants have red berries. Never taste them.', 10),
      card('poppy', 'Plants', 'California Poppy', 'Look for feathery leaves. An orange cup in winter would be a surprise!', 11),
      card('grass', 'Plants', 'Fresh green grass', 'Can you find two shades of green among dry stems?', 12),
      card('ground-squirrel', 'Animals', 'California Ground Squirrel', 'Watch from far away for a mottled gray coat. A hole alone is a mystery.', 13),
      card('snail', 'Animals', 'Snail or slug', 'Look for a shiny trail. Can you see a spiral shell?', 14),
      card('footprints', 'Clues', 'Mystery footprints', 'Can you see dots, pads or a trail of little marks? Imagine the next step.', 15),
      card('creek', 'Clues', 'Muddy creek', 'Look from dry ground for ripples, muddy water or a puddle left by rain.', 16),
      card('tree-squirrel', 'Animals', 'Tree squirrel', 'Look for a long bushy tail. Does it climb or run along the ground?', 17),
      card('monarch', 'Animals', 'Monarch butterfly', 'Look for orange wings with dark lines and white spots. Watch quietly from the trail.', 18),
      card('mystery', 'Clues', 'Mystery clue', 'A shadow, a strange sound, a quiet moment… What did you notice? A name is optional.')
    ]
  };

  // A smaller outing can use the very same field cards, map actions and family notebook.
  const windowCards = ['hummingbird', 'scrub-jay', 'live-oak', 'grass', 'snail', 'monarch', 'mystery'];
  const levels = [winterWildlife, {
    id: 'window-wildlife', version: 1, view: 'discovery', title: 'Window Wildlife',
    guideId: winterWildlife.guideId, skillId: 'nature', mapIds: ['amor-grove', 'river-village'],
    seasons: ['spring', 'summer', 'autumn'],
    invitation: 'Let’s pick a tiny patch of the world outside our window. What can we see or hear in the time it takes to count to ten?',
    art: winterWildlife.art, actions: ['winter-walk', 'listen'],
    actionLabels: { 'winter-walk': 'We looked for signs of nature', listen: 'We listened for sounds' },
    featured: { spring: 'flower-watch', summer: 'shadow-dance', autumn: 'leaf-shapes' },
    challenges: [
      challenge('flower-watch', 'A tiny visitor', 'hummingbird', 'Find a flower, a bud or a branch. Watch for ten counts. Who came to visit? If nobody came, pretend to be a hummingbird.'),
      challenge('bird-echo', 'Echo a bird', 'scrub-jay', 'Listen for a bird. Tap the rhythm of its call on your knee. If the birds are quiet, try another sound you hear.', 'listen'),
      challenge('leaf-shapes', 'Leaf twins', 'live-oak', 'Trace a leaf in the air. Can you spot another leaf with the same shape? Try a blade of grass or a twig, too.'),
      challenge('shadow-dance', 'Shadow dance', 'mystery', 'Look for a shadow. Does it wiggle or stay still? If clouds hide the shadows, copy the way a branch or a cloud moves.')
    ],
    cards: winterWildlife.cards.filter(item => windowCards.includes(item.id))
  }];

  // Different doors can share a collection. A project's action determines task credit.
  function collection(id, title, icon, hint, skillIds, projects) {
    return { id, title, icon, hint, view: 'project', version: 1, mapIds: ['amor-grove', 'river-village'], skillIds, projects };
  }
  const step = (id, text) => ({ id, text });
  const bricks = {
    activityId: 'build',
    adult: 'Choose bricks that match the age on the box. Keep small pieces away from children under three.',
  };
  const windowArt = {
    activityId: 'art', time: '10–15 min',
    supplies: 'Tissue paper, two squares of clear sticky film and removable tape.',
    adult: 'Cut and peel the film, help seal the edges and put the picture on a reachable window.',
  };
  const beginArt = step('peel', 'Lay one square sticky side up. Tear a few tissue scraps and leave a clear border all around.');
  const sealArt = step('seal', 'Smooth the second square over your picture, sticky side down. Tape it to a window and look at the colors.');

  levels.push(
    collection('lego-workshop', 'LEGO Workshop', '🧱', 'Build an owl, a caravan, a shelter or a bridge.', ['make-magic'], [
      {
        ...bricks, id: 'listening-creek-owl', title: 'Listening Creek Owl', icon: '🦉', time: '10–15 min', diagrams: [0, 1, 2, 3, 4],
        invitation: 'Who’s listening by the creek? Build a lookout who can guess a sound with eyes closed.',
        supplies: 'A handful of bricks and a flat base. Use two matching pieces for eyes or draw a face with paper and pencil.',
        sheet: sheet('Listening Creek Owl', 'Grove Brick Adventures · Vol. 1 · Free build · 1 page', 'listening-creek-owl'),
        steps: [
          step('feet', 'Set two feet wide apart on the base. Connect them with one brick across the top.'),
          step('belly', 'Stack a broad belly over the feet. Overlap the joins and leave a ledge on each side.'),
          step('wings', 'Build a wing on each ledge, level with the belly. Try a pattern for the feathers.'),
          step('face', 'Bridge the wings with a wide brick. Make two matching eyes and a beak, or fold a paper face over the front.'),
          step('listen', 'Perch Owl by a pretend creek. One player makes a secret sound. Can the other guess it?')
        ],
        outcome: 'Owl settles by the creek and listens for your secret sound.',
        repeat: 'Another hoot echoes along the creek. What sound will Owl try next?'
      },
      {
        ...bricks, id: 'traveling-caravan', title: 'The Witch’s Traveling Caravan', icon: '🛞', time: '30–45 min', diagrams: [5, 6, 7, 8, 9, 10],
        invitation: 'Pickles the cat witch has drawn a hundred maps. Can you build a traveling home for the next journey?',
        supplies: 'Bricks, wide plates, four wheels or round bricks, a pretend ruby, paper and a pencil.',
        adult: bricks.adult + ' Help fit the wheels and lift off the roof.',
        sheet: sheet('The Witch’s Traveling Caravan', 'Grove Brick Adventures · Vol. 4 · Free build · 1 page', 'traveling-caravan'),
        steps: [
          step('wagon', 'Build a long, flat wagon. Fit a pair of wheels near each end or use four round bricks as pretend wheels.'),
          step('walls', 'Build short walls along the sides and back. Stagger the joins. Leave room for a doorway and a little porch.'),
          step('shelf', 'Stack a narrow shelf inside. Add bright potion bottles and a round cauldron. What makes it bubble?'),
          step('ruby', 'Hide a pretend ruby between two low supports. Rest a flat bed on top. Can Pickles lift it to find the ruby?'),
          step('roof', 'Build a striped roof on a wide plate. Rest it across the walls so you can lift it off to play.'),
          step('map', 'Add flowers to the porch. Take a test trip, then draw Pickles’s 101st map. Where did the wagon stop?')
        ],
        outcome: 'Map 101 is ready! Pickles tucks it beneath the striped roof.',
        repeat: 'The caravan takes a new road. Pickles marks your next stop with a ruby star.'
      },
      {
        ...bricks, id: 'mouse-shelter', title: 'A shelter for Mouse', icon: '🐭', time: '5–10 min', diagrams: [11, 12, 13, 14],
        invitation: 'Rain is pattering on the leaves. Can Mouse squeeze into a dry little home?',
        supplies: 'Bricks, a wide plate or long bricks, a flat surface, paper and a pencil.',
        sheet: sheet('A shelter for Mouse', 'Grove building card · 1 page', 'mouse-shelter'),
        steps: [
          step('mouse', 'Fold the paper into a tiny tent. Draw a nose for Mouse and stand it up with space all around.'),
          step('walls', 'Build two side walls and a back wall around Mouse. Keep the front open.'),
          step('roof', 'Add a row across the joins, leaving the doorway clear. Bridge the walls with a wide plate or long bricks.'),
          step('test', 'Slide Mouse inside. Widen the doorway or lift the roof if needed. How does Mouse stay dry?')
        ],
        outcome: 'Mouse curls up under your roof, warm and dry.',
        repeat: 'Mouse has a new hiding place. Who might visit when the rain stops?'
      },
      {
        ...bricks, id: 'moat-bridge', title: 'The dragon’s moat bridge', icon: '🐉', time: '20–30 min', diagrams: [15, 16, 17, 18, 19],
        invitation: 'A friendly dragon is expecting a guest. Can you make a path over the moat?',
        supplies: 'Bricks, long plates, a strip of blue paper, a paper scrap and a pencil.',
        sheet: sheet('The dragon’s moat bridge', 'Grove building card · 1 page', 'moat-bridge'),
        steps: [
          step('moat', 'Lay out a paper moat. Make it narrow enough for a plate to reach past both edges.'),
          step('banks', 'Build a sturdy bank on each side. Check that the tops are the same height.'),
          step('span', 'Rest the long plates securely on both banks. Add a support in the middle if they dip.'),
          step('rails', 'Lock the joins with another layer. Build low rails and leave a clear path between them.'),
          step('cross', 'Fold a paper tent and draw a traveler. Walk it across. Fix any wobble, then invent a greeting for the dragon.')
        ],
        outcome: 'The first guest crosses your bridge. The dragon bows.',
        repeat: 'More footsteps on the bridge! Who remembered the dragon’s greeting?'
      }
    ]),
    collection('suncatchers', 'Suncatchers', '☀️', 'Turn torn tissue into a window picture.', ['make-magic'], [
      {
        ...windowArt, id: 'winter-sun', title: 'Winter sun', icon: '🌞',
        invitation: 'Can you tuck a patch of morning light into the window?',
        steps: [beginArt, step('sun', 'Make a yellow circle in the middle. Add orange strips like rays, leaving little gaps for the light.'),
          step('mix', 'Overlap one ray with red tissue. Which color do you see where they meet?'), sealArt],
        outcome: 'A small sun shines through your window, even on a cloudy day.',
        repeat: 'The winter sun has a new set of rays. Which one glows brightest?'
      },
      {
        ...windowArt, id: 'rain-drop', title: 'A drop of rain', icon: '💧',
        invitation: 'The hills are waiting for rain. How many blues fit into one drop?',
        steps: [beginArt, step('drop', 'Make a wide blue curve at the bottom. Bring the sides together in a point at the top.'),
          step('shine', 'Fill the middle with blue and purple scraps. Leave a tiny clear patch for a sparkle.'), sealArt],
        outcome: 'Your bright drop brings the first rain to the paper hills.',
        repeat: 'Another drop joins the shower. Tap a raindrop rhythm together.'
      },
      {
        ...windowArt, id: 'green-hills', title: 'Hills after rain', icon: '⛰️',
        invitation: 'A green hill is peeking over another. Which one is farther away?',
        steps: [beginArt, step('hills', 'Tear a tall green hill and a low one. Layer the low hill over the foot of the tall one.'),
          step('trail', 'Lay a winding trail of pale scraps up the hill. Choose a color for the sky.'), sealArt],
        outcome: 'Your green hills have a trail all the way to the sky.',
        repeat: 'A second path winds through the hills. Where do the trails meet?'
      }
    ]),
    collection('holiday-crafts', 'Holiday Crafts', '🏮', 'Make a paper lantern or link a chain of wishes.', ['make-magic', 'holiday'], [
      {
        id: 'paper-lantern', title: 'Paper lantern', icon: '🏮', activityId: 'art', time: '10–15 min',
        invitation: 'A little paper lantern can welcome a friend home. What will you draw on yours?',
        supplies: 'A rectangle of paper, crayons and tape.',
        adult: 'Help with the folds and tape. Keep the lantern empty and unlit.',
        steps: [
          step('fold', 'Fold the paper in half, short sides together. Fold it in half again the same way, then open it flat.'),
          step('decorate', 'Draw a glowing window in each of the four panels. Who is waving from inside?'),
          step('stand', 'Bend along the creases and tape the two short edges together. Stand the square lantern on the table.'),
          step('welcome', 'Turn a window toward a friend and say your welcome. Imagine the light shining out.')
        ],
        outcome: 'Your lantern lights a pretend path home. A friend waves from the window.',
        repeat: 'Another window glows along the path. Who will you welcome this time?'
      },
      {
        id: 'wish-chain', title: 'Wish chain', icon: '🔗', activityId: 'art', time: '5–10 min',
        invitation: 'What if we could hold three family wishes in one hand?',
        supplies: 'Three paper strips, crayons and tape.',
        adult: 'Prepare the strips and help close each loop. Keep the chain on the table.',
        steps: [
          step('draw', 'Draw one wish on each strip. A color or a tiny mark works too.'),
          step('loop', 'Curl the first strip into a loop, picture facing out. Overlap and tape the ends.'),
          step('link', 'Slip the next strip through the loop before taping it closed. Repeat with the last strip.'),
          step('share', 'Lay out the chain. Point to a wish to share or keep it a mystery.')
        ],
        outcome: 'Three wishes sit side by side, held together by your paper loops.',
        repeat: 'A new wish joins the chain. Which color will you choose next?'
      }
    ]),
    collection('family-traditions', 'Family Traditions', '✨', 'Make a small moment your own, from a welcome wave to a bedtime story.', ['holiday'], [
      {
        id: 'winter-song', title: 'A song for the lights', icon: '🎶', activityId: 'celebrate', time: '2–5 min',
        invitation: 'Choose a song your family enjoys or invent a tune for the first lights of the evening.',
        supplies: 'Your voices or hands and a light you can see or imagine.',
        adult: 'Offer to hum first. Listening or tapping along counts too.',
        steps: [step('light', 'Pick a light together. What sound might that light make?'),
          step('echo', 'Hum or tap a little tune. Take turns echoing it.'),
          step('keep', 'Choose a moment when you might try your light song again.')],
        outcome: 'Your family has a little tune for the evening lights.',
        repeat: 'The lights have a new verse. Who heard the quietest note?'
      },
      {
        id: 'thank-you-tree', title: 'The thank-you tree', icon: '🌳', activityId: 'celebrate', time: '5–10 min',
        invitation: 'Grow a family tree of tiny thank-yous, one leaf at a time.',
        supplies: 'Paper and crayons, or draw the tree in the air.',
        adult: 'Start with a small kindness you remember. Anyone can pass or point.',
        sheet: keepsake,
        steps: [step('tree', 'Draw a trunk and give each player a branch.'),
          step('leaves', 'For each kindness you remember, add a leaf. Tell its story if you like.'),
          step('repeat', 'Choose a time to add a leaf together again. A rainy afternoon could work.')],
        outcome: 'A new leaf grows for each kindness you remembered together.',
        repeat: 'The thank-you tree grows another branch of family stories.'
      },
      {
        id: 'new-year-wish', title: 'A wish for the year', icon: '🌠', activityId: 'celebrate', time: '3–5 min',
        invitation: 'Imagine opening a door to a new year. What would you love to do together?',
        supplies: 'An imaginary door and a moment together.',
        adult: 'Invite a wish of any size. Make room for quiet wishes too.',
        steps: [step('knock', 'Knock three times in the air. Pretend to turn a big key.'),
          step('wish', 'Step or reach through your doorway. Say, point to or imagine one family wish.'),
          step('first', 'Choose one small thing you can do together to start the year.')],
        outcome: 'A family wish travels through the doorway with you.',
        repeat: 'Your door swings open again. What might be waiting on the other side?'
      },
      {
        id: 'welcome-wave', title: 'Our welcome wave', icon: '👋', activityId: 'celebrate', time: '2–5 min',
        invitation: 'Mouse has both paws full. Can we make a hello that works without a hug?',
        supplies: 'A real or imaginary doorway.',
        adult: 'Try a nod or a smile. Let the person arriving choose how to answer.',
        steps: [step('arrive', 'Pretend one of you has just come home carrying a great big pumpkin.'),
          step('greet', 'Invent a little greeting together. Try a double nod, a slow wave or a wiggle of the eyebrows.'),
          step('swap', 'Trade places and try it again. Pick a hello for the next time you meet.')],
        outcome: 'Mouse made it through the door with the pumpkin and a brand-new hello.',
        repeat: 'Someone remembered the family hello! How would Mouse answer it?'
      },
      {
        id: 'rain-parade', title: 'First drops parade', icon: '☔', activityId: 'celebrate', time: '2–5 min',
        invitation: 'The first raindrop has landed. Can we make a whole storm march across our knees?',
        supplies: 'Your hands and a rainy day, real or imagined.',
        adult: 'Stay seated. Keep the taps soft or make silent raindrops in the air.',
        steps: [step('drop', 'Tap one fingertip on your knee. Listen for someone to tap back.'),
          step('shower', 'Add more fingers as the rain gets heavier. Let one player guide the shower.'),
          step('sun', 'Open both hands like the sun and let the rain stop. Save that signal for the next shower.')],
        outcome: 'Your little rain parade ended just in time for sunshine.',
        repeat: 'The rain came back. Who brought out the sun this time?'
      },
      {
        id: 'birthday-chair', title: 'The birthday chair', icon: '👑', activityId: 'celebrate', time: '2–5 min',
        invitation: 'An invisible crown is floating over a chair. Whose birthday shall we celebrate, real or pretend?',
        supplies: 'A favorite seat and an imaginary crown.',
        adult: 'A toy or an imaginary guest can take the spotlight. Keep everyone seated.',
        steps: [step('guest', 'Choose your birthday guest. Imagine a crown made of something they love.'),
          step('honor', 'Tell the guest one thing that makes playing with them fun. You can act it out instead.'),
          step('choose', 'Let the guest or their helper choose a game or song for everyone. Save a seat for the next birthday.')],
        outcome: 'The birthday guest chose how to celebrate. What was their crown made of?',
        repeat: 'The crown found a new head. What did this guest choose?'
      },
      {
        id: 'table-spark', title: 'A spark at supper', icon: '⭐', activityId: 'celebrate', time: '2–5 min',
        invitation: 'Before supper, let’s put one tiny moment from our day on an imaginary plate.',
        supplies: 'A moment together before a meal.',
        adult: 'Start with something ordinary, like a funny cloud. A quiet day or a pass is fine.',
        steps: [step('find', 'Think of one thing you noticed today. Can you show its shape with your hands?'),
          step('share', 'Tell the story or give a clue. Let the others imagine what you saw.'),
          step('close', 'Touch your fingertips together into a little star. Use that sign to open a story at another meal.')],
        outcome: 'A tiny piece of your day made it all the way to the table.',
        repeat: 'Another supper, another spark. Did anyone else notice the same thing?'
      },
      {
        id: 'story-relay', title: 'Pass the bedtime tale', icon: '📖', activityId: 'celebrate', time: '5–10 min',
        invitation: 'A dragon’s tail is poking out of our bedtime book. What happens when we turn the page?',
        supplies: 'An imaginary book and a cozy spot.',
        adult: 'Offer two choices if someone gets stuck. A sound or a gesture can be a whole page.',
        steps: [step('begin', 'Open the invisible book. Start with “Once, a sleepy dragon lost its pillow…”'),
          step('pass', 'Pass the book around. Each person adds one line or sound to help the dragon.'),
          step('bookmark', 'Give the dragon a cozy place to sleep. Choose one thing from the tale to bring back tomorrow.')],
        outcome: 'Your dragon is asleep. Which part of the tale will wake up tomorrow?',
        repeat: 'An old friend came back for another page. What surprised you this time?'
      },
      {
        id: 'tiny-cheer', title: 'The tiniest cheer', icon: '🏆', activityId: 'celebrate', time: '2–5 min',
        invitation: 'Someone tried something tricky today. Can we make a cheer small enough to fit in a pocket?',
        supplies: 'An effort you noticed, big or small.',
        adult: 'Name the effort, like trying a zipper again. Ask before cheering and let the person choose a quiet version.',
        steps: [step('notice', 'Remember one thing someone kept trying. What did they do?'),
          step('invent', 'Ask how to cheer. Try a tiny finger wiggle or whisper “You tried it!”'),
          step('pocket', 'Tuck the cheer into an imaginary pocket. Pick a time you might need it again.')],
        outcome: 'You spotted a brave little try and made a cheer to match.',
        repeat: 'Out came the pocket cheer again. What did someone keep trying?'
      },
      {
        id: 'season-sign', title: 'Our season lookout', icon: '🌱', activityId: 'celebrate', time: '5–10 min',
        invitation: 'If the seasons left us a message, where would we find it? Let’s choose a family lookout.',
        supplies: 'A familiar view from a window, outdoors or in your memory.',
        adult: 'Choose a spot you can revisit easily. You can use a sound or a remembered view.',
        steps: [step('lookout', 'Choose one thing you know well, like a tree or a patch of sky. Give your lookout a name.'),
          step('sign', 'Notice one detail. Show a bare branch with your fingers or copy a sound you hear.'),
          step('return', 'Guess what might change. Choose when to check again, perhaps after the next windy day.')],
        outcome: 'Your lookout has a name and a first sign of the season.',
        repeat: 'Back at the lookout! What stayed the same, and what changed?'
      }
    ])
  );

  // Volumes organize the workshop without changing the identity of any saved project.
  if (window.brickAdventures) {
    const workshop = levels.find(level => level.id === 'lego-workshop');
    const originals = workshop.projects;
    const series = 'Grove Brick Adventures';
    workshop.hint = 'Explore 10 volumes of Grove Brick Adventures and two bonus builds.';
    workshop.book = sheet(series, 'All 10 volumes · 19 free builds · 20 pages · US Letter', 'grove-brick-adventures');
    workshop.projects = [];
    workshop.volumes = window.brickAdventures.map(({ number, title, filename, projects }) => {
      const id = String(number);
      const original = number === 1 ? 'listening-creek-owl' : number === 4 ? 'traveling-caravan' : null;
      const items = originals.filter(project => project.id === original);
      const count = items.length + projects.length;
      const name = series + ' Vol. ' + number + ' – ' + title;
      const pdf = sheet(name, 'Volume ' + number + ' · ' + count + (count === 1 ? ' page' : ' pages') + ' · US Letter', filename);
      const rows = Math.ceil(projects.reduce((sum, p) => sum + p.steps.length, 0) / 3);
      const art = { file: 'grove/' + filename + '.webp', columns: 3, rows };
      let tile = 0;
      for (const { help, ...project } of projects) {
        const page = items.length + 1;
        const ref = 'Volume ' + number + ' · Free build · Page ' + page + ' of ' + count;
        items.push({ ...bricks, ...project, adult: bricks.adult + ' ' + help,
          art, diagrams: project.steps.map(() => tile++), sheet: { ...pdf, ref, page } });
      }
      workshop.projects.push(...items.map(project => ({ ...project, volumeId: id })));
      return { id, title, sheet: pdf };
    });
    workshop.volumes.push({ id: 'bonus', title: 'Bonus builds' });
    for (const project of originals) {
      if (!workshop.projects.some(item => item.id === project.id)) workshop.projects.push({ ...project, volumeId: 'bonus' });
    }
  }

  const byId = Object.fromEntries(activities.map(activity => [activity.id, activity]));
  window.groveCatalog = { originalQuests, quests, groups, guides, levels, villageText, activities, byId, starter, keepsake, winterRecord };
})();
