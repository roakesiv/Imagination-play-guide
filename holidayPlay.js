// The dates belong to this family story. The tradition notes and the
// made-up games are separate so a grown-up can read just one or both.
window.holidayPlay = (() => {
  const sun = ['NASA · Our seasons', 'https://spaceplace.nasa.gov/seasons/en/'];
  const newYear = ['VisitScotland · Hogmanay', 'https://www.visitscotland.com/things-to-do/events/christmas-winter-festivals/hogmanay'];
  const nights = [
    {
      id: 'shadow', title: 'The Sun Keeper’s shadow', activityId: 'learn', icon: '☀️',
      theme: 'Returning sunlight', source: ['NASA · Solstices', 'https://science.nasa.gov/earth/earth-observatory/winter-and-summer-solstice-6125/'],
      learn: 'In December our half of Earth tilts away from the Sun. Here in the Northern Hemisphere, the winter solstice gives us the least daylight. Then the days begin to grow longer.',
      story: '“My shadow stretched all the way to the cottage! Can yours reach it too?”',
      kit: '5 min · A flashlight, a toy and a wall',
      steps: ['Stand the toy near the wall. Shine a flashlight past it onto the wall, away from faces.',
        'Lower the light, then raise it. Which way does the shadow move? Try making the longest shadow you can.'],
      result: 'A long shadow points the way to a lantern.'
    },
    {
      id: 'feast', title: 'A feast for tiny guests', activityId: 'celebrate', icon: '🍲',
      theme: 'A Norse midwinter feast',
      source: ['Swedish History Museum · Midwinter feasts', 'https://historiska.se/en/explore-history/history-hub/history-of-scandinavian-christmas-traditions/'],
      learn: 'Jól is an Old Norse name for a midwinter celebration. In Scandinavia people gathered to feast. What would it feel like to see friends arrive on a dark evening?',
      story: '“Mouse is here, and she’s brought a friend smaller than a pea! What shall we serve?”',
      kit: '5 min · Toys and pretend food',
      steps: ['Set two places for toys. Make tiny bowls with your hands or draw the plates.',
        'Invent a magical dish for each guest. Take turns guessing what it tastes like.'],
      result: 'The tiniest guest has the biggest smile. There’s room at the table for everyone.'
    },
    {
      id: 'evergreen', title: 'Evergreen suncatcher', activityId: 'art', icon: '🌲',
      theme: 'Green in winter',
      source: ['Oklahoma State University · Evergreens', 'https://extension.okstate.edu/fact-sheets/selecting-evergreen-trees'],
      learn: 'Evergreen trees keep green leaves through winter. Even an evergreen replaces old leaves, just a few at a time. Can you find a green tree from a window?',
      story: '“I want to keep a piece of green light in my window. Could you catch one?”',
      kit: '5–10 min · Green tissue or thin paper and tape',
      steps: ['Tear a few triangles. Arrange them like branches on a clear sheet or a strip of tape.',
        'Hold your tree near a window. Try overlapping two pieces. What happens to the green?'],
      result: 'A green window glows above the cottage door.'
    },
    {
      id: 'log', title: 'A log full of wishes', activityId: 'art', icon: '🪵',
      theme: 'The Yule log and the hearth',
      source: ['Labayru Foundation · The Yule log', 'https://www.labayru.eus/en/basque-ethnography-at-a-glance/the-yule-log/'],
      learn: 'In parts of the Basque Country, families once burned a special log in the hearth on Christmas Eve. A hearth is the floor of a fireplace. Our wishing log is made of paper.',
      story: '“One of my wishes is hiding in the bark. Can we tuck yours beside it?”',
      kit: '5 min · Paper and a crayon',
      steps: ['Draw a wish on one side. Turn the paper over and draw wiggly bark lines.',
        'Roll it into a log with the wish inside. Warm your hands over an imaginary fire. Use pretend flames only.'],
      result: 'The log crackles in our story. A wish is safe inside.'
    },
    {
      id: 'kindness', title: 'A kindness gift', activityId: 'kindness', icon: '💗',
      theme: 'Christmas and generosity',
      source: ['English Heritage · Christmas gifts', 'https://www.english-heritage.org.uk/christmas/victorian-christmas-traditions/'],
      learn: 'Many families give gifts at Christmas. In Victorian Britain children sometimes found little presents in stockings. What could we give that would never fit in a stocking?',
      story: '“There’s an empty space under the tree. I think it’s just the size of a kind deed.”',
      kit: '2–5 min · Just you',
      steps: ['Think of someone who could use a hand. Offer to tidy a spot, bring a book or tell a joke.',
        'Give the gift together. What did you notice about the person you helped?'],
      result: 'A friendship light shines beside the gate.'
    },
    {
      id: 'song', title: 'Sing to a tree', activityId: 'celebrate', icon: '🎶',
      theme: 'Wassailing in an orchard',
      source: ['National Trust · Wassailing', 'https://www.nationaltrust.org.uk/discover/history/art-collections/wassailing-ritual-and-revelry'],
      learn: 'In parts of England, orchard wassailers sing to fruit trees and wish them a good harvest. Some make quite a racket! Our little tree song can be a whisper.',
      story: '“The Wish Tree keeps tapping its branches. Listen! I think it needs a chorus.”',
      kit: '2 min · A tree to see or imagine',
      steps: ['Choose a tree and tap a rhythm on your knees. Sing a wish for its branches.',
        'Let someone else be the tree and sing an answer. Trade places.'],
      result: 'A branch taps back in perfect time.'
    },
    {
      id: 'creature', title: 'Riders in the wind', activityId: 'celebrate', icon: '🌙',
      theme: 'The Wild Hunt · folklore',
      source: ['University of Bristol · Wild Hunt folklore (PDF)', 'https://research-information.bris.ac.uk/files/38162196/WildHunt_first_edit.pdf'],
      learn: 'Some European tales imagine a strange company rushing through the night. People tell many versions of these Wild Hunt stories. Our riders are friendly and entirely imaginary.',
      story: '“Whoosh! Who just flew over the roof with a parcel for Mouse?”',
      kit: '3–5 min · Voices or drawing paper',
      steps: ['Invent a creature that rides on the wind. Give it an unusual tail and make its flying sound.',
        'Take turns telling what is in the parcel and how the creature lands.'],
      result: 'Soft paws touch down beside the trail. Mouse has a visitor.'
    },
    {
      id: 'paper-lantern', title: 'A lantern to guide us home', activityId: 'art', icon: '🏮',
      theme: 'A welcoming light',
      learn: 'A light in a window can help someone find their way home. Which parts of a paper lantern let light through? Try a little experiment with a gap and a fold.',
      story: '“The path bends here. Could you make a light that Mouse can see around the corner?”',
      kit: '5–10 min · Paper, crayons and tape',
      steps: ['Draw doors and windows on a sheet of paper. Fold it like a fan, then open it a little.',
        'Curve the paper into a lantern and tape the ends. Hold it against a bright window. Keep paper away from flames.'],
      result: 'A golden gleam reaches all the way around the bend.'
    },
    {
      id: 'mouse-shelter', title: 'A shelter for Mouse', activityId: 'build', icon: '🐭',
      theme: 'Winter wildlife',
      learn: 'Imagine winter from a mouse’s height. Where might a little creature get out of the wind and rain? Think of spaces under a bush or beside a fallen log.',
      story: '“Mouse’s whiskers are dripping! Can you build her a dry spot before the next shower?”',
      kit: '5–10 min · Blocks or LEGO and a pretend mouse',
      steps: ['Make two walls and leave an entrance just wide enough for Mouse.',
        'Add a roof. Wiggle your fingers like rain and check for gaps. Keep this home indoors for a toy.'],
      result: 'Mouse curls up dry and cozy as the rain pats the roof.'
    },
    {
      id: 'memory-star', title: 'A star to remember', activityId: 'art', icon: '⭐',
      theme: 'Mothers’ Night and memory',
      source: ['World Archaeology · Bede’s account', 'https://doi.org/10.1080/00438243.2018.1515655'],
      learn: 'An English writer named Bede recorded an old name, Mothers’ Night, around Christmas Eve. We know very little about what people did. Today’s memory star is our own way to remember someone who cared for us.',
      story: '“I remember a warm blanket on a chilly night. What little kindness do you remember?”',
      kit: '5 min · Paper and a pencil',
      steps: ['Draw a big star. Add a picture of a caring moment or choose a color for it.',
        'Keep the memory quietly or tell someone the story. Your star can stay on paper.'],
      result: 'One small star brings a warm moment back to the Grove.'
    },
    {
      id: 'wish-chain', title: 'A chain of wishes', activityId: 'art', icon: '🔗',
      theme: 'Hogmanay in Scotland', source: newYear,
      learn: 'In Scotland, Hogmanay is the celebration of the last day of the year. People can gather to welcome the new year together. Our wish chain joins something we remember to something we hope for.',
      story: '“Can we join the old year to the new one with two little loops?”',
      kit: '5 min · Two paper strips, pencil and tape',
      steps: ['Draw a favorite moment on one strip and a hope for the new year on the other.',
        'Tape one into a ring. Pass the other through it and close the second ring. Who wants to add a link?'],
      result: 'The old year gives the new year a little swing.'
    },
    {
      id: 'door', title: 'Open the magical wish door', activityId: 'celebrate', icon: '🚪',
      theme: 'First-footing and new beginnings', source: newYear,
      learn: 'In Scotland’s first-footing tradition, the first visitor to enter a home in the new year can bring a gift for good luck. Who might be the first guest in our pretend cottage?',
      story: '“Knock, knock! Someone has a wish to bring through the door. Will you answer?”',
      kit: '3 min · A pretend doorway',
      steps: ['Make a doorway with your arms. Invite a toy or a family member to knock.',
        'Welcome your visitor. Have them bring an imaginary gift for the year ahead, then swap roles.'],
      result: 'The wish door swings open. A ribbon of morning light spills across the path.'
    }
  ];
  nights.forEach((item, index) => {
    item.number = index + 1;
    item.date = index < 11 ? 'Dec ' + (21 + index) : 'Jan 1';
  });

  const magic = [
    {
      id: 'earth-sun', title: 'A little Earth and Sun', activityId: 'learn', icon: '🌎',
      theme: 'Why winter days are short', source: sun,
      learn: 'Earth spins on a tilted axis. As Earth travels around the Sun, that tilt gives us longer days in one part of the year and shorter days in another.',
      story: '“Can we fit a winter day and a summer day on one little ball?”',
      kit: '5 min · Ball, tape and flashlight',
      steps: ['Put a tape dot above the middle of a ball. A grown-up holds the flashlight steady toward the ball, away from eyes.',
        'Tip the top away from the light. Spin the ball slowly around its tilted axis. Count how long your dot stays in the light.',
        'Now tip the top toward the light and spin at the same speed. Which day lasted longer?'],
      result: 'A tiny planet turns from night to day in your hands.'
    },
    nights[0], nights[2],
    {
      id: 'winter-sun', title: 'Catch a winter sun', activityId: 'art', icon: '🌞',
      theme: 'Light and color',
      learn: 'Thin tissue lets some light through. Try looking at one layer, then two. Where do you see the brightest patch?',
      story: '“Our window needs a sunrise even on a cloudy day. What colors shall we borrow?”',
      kit: '5–10 min · Tissue, tape and a window',
      steps: ['Tear warm colors into rays. Arrange them around a circle on a clear sheet.',
        'Tape them in place. Hold the picture near a window and try crossing one ray over another.'],
      result: 'A little sun shines through the cottage window.'
    },
    nights[3], nights[7], nights[9], nights[10],
    {
      id: 'coast', title: 'Light on the Central Coast', activityId: 'art', icon: '🌿',
      theme: 'Winter colors',
      learn: 'Look for the winter you can see from here. A wet path, green hillside or patch of fog might change the colors in your view.',
      story: '“The sky has lent the creek a color. Can you find it before it changes?”',
      kit: '5 min · Window, paper and crayons',
      steps: ['Choose three colors you can see outside. Draw a little stripe of each.',
        'Draw the same view in pretend sunshine or rain. Which colors did you change?'],
      result: 'The Grove has a new winter palette.'
    }
  ];
  return { nights, magic };
})();
