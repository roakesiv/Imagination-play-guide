// Kept inside the closed parent guide section, away from all play controls.
window.setupQuestSettings = function ({ state, side, element, link }) {
  const settings = document.getElementById('quest-settings');
  const panel = document.getElementById('quest-resets');
  const button = text => {
    const node = element('button', '', text);
    node.type = 'button';
    return node;
  };

  function choices(saved) {
    const items = [];
    const story = state.winter.current(saved);
    if (story) {
      const sparks = Object.values(story.slots).reduce((n, value) => n + value, 0);
      if (sparks) items.push({
        key: 'winter', title: story.story.title,
        score: 'Guided adventure · ' + sparks + ' of ' + (2 * story.story.stops.length) + ' sparks',
        effect: 'Start this same story with all six lanterns dark. Any open guided visit will close. Earlier games stay in their reports and cannot light these lanterns again.'
      });
    }
    const quest = state.quest(saved);
    if (quest.runId && quest.gems) items.push({
      key: 'classic', title: quest.story.title,
      score: 'Explore & Play · ' + quest.gems + ' of ' + quest.goal + ' quest gems',
      effect: 'Start this adventure in the same season with zero quest gems and all tasks unchecked. Any open visit will close. Unfinished cards and project steps carry over.'
    });
    for (const key of state.side.keys) {
      const run = state.side.current(saved, key);
      if (run?.count) items.push({
        key, title: side.title(key), score: 'Side quest · ' + side.tally(key, run),
        effect: 'Start with an empty collection for this goal. Only new play will count. ' +
          (run.complete ? 'You keep your star and begin the next round.' : 'The current round starts over.')
      });
    }
    return items;
  }

  function review(saved, item) {
    const title = element('h3', '', 'Reset ' + item.title + '?');
    title.tabIndex = -1;
    const label = element('label');
    const check = element('input');
    check.type = 'checkbox';
    label.append(check, 'I understand this reset cannot be undone.');
    const cancel = button('Cancel');
    const confirm = button('Reset this quest');
    confirm.className = 'confirm-reset';
    confirm.disabled = true;
    check.onchange = () => { confirm.disabled = !check.checked; };
    cancel.onclick = () => show('Nothing was reset.');
    confirm.onclick = async () => {
      if (!settings.open || !check.checked || confirm.disabled) return;
      check.disabled = cancel.disabled = confirm.disabled = true;
      const done = await state.restartQuest(item.key, saved);
      if (!confirm.isConnected || !settings.open) return;
      show(done ? item.title + ' is ready to play again.' :
        'Nothing was reset. Progress changed or the browser could not save. Review the latest progress before trying again.');
    };
    const controls = element('div', 'reset-actions');
    controls.append(cancel, confirm);
    panel.replaceChildren(title, element('p', '', item.score), element('p', '', item.effect), label, controls);
    title.focus();
  }

  function show(message) {
    const saved = state.read();
    const items = choices(saved);
    panel.replaceChildren();
    if (message) {
      const status = element('p', 'reset-status', message);
      status.tabIndex = -1;
      panel.append(status);
      status.focus();
    }
    if (!state.storageAvailable()) {
      panel.append(element('p', '', 'Resets are unavailable because this browser cannot save progress.'));
    } else if (!items.length) {
      panel.append(element('p', '', 'There are no quests with progress to reset.'));
    } else {
      for (const item of items) {
        const row = element('div', 'reset-choice');
        const copy = element('div');
        copy.append(element('strong', '', item.title), element('span', '', item.score));
        const open = button('Review reset');
        open.setAttribute('aria-label', 'Review reset for ' + item.title);
        open.onclick = () => review(saved, item);
        row.append(copy, open);
        panel.append(row);
      }
    }
    panel.append(link('Back to Quests', '#quests', 'guide-link'));
  }

  settings.addEventListener('toggle', () => {
    if (settings.open) show();
    else panel.replaceChildren();
  });
  // Do not leave a checked confirmation waiting when someone comes back.
  const close = () => { settings.open = false; panel.replaceChildren(); };
  window.addEventListener('hashchange', close);
  window.addEventListener('pagehide', close);
};
