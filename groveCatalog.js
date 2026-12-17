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
  const levels = [{
    id: 'winter-wildlife', version: 1, view: 'discovery', title: 'Winter Wildlife Discovery',
    skillId: 'nature', mapIds: ['amor-grove', 'river-village'], seasons: ['winter'],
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
  }];

  const byId = Object.fromEntries(activities.map(activity => [activity.id, activity]));
  window.groveCatalog = { originalQuests, quests, groups, guides, levels, villageText, activities, byId, starter, keepsake, winterRecord };
})();
