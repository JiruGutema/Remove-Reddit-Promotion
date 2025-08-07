// Author: Jiru Gutema
// Date: 2023-10-01

// Remove Reddit Promotion Extension Content Script
// This script removes Reddit promotional elements from the page.
// It works by removing DOM elements related to Reddit promotions and observing for dynamic changes.


document.addEventListener('DOMContentLoaded', () => {
  const toggleSwitch = document.getElementById('toggleSwitch');

  // Load the saved state and set the switch
  browser.storage.local.get('isEnabled', (data) => {
    toggleSwitch.checked = data.isEnabled !== false; // default to true
  });

  // Save the state when the switch is toggled
  toggleSwitch.addEventListener('change', () => {
    browser.storage.local.set({ isEnabled: toggleSwitch.checked });
  });

});

let isEnabled = true;
let observer;

/**
 * Finds all elements matching a selector, searching inside nested Shadow DOMs.
 * @param {string} selector The CSS selector to match.
 * @param {Element} root The root element to start searching from.
 * @returns {Element[]} A list of found elements.
 */
function findAllInShadows(selector, root = document.body) {
  const results = [];

  // Search in the light DOM
  root.querySelectorAll(selector).forEach(el => results.push(el));

  // Search in all shadow roots
  root.querySelectorAll('*').forEach(el => {
    if (el.shadowRoot) {
      results.push(...findAllInShadows(selector, el.shadowRoot));
    }
  });

  return results;
}

/**
 * Removes all Reddit ad elements from the page.
 */
function removeRedditAds() {
  if (!isEnabled) return;

  const adSelectors = ['shreddit-dynamic-ad-link', 'shreddit-ad-post'];

  adSelectors.forEach(selector => {
    findAllInShadows(selector).forEach(el => el.remove());
  });
}

/**
 * Initializes the ad remover, sets up the observer, and listens for toggle changes.
 */
function init() {
  // Initial check from storage
  browser.storage.local.get('isEnabled', (data) => {
    isEnabled = data.isEnabled !== false; // Default to true
    if (isEnabled) {
      removeRedditAds();
      if (!observer) {
        observer = new MutationObserver(removeRedditAds);
        observer.observe(document.body, { childList: true, subtree: true });
      }
    }
  });

  // Listen for changes from the popup toggle
  browser.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && changes.isEnabled) {
      isEnabled = changes.isEnabled.newValue;
      if (isEnabled) {
        removeRedditAds(); // Run immediately on enable
        if (!observer) {
          observer = new MutationObserver(removeRedditAds);
        }
        observer.observe(document.body, { childList: true, subtree: true });
      } else {
        if (observer) {
          observer.disconnect();
          observer = null;
        }
      }
    }
  });
}

init();


