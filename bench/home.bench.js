import {test} from 'vitest';
import {loadPage, returningVisitor} from './page.js';

// The public page (index.html) renders every view by building an HTML string
// and assigning it to innerHTML on each interaction. These benchmarks drive the
// real inline script through user interactions.

test('index.html', async ({bench}) => {
  await bench('boot: parse page and first render', () => {
    loadPage('index.html', returningVisitor).close();
  }).run();

  const tabs = loadPage('index.html', returningVisitor);
  await bench('render every tab', () => {
    for (const tab of ['discover', 'activities', 'matches', 'chat', 'me']) {
      tabs.click(`[data-action="tab"][data-val="${tab}"]`);
    }
  }).run();
  tabs.close();

  const deck = loadPage('index.html', {...returningVisitor, tab: 'discover'});
  await bench('discover: pass through the full deck', () => {
    // 8 demo profiles, then the empty state offers a reset.
    for (let i = 0; i < 8; i++) deck.click('[data-action="pass"]');
    deck.click('[data-action="reset"]');
  }).run();
  deck.close();

  const filters = loadPage('index.html', {...returningVisitor, tab: 'discover'});
  const saveFilters = (sex, min, max, radius) => {
    filters.click('[data-action="filters"]');
    filters.click(`[data-action="sex-filter"][data-val="${sex}"]`);
    filters.$('#ageMin').value = min;
    filters.$('#ageMax').value = max;
    filters.$('#radiusFilter').value = radius;
    filters.click('[data-action="save-filters"]');
  };
  await bench('discover: edit and save filters', () => {
    saveFilters('女', '24', '32', '20');
    saveFilters('全部', '23', '38', '30');
  }).run();
  filters.close();

  const plans = loadPage('index.html', returningVisitor);
  await bench('activities: open plan details and filter', () => {
    plans.click('[data-action="plan-info"]');
    plans.click('[data-action="dismiss"]');
    plans.click('[data-action="activity-filter"]');
    plans.click('[data-action="pick-type"]');
    plans.click('[data-action="activity-filter"]');
    plans.click('[data-action="dismiss"]');
  }).run();
  plans.close();

  const journey = loadPage('index.html', returningVisitor);
  await bench('journey: onboard, like everyone, chat', () => {
    // Clearing local data returns to the welcome dialog with the default
    // state, so every iteration does the same work.
    journey.click('[data-action="tab"][data-val="me"]');
    journey.click('[data-action="clear-data"]');
    journey.click('[data-action="clear-confirm"]');
    journey.$('#agreeAge').checked = true;
    journey.$('#startName').value = 'Bench';
    journey.click('[data-action="start"]');
    journey.click('[data-action="tab"][data-val="discover"]');
    for (let i = 0; i < 8; i++) journey.click('[data-action="like"]');
    journey.click('[data-action="tab"][data-val="chat"]');
    for (let i = 0; i < 5; i++) {
      journey.$('#chatInput').value = 'Hello number ' + i;
      journey.submit('#chat-form');
    }
  }).run();
  journey.close();
});
