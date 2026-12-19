// Each story borrows places from the Grove. The order suggests a route,
// but each invitation works on its own, including on a return visit.
(() => {
  'use strict';

  function idea(activityId, title, prompt) {
    return { activityId, title, prompt };
  }

  function stop(placeId, title, first, second, reward) {
    return { placeId, title, ideas: [first, second], reward };
  }

  window.winterStories = [
    {
      id: 'six-sleeping-lanterns', version: 1, mapId: 'amor-grove',
      title: 'The Six Sleeping Lanterns',
      intro: 'The fireflies can’t find their way home! Play twice at each stop to wake all six lanterns. Each little game makes one spark.',
      finish: 'Bring the fireflies home',
      endingTitle: 'A hundred tiny lights',
      ending: 'One firefly blinks back. Then another. The whole grove twinkles. “You brought us home!” A little later, Amor hears a knock at the cottage.',
      stops: [
        stop('gate', 'Who needs an invitation?',
          idea('kindness', 'A winter welcome', 'Draw a welcome letter for Santa or whisper a kind hello to a tiny visitor.'),
          idea('custom', 'A secret knock', 'Invent a knock for the gate. Tap it on your knee and see who taps back.'),
          'The gate swings wide. A little trail of lights comes dancing through!'),
        stop('cottage', 'Where will our visitors play?',
          idea('clean-up', 'Tuck in the toys', 'Find three toys that need a home. Can you put each one to bed?'),
          idea('custom', 'A firefly place setting', 'Make a tiny place at the table for a firefly. What fits on a plate as small as your thumb?'),
          'There’s room to play! A firefly curls up by the tidy toy shelf.'),
        stop('garden', 'What color is winter magic?',
          idea('art', 'A star full of lights', 'Draw a big star on paper. Fill it with tiny dots of light in your favorite colors.'),
          idea('flower-wand', 'A winter flower wand', 'Turn a marker into a pretend wand. Wave it over a flower. What color will the petals glow?'),
          'Your lights are blooming all over the garden!'),
        stop('hill', 'How will the fireflies find the hill?',
          idea('build', 'A brick lookout', 'Build a lookout with LEGO or blocks. Leave a spot on top for one little firefly.'),
          idea('celebrate', 'A lantern song', 'Hum a winter tune to guide the fireflies. How does it sound when they get closer?'),
          'The lookout glows on the workbench. From up here, a firefly can see the whole path!'),
        stop('creek', 'Where are the tiny travelers?',
          idea('winter-walk', 'A little flutter', 'On a walk or through a window, look for a flicker of wings or a leaf that moves.'),
          idea('listen', 'Near and far', 'Point to the closest sound you hear. Can you find one farther away?'),
          'Look down! The creek has a lantern of its own, dancing on the water.'),
        stop('tree', 'What does a firefly wish for?',
          idea('read', 'A firefly story', 'Read this together and make up the next line. “A tiny firefly lost her way. Then she saw…”'),
          idea('custom', 'A wish in the branches', 'Whisper a wish into your hands. Blow it up into the branches.'),
          'A new star shines between the leaves of the Wish Tree.')
      ]
    },
    {
      id: 'knock-at-creek-cottage', version: 1, mapId: 'amor-grove',
      title: 'A Knock at Creek Cottage',
      intro: 'Tap, tap, tap! A mouse followed our lanterns to the cottage. She’s looking for her family. Play twice at each stop to light a trail of clues.',
      finish: 'Follow the trail of clues',
      endingTitle: 'A very small parade',
      ending: 'Six little noses poke through the gate. The mouse squeaks with delight. “My family! Can they stay for supper?”',
      stops: [
        stop('cottage', 'Where can a tired mouse sleep?',
          idea('clean-up', 'Make room for a mouse', 'Clear a little space on a shelf. Is it wide enough for a mouse and her tail?'),
          idea('custom', 'A tiny bed', 'Fold a sock into a mouse bed. Use the toe for a pillow.'),
          'A warm little bed waits beside the shelf. Two whiskers peek out.'),
        stop('garden', 'Which way to the cottage?',
          idea('art', 'A trail of tracks', 'Draw a big arrow. Add pairs of tiny mouse footprints going the same way.'),
          idea('art', 'A picture sign', 'Make a sign for the cottage using pictures. How will the mice know it’s the right house?'),
          'A bright sign points the way through the flowers.'),
        stop('hill', 'How far can a mouse see?',
          idea('build', 'A mouse tower', 'Stack blocks to make a lookout. Can you add a step for tiny feet?'),
          idea('learn', 'A change of view', 'Look around from mouse height, then stand up. What can you see now that you couldn’t see before?'),
          'From the lookout, the mouse spots a winding trail of lights.'),
        stop('creek', 'Did you hear a squeak?',
          idea('listen', 'A quiet echo', 'Listen by a window. Copy the quietest sound you can hear.'),
          idea('custom', 'A bridge beat', 'Tap a rhythm with two fingers. Can a tiny mouse march to it all the way across the bridge?'),
          'Tap, tap! A little answer comes from the other side of the creek.'),
        stop('tree', 'What shall we call our new friend?',
          idea('custom', 'A mouse name', 'Give the mouse a name. Tell someone how she got it.'),
          idea('read', 'A story under the tree', 'Read a page to the mouse, or tell her the story in a picture. What would she point to?'),
          'The leaves whisper the mouse’s name all the way to the gate.'),
        stop('gate', 'Who came through the gate?',
          idea('custom', 'Tiny footsteps', 'Walk two fingers like mouse feet. Show them the way home across your other hand.'),
          idea('kindness', 'A mouse welcome', 'Think of a kind word to let the mice know they’re welcome. Squeak it softly.'),
          'A trail of tiny prints leads under the gate. Somebody heard you!')
      ]
    },
    {
      id: 'firefly-feast', version: 1, mapId: 'amor-grove',
      title: 'The Firefly Feast',
      intro: 'The mice have brought their friends! Play twice at each stop to get six places ready for a winter party. What shall we make first?',
      finish: 'Open the gate for supper',
      endingTitle: 'The smallest seat at the table',
      ending: 'The mouse saves the smallest seat for the firefly who started it all. Six lanterns glow as everyone sings. Which part will you tell Amor about next winter?',
      stops: [
        stop('gate', 'Who else shall we invite?',
          idea('custom', 'A surprise guest', 'Invent a guest with a funny voice. What do they say when the gate opens?'),
          idea('kindness', 'A friendly greeting', 'Choose someone to welcome to the feast. Tell them one thing you love about them.'),
          'The guests are gathering at the gate. Listen to all those happy voices!'),
        stop('cottage', 'What smells delicious?',
          idea('bake', 'Mouse muffins', 'Help a grown-up mash a banana for muffins, or stir pretend batter in an imaginary bowl.'),
          idea('custom', 'The tiniest seat', 'Make a place for the smallest guest. What could you use for a chair?'),
          'Three muffins are ready! Which one would a mouse choose?'),
        stop('garden', 'How shall we decorate?',
          idea('art', 'A string of lights', 'Draw a looping line across a sheet of paper. Hang a different colored light from each loop.'),
          idea('art', 'Pattern stars', 'Draw a star for the table. Decorate it with a pattern of dots and stripes.'),
          'Bright flags flutter above the flowers. The garden is ready for the party!'),
        stop('hill', 'Where will the musicians play?',
          idea('build', 'A stage for the band', 'Build a little stage with blocks. Who gets to play the drums?'),
          idea('celebrate', 'A winter chorus', 'Make up a winter song. Hum the first bit and let someone echo it back.'),
          'Music floats down from the hill. Even the fireflies are dancing!'),
        stop('creek', 'What will the creek bring?',
          idea('winter-walk', 'A winter color', 'On a walk or through a window, find a winter color to bring to the feast. Point to it or name it.'),
          idea('listen', 'A rain song', 'Tap your fingertips together like tiny drops of rain. Listen as the shower gets louder, then softer.'),
          'The creek adds its own little tune to the party.'),
        stop('tree', 'What shall we wish for?',
          idea('custom', 'A favorite moment', 'Tell someone about a moment in the Grove that made you smile. You can act it out too.'),
          idea('custom', 'A wish for next time', 'Wish for a new adventure. Where would you like to go with Amor?'),
          'The mice gather under a golden wish. Where will it take them next?')
      ]
    }
  ];
})();
