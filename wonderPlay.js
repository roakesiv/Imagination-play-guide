// Short tabletop investigations and clearly labeled make-believe spells.
// Only the experiments count toward a Winter Magic round.
window.wonderPlay = (() => {
  const paper = 'Two matching sheets of paper';
  const experiments = [
    {
      id: 'flutter', title: 'The slowest snowflake', time: '2–4 min', supplies: paper,
      prompt: 'Can two pieces of the same paper land at different times?',
      steps: ['Leave one sheet flat. Crumple the other into a ball. Guess which will land first.',
        'Hold them side by side at the same height above the floor. Let go together, then swap hands and try again.'],
      notice: 'Air pushes back as paper falls. A wide, flat sheet often flutters down more slowly.',
      early: 'Point to the paper you think will land first.',
      older: 'Loosen the ball a little each time. When does it start to flutter?',
      result: 'One swoop, one flutter! Which shape would you choose for a slow landing?'
    },
    {
      id: 'hum', title: 'The humming hive', time: '1–3 min',
      prompt: 'Can you feel a bumblebee buzz without a bee in the room?',
      steps: ['Rest your fingertips lightly on your own cheeks. What do you feel when you’re quiet?',
        'Hum a gentle “mmm,” then stop. Try a low hum and a higher one. What changes?'],
      notice: 'Your voice makes tiny vibrations. You may feel a tickle as you hum.',
      early: 'Try one short hum, then one long hum.',
      older: 'Compare humming with silently making the same face.',
      result: 'You found a sound you can feel. Where did the buzz tickle most?'
    },
    {
      id: 'span', title: 'A bridge for Mouse', time: '5–10 min',
      supplies: 'Paper, two similar books and a light toy',
      prompt: 'Can we make a paper bridge stronger without adding more paper?',
      steps: ['Lay two books flat a hand-width apart on the floor. Lay a sheet across the gap. Set the toy in the middle.',
        'Lift the toy. Fold the sheet back and forth like a fan. Run the ridges from one book to the other and try the same toy.'],
      notice: 'Ridges can help the paper resist bending. Which bridge dipped less?',
      early: 'A grown-up folds. Move the toy across the bridge.',
      older: 'Try different gaps between the books with the same bridge.',
      result: 'Mouse has a new crossing! Which bridge would you take?'
    },
    {
      id: 'scoop', title: 'The upside-down spoon', time: '2–4 min',
      supplies: 'A clean, shiny metal spoon',
      prompt: 'Can you turn your face upside down while your feet stay put?',
      steps: ['Look at your reflection in the back of the spoon at arm’s length. Which way up is your face?',
        'Turn the bowl toward you. Slowly change the distance. What happens to your reflection?'],
      notice: 'The two curves reflect light differently. The inside can show an upside-down face. Try a brighter room if the image is faint.',
      early: 'Point to the top of your head in each reflection.',
      older: 'Compare how much of the room you see on each side.',
      result: 'What a curious little mirror! Which side gave you the silliest face?'
    },
    {
      id: 'breeze', title: 'A tiny tailwind', time: '3–5 min',
      supplies: 'A sheet of paper and a tissue',
      prompt: 'Can you move a cloud across the table without touching it?',
      steps: ['Loosely bunch the tissue into a cloud. Fold the paper in half to make a fan.',
        'Wave the fan three times close to the cloud. Put the cloud back. Try three waves from farther away.'],
      notice: 'The fan pushes air, and moving air can push the tissue. Which breeze moved your cloud farther?',
      early: 'See if one wave of the fan makes the cloud wiggle.',
      older: 'Try a flat tissue instead of a puff. Keep the fan in the same place.',
      result: 'A cloud sailed over the table! Where would you send the next breeze?'
    },
    {
      id: 'thumb', title: 'The jumping thumb', time: '1–3 min',
      prompt: 'Can your thumb jump across a room without moving your hand?',
      steps: ['Sit still and hold one thumb up at arm’s length. Line it up with a faraway door or picture.',
        'Close one eye, then switch eyes. Keep your thumb still. If that’s tricky, look with both eyes and move your head a little sideways.'],
      notice: 'Each eye sees from a slightly different place. Your thumb may seem to shift against the background.',
      early: 'Try a little peek from one side, then the other.',
      older: 'Move your thumb halfway closer. Does the apparent jump change?',
      result: 'A thumb-sized mystery! What did your thumb seem to jump over?'
    },
    {
      id: 'slide', title: 'The sock sled', time: '3–5 min',
      supplies: 'A rolled pair of socks, a towel and a smooth table',
      prompt: 'Which trail will give our sock sled the longest ride?',
      steps: ['Cover half the table with a flat towel. Put the sock bundle on the bare side and give it a small push.',
        'Start beside the same spot on the towel. Try to push just as gently. Compare where the sled stops.'],
      notice: 'Friction between surfaces slows a sliding sled. Notice whether the socks slide, tumble or stop.',
      early: 'Push the socks with a flat hand and point to the finish.',
      older: 'Try three runs on each surface. Did the same trail win every time?',
      result: 'The sled has come to a stop. Which trail would you pick for a slow ride?'
    },
    {
      id: 'tower', title: 'The tent that stands', time: '3–5 min', supplies: 'A sturdy card or piece of paper',
      prompt: 'How can one piece of paper stand up all by itself?',
      steps: ['Stand the flat paper on its long edge. Let go and see what happens.',
        'Fold it in half. Open it like a tent, with the fold on top. Try a wide tent and a narrow tent.'],
      notice: 'A fold gives the tent two edges to rest on. How close together can they get before it tips?',
      early: 'A grown-up makes the fold. Open the tent a little wider.',
      older: 'Try a zigzag with more folds. How many edges touch the table?',
      result: 'A tiny camp is taking shape. Who could sleep under your tent?'
    }
  ];
  const spells = [
    {
      id: 'pocket', title: 'The vanishing star', time: '1–3 min',
      prompt: 'I caught a pretend star! Can you make it disappear into a secret pocket?',
      steps: ['Cup an imaginary star in your hands. Choose a secret word and whisper it into your palms.',
        'Open both hands empty. Now pull the star from an unexpected place and show us how it shines.'],
      early: 'Hide the star in one fist and let it twinkle out between your fingers.',
      older: 'Turn the star into something new on its way through the pocket.',
      result: 'There’s our star! What color did it turn inside your pocket?'
    },
    {
      id: 'rewind', title: 'The rewind spell', time: '2–4 min',
      prompt: 'My magic clock runs backwards. Can you unmake a pretend sandwich?',
      steps: ['Pretend to stack bread, cheese and another slice of bread. Say “Tick, tock, turn the clock!”',
        'Undo each move in reverse until your pretend plate is empty. Let someone else invent the next trick.'],
      early: 'Pretend to open a box, then rewind to close it.',
      older: 'Act out a whole backwards scene. Can someone guess the original story?',
      result: 'Time is going forward again. Which moment would you rewind for another look?'
    }
  ];
  const items = [...experiments, ...spells].map(item => {
    const experiment = experiments.includes(item);
    return { category: 'wonders', experiment, activityId: experiment ? 'learn' : 'custom',
      supplies: 'Nothing to gather', prep: item.supplies ? 'few' : 'none', ...item };
  });
  return { items, get: id => items.find(item => item.id === id) };
})();
