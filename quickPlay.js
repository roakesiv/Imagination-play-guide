// One invitation, a finished example and an optional way to keep playing.
// The finder and both maps use these same cards.
window.quickPlay = (() => {
  const groups = [
    { id: 'crafts', label: 'Quick crafts', title: 'While I Make Lunch',
      intro: 'Set out paper and markers or crayons. Let each child point to a picture. Read one line, then stay nearby while they draw.' },
    { id: 'baking', label: 'Baking & snacks', title: 'Baking & snacks', skill: 'bake-eat',
      intro: 'Pick a kitchen job to do together. A grown-up stays for the whole recipe. Helping counts even if you don’t want a taste.' },
    { id: 'kits', label: 'Our kits', title: 'Our activity kits',
      intro: 'Use the booklet that came with your kit. Save your place or count something you already finished together.' }
  ];
  const paper = 'Paper and markers or crayons';
  function craft(id, title, time, prompt, early, older, result) {
    return { id, title, time, prompt, early, older, result, category: 'crafts', activityId: 'art',
      supplies: id === 'chain' ? paper + ' · Tape optional' : paper };
  }
  const items = [
    craft('scribble', 'Scribble beast', '3–5 min',
      'Make one big loopy scribble, then give it eyes, feet and a tail.',
      'Put two eyes in a loop. Your beast can float!', 'Give each loop a different job, like a pocket for snacks or a spring for jumping.',
      'Your scribble just blinked! How does it get around?'),
    craft('lights', 'Firefly trail', '3–5 min',
      'Scatter bright dots like fireflies, then draw a curly trail that visits every one.',
      'Join three big dots with one line.', 'Make the trail visit every dot without crossing itself.',
      'The fireflies can follow your trail all the way home!'),
    craft('scarf', 'A scarf for Mouse', '3–5 min',
      'Draw a long scarf across the page and fill it with stripes for Mouse.',
      'Make a row of wide stripes. Add whiskery lines at the ends.', 'Repeat a pattern of two narrow stripes and one wide stripe all the way across.',
      'Mouse wrapped up twice and still has a little scarf left for a friend.'),
    craft('stocking', 'A magical stocking', '3–5 min',
      'Draw a big sock and fill it with tiny presents for a dragon.',
      'Make a big L for the sock. Add dots for presents.', 'Invent a present that changes shape when it comes out.',
      'A tiny dragon is peeking into your stocking. Which present will it find first?'),
    craft('tree', 'A tree for the Grove', '3–5 min',
      'Draw a tall triangle tree and give every branch a different ornament.',
      'Start with a triangle and add big dots.', 'Hide a tiny animal among the ornaments.',
      'The cottage has a tree! Which ornament sparkles the most?'),
    craft('chain', 'A chain of wishes', '5–10 min',
      'Draw three loops that touch and put a little picture of a wish in each one.',
      'Draw one big loop with one wish inside.', 'Draw a longer chain or tear three strips, draw on them and tape them into linked rings.',
      'The wishes are holding hands. Who could add the next one?'),
    craft('creature', 'A cozy winter creature', '5–10 min',
      'Draw a winter friend and give it a home where the rain can’t reach.',
      'Turn a circle into a face and add a roof.', 'Add a cozy sleeping nook and a secret entrance.',
      'Your winter friend is snug inside. What sound does the rain make on its roof?'),
    craft('card', 'A holiday hello', '3–5 min',
      'Draw a surprise for someone you love, then turn the page over and draw a clue.',
      'Draw one big heart. Turn the paper over to hide it.', 'Fold the page into a card with a clue on the front and a surprise inside.',
      'Someone is in for a lovely surprise when they find your picture!'),
    craft('snowflake', 'Marker snowflakes', '3–5 min',
      'Draw three lines that cross in the middle and add a tiny branch to each end.',
      'Make an X and put a dot on each tip.', 'Repeat one pattern on all six arms.',
      'A paper snowflake has landed in the Grove. It won’t melt in the sunshine!'),
    craft('map', 'The path to Santa’s workshop', '5–10 min',
      'Draw a winding path to Santa’s workshop and put a surprise at every turn.',
      'Make a long squiggle and follow it with a finger.', 'Add a bridge, a shortcut and a trail of clues.',
      'The workshop is in sight! Show Mouse the way with your finger.'),
    craft('mittens', 'Mitten twins', '5–10 min',
      'Draw two mittens and give them matching stripes, dots and secret little marks.',
      'Draw two ovals. Put a dot in each one.', 'Hide one tiny difference between your twins for someone to spot later.',
      'Those two belong together. I could find the pair in a whole basket of mittens!'),
    craft('tracks', 'Who crossed the snow?', '3–5 min',
      'Walk little paw prints across your paper, then add a trail of bird toes.',
      'Make a trail of dots with your marker.', 'Make two trails meet, stop for a snack, then head off in different directions.',
      'Two visitors passed through the snow. Where did their tracks go?'),
    craft('quilt', 'A patchwork blanket', '5–10 min',
      'Draw lines down and across your page, then fill each patch with dots, stripes or stars.',
      'Make one big plus sign. Put dots in one space and stripes in another.', 'Give every patch a pattern that’s different from its neighbors.',
      'So many little patterns tucked into one cozy blanket! Who gets the first nap?'),
    craft('hills', 'Rainbow hills', '3–5 min',
      'Draw wavy lines across your page and fill the hills between them with loops and dashes.',
      'Make a big wave and follow it with another one.', 'Give each hill a different texture. Hide a tiny tunnel in one.',
      'Over the loops and down the dashes! Which hill would you slide down?'),
    craft('menu', 'The tiny café', '5–10 min',
      'Draw a picture menu with three tiny treats for a mouse who can’t read yet.',
      'Draw a round cookie and add chocolate dots.', 'Add a picture for a drink and invent a special of the day.',
      'Mouse can order just by pointing. Which treat will sell out first?'),
    craft('windows', 'Who’s awake?', '5–10 min',
      'Draw a house at night and put a different sleepy face in each glowing window.',
      'Draw one square and put two eyes inside.', 'Leave clues in the windows so we can guess which animals live there.',
      'I saw a little nose at the window! Who’s staying up to watch the moon?'),
    craft('train', 'The pocket train', '5–10 min',
      'Draw three boxes on wheels and fill each one with a surprise small enough for a pocket.',
      'Give one box two round wheels and a tiny passenger.', 'Add a station for each delivery. Match the signs to the cargo.',
      'All aboard! Your tiny train has a load of surprises to deliver.'),
    craft('crowns', 'A crown for a friend', '3–5 min',
      'Draw a friendly face and give it a zigzag crown full of colorful jewels.',
      'Put a zigzag above a smile.', 'Give each jewel a different power and draw a little symbol for it.',
      'Your friend looks ready to rule the pond. What’s the first royal wish?'),
    craft('comic', 'The runaway snowball', '5–10 min',
      'Draw a little snowball, a bigger one, then what it turns into at the bottom of the hill.',
      'Give the biggest snowball a funny face.', 'Draw three scenes. Show what the snowball picks up as it rolls.',
      'What a ride! I never would have guessed how your snowball story ended.'),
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
      id: 'apple-bake', category: 'baking', activityId: 'bake', title: 'Cinnamon apples', time: '35–45 min',
      supplies: 'Apples, butter, brown sugar, cinnamon, baking dish and foil',
      prompt: 'What if we could tell autumn was here with our eyes closed?',
      early: 'Sprinkle the cinnamon sugar over the apples.', older: 'Measure the spice and guess when the kitchen will smell like apples.',
      makes: 'About 2 cups', heat: '400°F / 205°C',
      ingredients: ['3 medium apples', '2 tsp soft butter, 2 tsp brown sugar and ¼ tsp cinnamon'],
      steps: ['Heat the oven. Peel and core the apples, then cut into small pieces.',
        'Mix the cinnamon and sugar. Toss the fruit with the butter and spiced sugar in a baking dish.',
        'Cover loosely with foil. Bake for about 20 minutes, or longer if needed until a fork slips through easily.',
        'Lift the foil away from you to let steam escape. Cool and mash the apples as needed.'],
      source: ['Adapted from Food Hero · Not Your Everyday Apples', 'https://foodhero.org/recipes/not-your-everyday-apples'],
      result: 'A warm cinnamon breeze blew all the way to the orchard. What did you smell first?'
    },
    {
      id: 'mini-pizza', category: 'baking', activityId: 'bake', title: 'Two moon pizzas', time: '15–20 min',
      supplies: 'English muffin, pizza sauce, shredded cheese, soft roasted pepper and baking sheet',
      prompt: 'Two little moons are rising. Shall we give them matching smiles?',
      early: 'Paint a red circle with the back of a spoon.', older: 'Divide the cheese and arrange the pepper into two different faces.',
      makes: '2 mini pizzas', heat: '400°F / 205°C',
      ingredients: ['1 English muffin, split', '3 tbsp pizza sauce, 2 tbsp finely shredded mozzarella',
        '2 tbsp finely chopped soft roasted sweet pepper'],
      steps: ['Heat the oven. Lightly toast the muffin halves, then let them cool on a plate.',
        'Spread the sauce across both cut sides. Sprinkle on the cheese and make faces with the pepper.',
        'Transfer to a baking sheet. Bake for 5–7 minutes, until the cheese melts and the edges turn golden.',
        'Cool the pizzas, checking the sauce underneath the cheese. Cut into small pieces.'],
      source: ['Adapted from Food Hero · My Personal Pizza', 'https://foodhero.org/recipes/my-personal-pizza'],
      result: 'Two smiling moons have risen over the Grove. Which one changed the most in the oven?'
    },
    {
      id: 'parfait', category: 'baking', activityId: 'new-food', prep: 'few', title: 'Strawberry clouds', time: '5–10 min',
      supplies: 'Soft strawberries, plain yogurt, fork and two cups',
      prompt: 'Can we tuck a pink sunset between two white clouds?',
      early: 'Spoon a cloud into each cup.', older: 'Make stripes you can count through the side of the cup.',
      makes: '2 small cups',
      ingredients: ['½ cup ripe strawberries', '1 cup plain pasteurized yogurt'],
      steps: ['Remove the stems and chop the berries. Mash them thoroughly with a fork.',
        'Share half the yogurt between two clear, unbreakable cups. Spoon the mashed fruit on top.',
        'Cover with the rest of the yogurt. Pull a spoon up one side to draw a pink streak. Serve cold.'],
      source: ['Adapted from Food Hero · Yogurt Parfait', 'https://foodhero.org/recipes/yogurt-parfait'],
      result: 'A little sunset in each cup! What happened where the pink met the white?'
    },
    {
      id: 'bean-dip', category: 'baking', activityId: 'new-food', prep: 'few', title: 'Spiral bean dip', time: '5–10 min',
      supplies: 'Canned pinto beans, oil, water, onion powder, fork and spoon',
      prompt: 'Can you make a path that winds all the way to the middle of a bowl?',
      early: 'Trace a curly path with a spoon.', older: 'Add water a teaspoon at a time. When does the dip hold a swirl?',
      makes: 'About ¾ cup',
      ingredients: ['1 cup soft canned pinto beans, drained and rinsed', '1 tsp vegetable oil, ¼ tsp onion powder and 1–2 tbsp water'],
      steps: ['A grown-up opens the can and puts the lid away. Mash the rinsed beans thoroughly with a fork.',
        'Stir in the oil, onion powder and 1 tbsp water. Mash until smooth, adding a little more water as needed.',
        'Check that no beans are left whole. Make a spiral with the back of a spoon, then serve a little on each plate.'],
      source: ['Adapted from Food Hero · Pinto Bean Dip', 'https://foodhero.org/recipes/pinto-bean-dip'],
      result: 'A winding trail leads to the middle of the dip. Who made those tiny tracks?'
    },
    {
      id: 'cucumber', category: 'baking', activityId: 'new-food', prep: 'few', title: 'Dill garden dip', time: '10–15 min',
      supplies: 'Cucumber, Greek yogurt, dill, garlic powder and grater',
      prompt: 'Can a whole green garden grow in a little bowl of snow?',
      early: 'Sprinkle a pinch of dill over the yogurt.', older: 'Fold the cucumber through the yogurt until every spoonful has green flecks.',
      makes: 'About 1¼ cups',
      ingredients: ['1 small cucumber', '1 cup plain pasteurized Greek yogurt', '¼ tsp each dried dill and garlic powder'],
      steps: ['A grown-up peels, seeds and finely grates the cucumber, then puts the grater away.',
        'Gently squeeze excess water from the cucumber. Measure about ½ cup.',
        'Stir the dill and garlic powder into the yogurt. Fold in the cucumber and spoon into small bowls. Serve cold.'],
      source: ['Adapted from Food Hero · Cucumber Yogurt Dip', 'https://foodhero.org/recipes/cucumber-yogurt-dip'],
      result: 'Green leaves peek through the snow. Which smell tells you what’s growing?'
    },
    {
      id: 'smoothie', category: 'baking', activityId: 'new-food', title: 'Berry sunrise', time: '5–10 min',
      supplies: 'Banana, strawberries, milk, orange juice and a blender',
      prompt: 'Yellow, red, white and orange go in. What color will pour out?',
      early: 'Peel the banana into a bowl away from the blender.', older: 'Measure the milk and juice into separate cups. Predict the final color.',
      makes: '2 small drinks',
      ingredients: ['½ cup sliced ripe banana and ½ cup fresh strawberries', '½ cup each pasteurized milk and pasteurized orange juice'],
      steps: ['Remove the berry stems. Set the fruit and liquids out in bowls or cups.',
        'A grown-up handles the blender from start to cleanup. Keep children back, add the ingredients and secure the lid.',
        'Blend until completely smooth. Wait for the blades to stop, unplug and pour into two cups. Serve right away.'],
      source: ['Adapted from Food Hero · Banana Berry Smoothie', 'https://foodhero.org/recipes/banana-berry-smoothie'],
      result: 'The sun came up in a cup! How close was your color guess?'
    },
    {
      id: 'oats', category: 'baking', activityId: 'new-food', title: 'Sleepy apple oats', time: '6–12 hours',
      note: '5 min prep · Chill overnight',
      supplies: 'Rolled oats, yogurt, milk, applesauce, covered bowl and fridge',
      prompt: 'What will happen to these little oat flakes while we sleep?',
      early: 'Draw a swirl in the applesauce with a spoon.', older: 'Measure three equal scoops. Remember the texture to compare in the morning.',
      makes: '1 breakfast bowl',
      ingredients: ['⅓ cup old-fashioned rolled oats suitable for overnight soaking', '⅓ cup each plain pasteurized yogurt and pasteurized milk',
        '¼ cup smooth applesauce'],
      steps: ['Allow 5 minutes tonight. Check the oat package for no-cook preparation. Mix the oats, yogurt and milk in a bowl.',
        'Swirl in the applesauce. Cover and immediately refrigerate at 40°F / 4°C or colder for 6–12 hours.',
        'In the morning, stir and check that the oats are soft before serving cold.'],
      source: ['Adapted from Food Hero · Overnight Oats for One', 'https://foodhero.org/recipes/overnight-oats-one'],
      result: 'The oats spent the night in the fridge. What changed while you slept?'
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
  const collections = [
    ...groups,
    { id: 'games', title: 'All quick games', label: 'Quick games' },
    { id: 'movement', title: 'Indoor movement', label: 'Indoor movement', skill: 'imagination' },
    { id: 'wonders', title: 'Magic & experiments', label: 'Magic & experiments', skill: 'magic' }
  ];
  const group = category => collections.find(item => item.id === category);
  const forSkill = skill => collections.find(item => item.skill === skill);
  const get = id => items.find(item => item.id === id) || window.instantGames?.get(id) || window.wonderPlay?.get(id);
  function picture(item) {
    if (item.category === 'games') return window.instantArt.picture(item.id);
    if (item.category === 'wonders') return window.wonderArt.picture(item.id);
    return window.quickArt.picture(item.id);
  }
  const address = (category, item) => '#quests/quick/' + category + (item ? '/' + item.id : '');
  const bookmark = ({ name, page }) => [name, /^\d+$/.test(page) ? 'p. ' + page : page].filter(Boolean).join(' · ');
  return { groups, group, forSkill, items, get, picture, address, bookmark };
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
