// Each invitation can be played aloud straight from the list. Keep the
// variations on the detail card so the first choice stays short.
window.instantGames = (() => {
  const modes = { quiet: 'Quiet', movement: 'Movement', pretend: 'Pretend' };
  const items = [
    {
      id: 'knock', mode: 'quiet', title: 'Secret Knock', time: '1–2 min',
      prompt: 'Tap, tap… wait… tap! Echo my secret knock on your knee. Now teach me yours.',
      early: 'Copy two slow taps. I’ll open the pretend door!',
      older: 'Make a knock with a pause in the middle. Can I put the pause in the right place?',
      result: 'Click! The little green door swung open. Who knew the password?'
    },
    {
      id: 'statue', mode: 'quiet', title: 'What Changed?', time: '1–3 min',
      prompt: 'Study my statue pose. Look away while I change one thing. What moved?',
      early: 'Start with both hands up. Hide one behind your back.',
      older: 'Change just one finger or eyebrow. Swap places and see if I can spot it.',
      result: 'A statue that moves when nobody’s looking! What gave it away?'
    },
    {
      id: 'sound', mode: 'quiet', title: 'Guess the Sound', time: '1–3 min', activityId: 'listen',
      prompt: 'Look away. Is my buzz near or far? Now try to guess my next sound!',
      early: 'I’ll buzz like a bee or meow like a cat. Copy the sound you hear.',
      older: 'Make two sounds in a row. Can I name them in order?',
      result: 'The mystery noise has a name! Which sound was the trickiest?'
    },
    {
      id: 'colors', mode: 'quiet', title: 'Find Three Colors', time: '2–4 min',
      prompt: 'Point to three different colors from your seat. Which one would you paint the sky?',
      early: 'I’ll name a color you can see. Find it together and point.',
      older: 'Find two shades of one color. Give each a name, like frog green and pine green.',
      result: 'You found three little pieces of a rainbow. I’ll save one for the sunset!'
    },
    {
      id: 'wizard', mode: 'movement', title: 'The Backwards Wizard', time: '2–4 min',
      prompt: 'My spell does the opposite! I say tall, you go tiny. I say asleep, you wake up!',
      early: 'Sit and try hands up and hands down. I’ll do the opposite with you.',
      older: 'Take the wizard’s turn. Invent three pairs of opposite spells.',
      result: 'I said “frown” and got a great big grin. Your spell worked!'
    },
    {
      id: 'mouse', mode: 'movement', title: 'Tiny Mouse Footsteps', time: '1–3 min',
      prompt: 'I’m a sleeping dragon. Tiptoe three mouse steps. When I snore, freeze!',
      early: 'Sit and walk two fingers across your knee. Stop when you hear my snore.',
      older: 'Trade places. Can you snore at just the right moment to catch my mouse mid-step?',
      result: 'Three tiny steps and the dragon is still dreaming. What did the mouse find?'
    },
    {
      id: 'freeze', mode: 'movement', title: 'Freeze Like a Creature', time: '2–5 min',
      prompt: 'Wiggle like a creature. When I clap, freeze so I can guess what you are!',
      early: 'Sit and show me a bird’s wings or a bear’s paws.',
      older: 'Combine two animals in one pose. Can I guess both halves?',
      result: 'That creature stood still just long enough for me to draw it in my mind!'
    },
    {
      id: 'mirror', mode: 'movement', title: 'Mirror My Moves', time: '1–3 min',
      prompt: 'Be my mirror. Copy my slow waves and silly faces. Now I’ll copy you!',
      early: 'Sit facing me. Watch one hand float up and down. Make yours float along.',
      older: 'Switch leaders without speaking. Can we keep moving through the switch?',
      result: 'Two matching faces! Who was the mirror at the end?'
    },
    {
      id: 'parcel', mode: 'pretend', title: 'The Invisible Parcel', time: '2–4 min',
      prompt: 'Here’s a pretend box. It’s wiggling! Guess what’s inside, then pass me a new one.',
      early: 'Show me a heavy box with both hands. Now hand me a feather.',
      older: 'Give me two clues with your hands and face. Keep the surprise a secret until I guess.',
      result: 'Special delivery! Which parcel would you open a second time?'
    },
    {
      id: 'bakery', mode: 'pretend', title: 'The Mixed-Up Bakery', time: '2–5 min',
      prompt: 'A sock sandwich? Oops! Fix my pretend order, then serve me a silly lunch.',
      early: 'Take out the pretend sock. What should we put in its place?',
      older: 'Make a three-item menu with one very silly mistake for me to find.',
      result: 'The sock is back on my foot and lunch is ready. What’s our bakery called?'
    },
    {
      id: 'door', mode: 'pretend', title: 'The Magic Door', time: '2–5 min',
      prompt: 'Draw a door in the air. Turn the knob and peek through. What world do you see?',
      early: 'Make a tiny door with your hands. Tell me who peeks out.',
      older: 'Describe three things on the other side without naming the place. Let me guess.',
      result: 'You opened a whole world with one finger. What sound came through the door?'
    },
    {
      id: 'firefly', mode: 'pretend', title: 'Rescue the Firefly', time: '2–4 min',
      prompt: 'My fingertip is a lost firefly. Make a lantern with your hands and guide it home!',
      early: 'Cup your hands like a little lamp and call the firefly over.',
      older: 'Invent two obstacles on the way home. Show me how the firefly gets past each one.',
      result: 'One little light is home again. Can you wink back at the firefly?'
    }
  ].map(game => ({ category: 'games', supplies: 'Nothing to gather', activityId: 'custom', ...game }));

  // Keep the original rotation balanced. The movement shelf reuses those
  // four cards and adds eight more, each with a seated way to play.
  const extraMoves = [
    {
      id: 'canoe', title: 'Paddle the Creek', time: '2–4 min',
      prompt: 'Let’s paddle our canoe. One scoop on each side, then duck under the willow!',
      early: 'Sit and draw little circles with your hands beside your knees.',
      older: 'Steer around three pretend rocks. Call out which side needs the next paddle.',
      result: 'We slipped under the willow without losing a single hat!'
    },
    {
      id: 'orchard', title: 'Sky Apples', time: '1–3 min',
      prompt: 'Pick an apple up high, one down low and one in the middle. Put them in my basket!',
      early: 'Sit and pick a pretend apple near each shoulder. Drop them into your lap.',
      older: 'Pick our order from memory. Try two high, one low and three in the middle.',
      result: 'What a harvest! Which apple came from the very highest branch?'
    },
    {
      id: 'robot', title: 'Rusty Robot', time: '2–4 min',
      prompt: 'Only one robot part works! Can you say hello with just a wrist? Now just a shoulder?',
      early: 'Sit and wake up one finger at a time.',
      older: 'Choose one moving part. Can your partner guess if the robot is happy, sleepy or surprised?',
      result: 'One tiny wave and the whole workshop knew you were awake!'
    },
    {
      id: 'elbows', title: 'Elbow Artist', time: '1–3 min',
      prompt: 'Pretend your elbow is a crayon. Draw a shape in the air for me to guess!',
      early: 'Sit and draw a small loop with one finger.',
      older: 'Draw a zigzag, a star or a letter with one elbow. Switch sides and try again.',
      result: 'Your invisible picture is hanging in the sky. What shall we call it?'
    },
    {
      id: 'penguin', title: 'Penguin Post', time: '2–4 min',
      prompt: 'Tuck a pretend letter under each flipper. Waddle in place and deliver one to each side!',
      early: 'Sit and rock gently from side to side. Open one flipper to deliver a letter.',
      older: 'One neighbor wants three letters and the other wants two. Can you deliver the whole stack?',
      result: 'The last envelope slid through the ice door. Who wrote back?'
    },
    {
      id: 'drums', title: 'Knee Drum Band', time: '1–3 min',
      prompt: 'Tap each knee softly with the opposite hand, then clap. Can we keep that beat?',
      early: 'Sit and pat one knee, then the other, with either hand.',
      older: 'Play four slow beats and four quick beats. Add a silent beat and start again together.',
      result: 'I heard your little band all the way from the cottage!'
    },
    {
      id: 'mud', title: 'The Sticky Swamp', time: '1–3 min',
      prompt: 'Our boots are stuck in pretend mud! Peel up one heel at a time. Schloop!',
      early: 'Sit with both feet down. Lift one heel, then the other.',
      older: 'March in place through sticky mud, crunchy snow and soft moss. Give each a different sound.',
      result: 'Both boots made it out. What color was all that squishy mud?'
    },
    {
      id: 'clock', title: 'A Clock with Wings', time: '2–4 min',
      prompt: 'Make clock hands with your arms. Point up for noon, then flap your wings as it chimes!',
      early: 'Sit and point both hands up. Give one little flap for each “ding.”',
      older: 'Show three o’clock with one arm out and one up. Can you make six and nine too?',
      result: 'Right on time! Your clock just flew off to wake the birds.'
    }
  ].map(game => ({ category: 'games', mode: 'movement', activityId: 'custom', supplies: 'Nothing to gather', ...game }));

  const pools = Object.keys(modes).map(mode => items.filter(game => game.mode === mode));
  const all = [...items, ...extraMoves];
  const movement = [...extraMoves, ...items.filter(game => game.mode === 'movement')];
  const rounds = pools[0].length;
  const cycles = 2 * rounds;
  function trio(index) {
    // Visit every card once per cycle. Shift the pairings between cycles
    // without offering the last card in a pool twice in a row.
    const cycle = Math.floor(index / rounds);
    const shifts = [cycle, Math.floor(cycle / 2), Math.ceil(cycle / 2)];
    return pools.map((pool, i) => pool[(index + shifts[i]) % rounds]);
  }

  return { items, all, movement, modes, rounds, cycles, trio, get: id => all.find(game => game.id === id) };
})();
