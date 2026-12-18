// The four family chapters share the same trails, activity IDs and discoveries.
(() => {
  const chapters = {
    winter: {
      name: 'Winter', theme: 'Light & Wonder', months: 'Nov–Jan',
      memory: 'What made you light up on this winter visit?',
      picks: ['listen', 'kindness', 'read'],
      clue: 'Can you find a glint of light on a leaf, a window or the ground?',
      grove: 'Will you help me find little lights in the mist below Islay Hill?',
      village: 'A lantern glows across the river. Who could use a little kindness today?',
      clearing: ['The hills are turning green. Can we make a snug shelter and tell a story before the next rain?',
        'Listen to the rain on our roof! Everyone is tucked in, dreaming of green hills.'],
      parade: ['The Winter Parade', 'The lanterns are ready. Will you help me find winter colors for our parade?',
        'Our pictures dance above the green hills. Even the raindrops sparkle in our lantern light!'],
      river: ['Fog curls around the bridges. Can we build a lantern stand and draw signs to guide our friends home?',
        'One light, then two, then a whole river of stars! Our friends followed your signs home through the mist.'],
      market: ['A rainy morning at the market! Can you build a stall and find a winter color for its sign?',
        'The rain has stopped. Our bright signs lead everyone to a dry spot under the market roof.']
    },
    spring: {
      name: 'Spring', theme: 'Awakening & Growth', months: 'Feb–Apr',
      memory: 'Which little idea from our spring visit would you like to grow?',
      picks: ['winter-walk', 'art', 'listen'],
      clue: 'Can you find a tiny leaf, a bright flower or a new sound by a window?',
      grove: 'A little green shoot is peeking through the gate. What could help it grow?',
      village: 'The first flower stall is open. Can we make room for a tiny visitor?',
      clearing: ['A family of tiny visitors has arrived among the sprouts. Can we build a shelter and read them a story?',
        'A new leaf opens beside the shelter. Our tiny guests wake to a whole garden of stories!'],
      parade: ['The Blossom Parade', 'Help me spot spring colors and paint a banner for the blossom parade.',
        'Our banners flutter over the path. Even the smallest flower has a place in our parade!'],
      river: ['Can we make lights and signs to guide the flower sellers across both bridges at dusk?',
        'Every flower cart has crossed the bridge. Petals drift past the lanterns like tiny boats.'],
      market: ['Our seed sellers need a stall. Can you build one and draw a sign for the first sprouts?',
        'The last seed has a new home. What do you think will sprout first?']
    },
    summer: {
      name: 'Summer', theme: 'Sun & Adventure', months: 'May–Jul',
      memory: 'Who would you bring along on this summer adventure next time?',
      picks: ['water-drop', 'build', 'read'],
      clue: 'Look for a patch of shade. What shape does it make?',
      grove: 'The hills look golden today. Where could we make a shady hideaway?',
      village: 'A cool shadow stretches across the square. What shall we play in it?',
      clearing: ['The sun is high. Can we make a shady reading nook where our friends can rest?',
        'A soft breeze turns the last page. Everyone has a cool spot for a nap.'],
      parade: ['The Sunbeam Parade', 'Will you find shapes in the shadows and draw a sunny parade flag?',
        'The flags sail over the path. Our shadows have joined the parade!'],
      river: ['Our boats are out late this evening. Can you build a light and draw a sign for the way home?',
        'The last boat glides under the bridge. Your lights shimmer all the way to the dock.'],
      market: ['Can you build a shady stall and draw a sign for the summer fruit market?',
        'Everyone gathers under the awning. The first basket of peaches is ready to share.']
    },
    autumn: {
      name: 'Autumn', theme: 'Harvest & Mystery', months: 'Aug–Oct',
      memory: 'What tiny treasure or mystery do you remember from our autumn visit?',
      picks: ['learn', 'read', 'art'],
      clue: 'Find two different leaf shapes. Which one would make a good hiding place?',
      grove: 'A mysterious basket has appeared at the gate. Who might have left it?',
      village: 'There are little tracks around the harvest baskets. Who could have come to visit?',
      clearing: ['Our friends have been gathering treasures all day. Will you build a hideaway and tell a mystery story?',
        'A tiny nose peeks out from the basket. Our missing guest has found the perfect place to sleep.'],
      parade: ['The Harvest Parade', 'Will you hunt for leaf shapes and help me make a harvest parade banner?',
        'Leaf shapes twirl down the path. The harvest basket has a surprise for every friend.'],
      river: ['Something rustles on the far bank. Can we build a lantern post and draw a sign for our harvest guests?',
        'Tiny paws cross the bridge. Our mystery guests have brought apples for everyone!'],
      market: ['Who left the basket of apples? Build a stall and draw a clue to help find the grower.',
        'A little mouse recognizes your clue and wheels in another basket for the whole village.']
    }
  };

  const names = Object.keys(chapters);
  function calendar(date) {
    // November opens a Grimoire year. January finishes the same winter.
    const month = date.getMonth();
    const year = date.getFullYear() + Number(month >= 10);
    const keys = names.map(name => name + '-' + (name === 'winter' ? year - 1 : year));
    return { keys, current: keys[Math.floor(((month + 2) % 12) / 3)] };
  }

  function nameOf(key, fallback = 'winter') {
    const name = typeof key === 'string' && key.split('-')[0];
    return names.includes(name) ? name : fallback;
  }

  function label(key) {
    if (typeof key !== 'string' || !key) return '';
    const [name, year] = key.split('-');
    if (!names.includes(name) || !/^\d{4}$/.test(year)) return 'Earlier season';
    return chapters[name].name + ' ' + year + (name === 'winter' ? '–' + String(Number(year) + 1).slice(-2) : '');
  }

  // Only the presentation changes. The state module snapshots the resolved story on start.
  function story(definition, key) {
    if (!definition) return null;
    const chapter = chapters[nameOf(key)];
    const lines = {
      'cozy-clearing': chapter.clearing,
      'winter-parade': chapter.parade,
      'river-lanterns': chapter.river,
      'village-market': chapter.market
    }[definition.id];
    if (!lines) return definition;
    const [intro, ending] = lines.slice(-2);
    return { ...definition, title: lines.length === 3 ? lines[0] : definition.title, intro, ending };
  }

  function activity(card, season) {
    if (card.id === 'winter-walk') {
      const chapter = chapters[season];
      const help = 'Look together from a window or take a short walk with a grown-up. Point, listen or draw what you notice.';
      if (season === 'winter') return { ...card, parentTip: help + ' ' + card.parentTip };
      return { ...card, title: 'Look for signs of ' + chapter.name.toLowerCase(),
        invitation: chapter.clue, parentTip: help, pages: [],
        firstReward: 'You looked closely! Let’s put a field sign beside the creek.',
        repeatReward: 'What did you notice this time?' };
    }
    if (card.id === 'art' && season !== 'winter') {
      return { ...card, pages: [], parentTip: 'Try a line, a color or a whole scene. A grown-up can draw while a child describes it.' };
    }
    return card;
  }

  function discovery(season) {
    return window.groveCatalog.levels.find(level => level.view === 'discovery' && level.seasons.includes(season));
  }

  window.groveSeasons = { chapters, calendar, nameOf, label, story, activity, discovery };
})();
