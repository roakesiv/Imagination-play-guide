// One invitation, a finished example and an optional way to keep playing.
// The finder and both maps use these same cards.
window.quickPlay = (() => {
  const groups = [
    { id: 'crafts', label: 'Quick crafts', title: 'While I Make Lunch',
      intro: 'Give each child paper and a marker. Pick a picture and read one line. Stay nearby and let them make it their own.' },
    { id: 'baking', label: 'Bake together', title: 'Bake together',
      intro: 'Choose a recipe for a time when you can stay together. Little helpers have a job away from the hot oven.' },
    { id: 'kits', label: 'Our kits', title: 'Our activity kits',
      intro: 'Use the booklet that came with your kit. Save your place or count something you already finished together.' }
  ];
  const paper = 'Paper and markers or crayons';
  function craft(id, title, time, prompt, early, older, result) {
    return { id, title, time, prompt, early, older, result, category: 'crafts', activityId: 'art',
      supplies: id === 'chain' ? paper + ' · Tape optional' : paper };
  }
  const items = [
    craft('stocking', 'A magical stocking', '3–5 min',
      'Draw a big sock and fill it with tiny presents for a dragon.',
      'Trace a sock shape for your child to decorate.', 'Invent a present that changes shape when it comes out.',
      'A tiny dragon is peeking into your stocking. Which present will it find first?'),
    craft('tree', 'A tree for the Grove', '3–5 min',
      'Draw a tall triangle tree and give every branch a different ornament.',
      'Start with a triangle and add big dots.', 'Hide a tiny animal among the ornaments.',
      'The cottage has a tree! Which ornament sparkles the most?'),
    craft('chain', 'A chain of wishes', '5–10 min',
      'Link three wishes together, with one little drawing for each wish.',
      'Draw three loops that touch and fill each with a wish.', 'Tear three strips, draw on them and tape them into linked rings.',
      'The wishes are holding hands. Who could add the next one?'),
    craft('creature', 'A cozy winter creature', '5–10 min',
      'Draw a winter friend and give it a home where the rain can’t reach.',
      'Turn a circle into a face and add a roof.', 'Add a cozy sleeping nook and a secret entrance.',
      'Your winter friend is snug inside. What sound does the rain make on its roof?'),
    craft('card', 'A holiday hello', '3–5 min',
      'Fold the paper in half and draw a surprise inside for someone you love.',
      'Help with the fold, then let the child choose a color.', 'Draw a clue on the front and the surprise inside.',
      'Someone is in for a lovely surprise when the card opens.'),
    craft('snowflake', 'Marker snowflakes', '3–5 min',
      'Draw three lines that cross in the middle and add a tiny branch to each end.',
      'Draw the crossing lines together and add dots.', 'Repeat one pattern on all six arms.',
      'A paper snowflake has landed in the Grove. It won’t melt in the sunshine!'),
    craft('map', 'The path to Santa’s workshop', '5–10 min',
      'Draw a winding path to Santa’s workshop and put a surprise at every turn.',
      'Make a long squiggle and follow it with a finger.', 'Add a bridge, a shortcut and a trail of clues.',
      'The workshop is in sight! Show Mouse the way with your finger.'),
    {
      id: 'muffin', category: 'baking', activityId: 'bake', title: 'Banana oat muffins', time: '40–50 min',
      supplies: 'Ripe bananas, rolled oats, milk, eggs, oil, sugar, whole-wheat flour, baking powder, baking soda and salt',
      prompt: 'Can we turn spotty bananas into breakfast for twelve little visitors?',
      early: 'Mash peeled bananas with a fork before the eggs go in.', older: 'Measure the oats and set a timer for the soak.',
      makes: '12 muffins', heat: '400°F / 205°C',
      ingredients: ['1 cup mashed ripe banana, 1 cup rolled oats, ¼ cup low-fat milk',
        '2 eggs, ⅓ cup vegetable oil, ½ cup sugar',
        '1½ cups whole-wheat flour, 2 tsp baking powder, 1 tsp baking soda, ¼ tsp salt'],
      steps: ['Heat the oven and grease a 12-cup muffin tin. Wash the fruit before peeling.',
        'Mix the banana, oats, milk, eggs, oil and sugar. Let the oats soften for 10 minutes.',
        'In a second bowl combine the flour, baking powder, baking soda and salt. Fold in the oat mixture just until the dry patches disappear.',
        'Fill each cup about three quarters full. Bake 18–20 minutes, until a toothpick comes out clean. Let the muffins cool.'],
      source: ['Oregon State University · Food Hero', 'https://foodhero.org/recipes/banana-oatmeal-muffins'],
      result: 'The cottage smells of bananas. How many muffins would fit in Mouse’s basket?'
    },
    {
      id: 'biscuit', category: 'baking', activityId: 'bake', title: 'Decorated shortbread', time: '65–80 min',
      supplies: 'All-purpose flour, butter and sugar · Ready-to-use icing optional',
      prompt: 'Shall we draw a little trail of stars on our holiday cookies?',
      early: 'Choose a pattern to draw with icing on a cooled biscuit.', older: 'Sketch a design while the biscuits chill, then decorate when cool.',
      makes: 'About 20 small biscuits', heat: '340°F / 170°C',
      ingredients: ['150 g all-purpose flour, plus a pinch for rolling', '100 g cold butter cut into cubes',
        '50 g superfine sugar, plus 1 tbsp for the tops', 'Optional ready-to-use cookie icing'],
      steps: ['Rub the butter into the flour and 50 g sugar to make crumbs. Press gently into a ball.',
        'Roll on a dusted board to about 5 mm thick. Cut small fingers, place on a parchment-lined tray, prick with a fork and dust with the extra sugar.',
        'Refrigerate the tray for 20 minutes. Meanwhile heat the oven.',
        'Bake 15–20 minutes until golden. Wait 10 minutes before lifting them off the tray. Cool completely before decorating.'],
      source: ['Good Food · Shortbread biscuits', 'https://www.bbcgoodfood.com/recipes/shortbread-biscuits'],
      result: 'A tray of little works of art! Which design would Amor choose?'
    },
    {
      id: 'rolls', category: 'baking', activityId: 'bake', title: 'Little yogurt rolls', time: '35–45 min',
      supplies: 'Self-rising flour and plain whole-milk yogurt',
      prompt: 'Four little rolls are coming to tea. Who will sit beside each one?',
      early: 'Count out four napkins and choose the guests.', older: 'Measure the yogurt and sketch how big you think the rolls will grow.',
      makes: '4 rolls', heat: '350°F / 175°C',
      ingredients: ['1 cup (126 g) self-rising flour', '½ cup (121 g) plain whole-milk yogurt, with loose liquid poured off'],
      steps: ['Heat the oven. Cover a baking sheet with parchment.',
        'Stir ¾ cup of the flour into the yogurt. Work in more flour a spoonful at a time until the dough is tacky but holds its shape.',
        'Form four equal balls. Leave two inches between them on the sheet.',
        'Bake 22–24 minutes, until lightly browned and baked through. Let the rolls cool on the sheet.'],
      source: ['Kirbie’s Cravings · Two-ingredient rolls', 'https://kirbiecravings.com/2-ingredient-bread-rolls/'],
      result: 'Four little rolls are ready for tea. Who arrived first?'
    },
    {
      id: 'craft-kit', category: 'kits', activityId: 'art', title: 'Craft kit', time: 'Booklet time',
      supplies: 'Your craft kit, booklet and the supplies it lists',
      prompt: 'Pick one creation in the booklet. Which part will you make your own?',
      early: 'Choose the colors together.', older: 'Find the next step and explain it in your own words.',
      adult: 'Check the age label and follow the booklet together. Handle sharp or hot tools yourself. Keep small parts away from younger children.',
      result: 'You turned a page of instructions into something real. What part was your idea?'
    },
    {
      id: 'science-kit', category: 'kits', activityId: 'learn', title: 'Experiment kit', time: 'Booklet time',
      supplies: 'Your experiment kit, instructions and required safety gear',
      prompt: 'Before we try one experiment, what do you think will happen?',
      early: 'Let a grown-up do the experiment. Point out a change.', older: 'Draw your prediction and what you actually saw.',
      adult: 'A grown-up checks the age label, reads the instructions first and stays throughout. Use the listed equipment and protection. Keep food away, never taste or add extra ingredients, and follow the cleanup steps.',
      result: 'You made a prediction and watched closely. What surprised you?'
    }
  ];
  const get = id => items.find(item => item.id === id);
  const address = (category, item) => '#quests/quick/' + category + (item ? '/' + item.id : '');
  const bookmark = ({ name, page }) => [name, /^\d+$/.test(page) ? 'p. ' + page : page].filter(Boolean).join(' · ');
  return { groups, items, get, address, bookmark };
})();

window.createQuickState = function ({ change, newId, completeCard, allAttempts }) {
  const { get, bookmark } = window.quickPlay;
  const isKit = id => get(id)?.category === 'kits';
  const field = (value, size) => typeof value === 'string' && value.length <= size && !/[\r\n]/.test(value);
  const validFields = data => field(data?.name, 80) && field(data?.page, 20);
  function clean(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
    const { name = '', page = '' } = data;
    return validFields({ name, page }) ? { name: name.trim(), page: page.trim() } : null;
  }

  function valid(saved) {
    const drafts = saved.kitDrafts;
    if (drafts === undefined) return true;
    return drafts && typeof drafts === 'object' && !Array.isArray(drafts) &&
      Object.entries(drafts).every(([id, draft]) => isKit(id) && validFields(draft) &&
        !!(draft.name.trim() || draft.page.trim()) && typeof draft.id === 'string' && draft.id.length > 0);
  }

  function last(saved, id) {
    for (let i = saved.visits.length - 1; i >= 0; i--) {
      // The same chain can be counted from Quick crafts, a holiday card or
      // a project guide. Family-only projects share the visit's play order.
      let play;
      for (const attempt of allAttempts(saved.visits[i])) {
        const chain = id === 'chain' && (attempt.holidayId === 'wish-chain' || attempt.project?.projectId === 'wish-chain');
        if ((attempt.quickId === id || chain) && (!play || attempt.order > play.order)) play = attempt;
      }
      if (play) return play;
    }
  }

  // Compare the exact kit revision and last result inside the existing save lock.
  // Two tabs finishing the same card cannot turn one play into a repeat.
  function fresh(saved, before, id) {
    return saved.kitDrafts?.[id]?.id === before.kitDrafts?.[id]?.id &&
      last(saved, id)?.id === last(before, id)?.id;
  }

  function saveKit(before, id, data) {
    return change(saved => {
      const fields = clean(data);
      if (!isKit(id) || !fields || !(fields.name || fields.page) || !fresh(saved, before, id)) return false;
      (saved.kitDrafts ??= {})[id] = { ...fields, id: newId() };
      return true;
    });
  }

  function clearKit(before, id) {
    return change(saved => {
      if (!isKit(id) || !saved.kitDrafts?.[id] || !fresh(saved, before, id)) return false;
      delete saved.kitDrafts[id];
      return true;
    });
  }

  function finish(before, id, data) {
    return change(saved => {
      const item = get(id);
      if (!item || saved.activeRun?.id !== before.activeRun?.id || saved.activeVisitId !== before.activeVisitId ||
          !fresh(saved, before, id)) return null;
      const record = { quickId: id, quickTitle: item.title };
      if (isKit(id)) {
        const fields = clean(data === undefined ? saved.kitDrafts?.[id] || {} : data);
        if (!fields) return null;
        if (fields.name || fields.page) record.quickTitle += ' · ' + bookmark(fields);
      }
      if (id === 'chain') {
        if (saved.projects?.some(draft => draft.projectId === 'wish-chain')) return null;
        record.holidayId = 'wish-chain';
        record.holidayTitle = item.title;
      }
      const result = completeCard(saved, item.activityId, record);
      if (result && saved.kitDrafts?.[id]) delete saved.kitDrafts[id];
      return result;
    });
  }
  return { valid, last, saveKit, clearKit, finish };
};
