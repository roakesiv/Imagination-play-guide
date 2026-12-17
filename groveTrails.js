(() => {
  'use strict';

  function place(id, name, x, y, activityIds, invitation) {
    return { id, name, x, y, activityIds, invitation };
  }

  // The map and traveler share these cubic Bézier curves in map coordinates.
  function graph(data) {
    const { places, edges } = data;
    const byId = Object.fromEntries(places.map(stop => [stop.id, stop]));
    const activityPlaces = new Map();
    for (const stop of places) {
      for (const activityId of stop.activityIds) activityPlaces.set(activityId, stop.id);
    }

    function edge(from, to) {
      return edges.find(trail => (trail.from === from && trail.to === to) || (trail.from === to && trail.to === from));
    }

    function isOpen(trail, landmarks = []) {
      return !trail.requires || landmarks.includes(trail.requires);
    }

    function neighbors(placeId, landmarks) {
      const adjacent = [];
      for (const trail of edges) {
        if (!isOpen(trail, landmarks)) continue;
        if (trail.from === placeId) adjacent.push(trail.to);
        if (trail.to === placeId) adjacent.push(trail.from);
      }
      return adjacent;
    }

    function route(from, to, landmarks) {
      if (!Object.hasOwn(byId, from) || !Object.hasOwn(byId, to)) return [];
      const queue = [[from]];
      const seen = new Set([from]);
      for (const path of queue) {
        const last = path[path.length - 1];
        if (last === to) return path;
        for (const next of neighbors(last, landmarks)) {
          if (seen.has(next)) continue;
          seen.add(next);
          queue.push([...path, next]);
        }
      }
      return [];
    }

    return { ...data, byId, edge, isOpen, neighbors, route, placeForActivity: id => activityPlaces.get(id) };
  }

  const grove = graph({
    id: 'amor-grove', name: 'Amor’s Grove', start: 'gate',
    terrain: 'grove/trail-country.webp',
    description: 'A bird’s-eye map of Amor’s Grove, from Lantern Gate to Islay Hill.',
    discoveryTitle: activity => activity.landmark.title,
    places: [
      place('gate', 'Lantern Gate', 49, 84, ['kindness', 'custom']),
      place('tree', 'Wish Tree', 23, 59, ['pine-cone', 'read']),
      place('cottage', 'Creek Cottage', 77, 62, ['clean-up', 'new-food', 'bake']),
      place('creek', 'Listening Creek', 21, 32, ['winter-walk', 'listen', 'water-drop']),
      place('garden', 'Wand Garden', 76, 33, ['flower-wand', 'art']),
      place('hill', 'Islay Hill', 48, 13, ['build', 'learn', 'celebrate'])
    ],
    skillPlaces: {
      'art-stories': 'tree', nature: 'creek', magic: 'garden', holiday: 'hill',
      imagination: 'gate', 'make-magic': 'hill', 'help-house': 'cottage', 'bake-eat': 'cottage'
    },
    edges: [
      { id: 'gate-tree', from: 'gate', to: 'tree', controls: [[44, 72], [27, 79]] },
      { id: 'gate-cottage', from: 'gate', to: 'cottage', controls: [[61, 84], [60, 66]] },
      { id: 'meadow-path', name: 'Meadow Path', from: 'tree', to: 'cottage', controls: [[40, 62], [56, 52]] },
      { id: 'tree-creek', from: 'tree', to: 'creek', controls: [[12, 48], [32, 45]] },
      { id: 'cottage-garden', from: 'cottage', to: 'garden', controls: [[65, 51], [87, 47]] },
      { id: 'creek-hill', from: 'creek', to: 'hill', controls: [[20, 22], [42, 26]] },
      { id: 'garden-hill', from: 'garden', to: 'hill', controls: [[76, 20], [54, 27]] },
      { id: 'firefly-crossing', name: 'Firefly Crossing', from: 'tree', to: 'garden',
        controls: [[44, 54], [53, 41]], requires: 'wish-tree-charm', fireflies: true }
    ],
    seals: { gate: '✦', tree: '❧', cottage: '⌂', creek: '≈', garden: '✿', hill: '▴' },
    scenery: {
      'wish-tree-charm': [13, 51, 7], 'reading-basket': [34, 59, 8],
      'wand-shop': [86, 25, 13], 'gallery-picture': [63, 28, 8],
      'cottage-windows': [86.25, 56.10, 1.7], 'tasting-bowl': [67, 63, 7], 'bread-basket': [86, 64, 7],
      'listening-bench': [15, 27, 10], 'creek-water-table': [32, 32, 9], 'creek-field-sign': [10, 34, 7],
      'clearing-workshop': [61, 13, 11], 'discovery-book': [36, 15, 7], 'celebration-lantern': [49, 5, 7],
      'friendship-lantern': [38, 80, 8], 'family-star': [61, 84, 8]
    }
  });

  // A provisional play layout for River Valley. Both bridges are open from the start.
  const village = graph({
    id: 'river-village', name: 'River Village', start: 'square',
    terrain: 'grove/river-village.webp',
    description: 'A play map of River Village. Two bridges link the paths on either bank.',
    discoveryTitle(activity) {
      return activity.landmark.name + ' · ' + this.byId[this.placeForActivity(activity.id)].name;
    },
    places: [
      place('square', 'Town Square', 27, 80, ['kindness', 'clean-up', 'celebrate'],
        'Let’s get the square ready for friends. Shall we tidy up, lend a hand or plan a celebration?'),
      place('bakery', 'Bakery', 74, 80, ['bake', 'new-food'],
        'Mmm, I smell warm bread! What could we bake or taste together?'),
      place('loft', 'Art Loft', 76, 50, ['read', 'art', 'custom'],
        'Look out over the rooftops. What shall we draw, read or pretend today?'),
      place('riverbank', 'Riverbank', 22, 50, ['winter-walk', 'listen'],
        'I can hear the water ripple. Shall we listen for other sounds or take a nature walk?'),
      place('workshop', 'Workshop', 26, 20, ['build', 'pine-cone', 'learn'],
        'The workbench is clear. What could we build, paint or figure out together?'),
      place('well', 'Wishing Well', 73, 20, ['flower-wand', 'water-drop'],
        'The water sparkles like magic! Want to make a flower wand or try a water experiment?')
    ],
    skillPlaces: {
      'art-stories': 'loft', nature: 'riverbank', magic: 'well', holiday: 'square',
      imagination: 'loft', 'make-magic': 'workshop', 'help-house': 'square', 'bake-eat': 'bakery'
    },
    edges: [
      { id: 'south-bridge', name: 'South Bridge', from: 'square', to: 'bakery', controls: [[40, 80], [60, 80]] },
      { id: 'bank-path', from: 'square', to: 'riverbank', controls: [[43, 67], [9, 64]] },
      { id: 'bakers-lane', from: 'bakery', to: 'loft', controls: [[62, 67], [92, 67]] },
      { id: 'workshop-lane', from: 'riverbank', to: 'workshop', controls: [[38, 38], [11, 34]] },
      { id: 'well-path', from: 'loft', to: 'well', controls: [[63, 40], [94, 35]] },
      { id: 'north-bridge', name: 'North Bridge', from: 'workshop', to: 'well', controls: [[40, 20], [60, 20]] }
    ],
    seals: { square: '✦', bakery: '⌂', loft: '✎', riverbank: '≈', workshop: '⚒', well: '❋' },
    scenery: {
      'friendship-lantern': [14, 78, 8], 'cottage-windows': [9.4, 70.1, 2.8], 'celebration-lantern': [39, 74, 8],
      'tasting-bowl': [62, 76, 8], 'bread-basket': [86, 78, 8],
      'gallery-picture': [89, 46, 8], 'reading-basket': [64, 48, 8], 'family-star': [71, 36, 8],
      'listening-bench': [10, 46, 10], 'creek-field-sign': [35, 50, 8],
      'clearing-workshop': [13, 17, 11], 'wish-tree-charm': [38, 15, 7], 'discovery-book': [29, 6, 8],
      'wand-shop': [86, 14, 13], 'creek-water-table': [61, 18, 9]
    }
  });

  // Existing Grove-only callers still use the default graph directly.
  window.groveTrails = { ...grove, maps: { [grove.id]: grove, [village.id]: village } };
})();
