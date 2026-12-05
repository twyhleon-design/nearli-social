import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';

// Pages are read once so benchmarks do not measure disk reads.
const sources = new Map();
const read = path => {
  if (!sources.has(path)) sources.set(path, readFileSync(new URL('../' + path, import.meta.url), 'utf8'));
  return sources.get(path);
};
const storeKey = 'nearli_experience_v1';

// Loads a page of the site in jsdom and runs its inline script, as a browser
// would. External resources (images, fonts) are not fetched.
export function loadPage(file, storedState) {
  const dom = new JSDOM(read(file), {
    url: 'https://nearli-social.vercel.app/',
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    beforeParse(window) {
      if (storedState) window.localStorage.setItem(storeKey, JSON.stringify(storedState));
    },
  });
  const {window} = dom;
  const $ = selector => {
    const el = window.document.querySelector(selector);
    if (!el) throw new Error('Missing element: ' + selector);
    return el;
  };
  return {
    window,
    $,
    click(selector) {
      $(selector).click();
    },
    submit(selector) {
      $(selector).dispatchEvent(new window.Event('submit', {bubbles: true, cancelable: true}));
    },
    close() {
      window.close();
    },
  };
}

// A visitor who already passed the 18+ welcome dialog.
export const returningVisitor = {ageOk: true, name: 'Bench', activityFirstHome: true, tab: 'activities'};
