# Remove Reddit Promotion

A lightweight Firefox and Chrome extension that removes promotional ad content from your Reddit browsing experience, helping you focus on organic content.

## Features

*   **Complete Ad Removal**: Eliminates sponsored posts and promotional links from your Reddit feed.
*   **Real-time Detection**: Automatically removes ads as they are dynamically loaded while you scroll.
*   **Shadow DOM Support**: Effectively finds and removes ads even when they are nested within Shadow DOM trees.
*   **Toggle On/Off**: Easily enable or disable the ad removal from the extension's popup.
*   **Minimal Footprint**: Lightweight code with no external dependencies, ensuring minimal performance impact.

## How It Works

The extension uses a content script to:

*   Target specific Reddit ad elements using selectors like `shreddit-dynamic-ad-link` and `shreddit-ad-post`.
*   Search within the page's Shadow DOM to find all ad elements.
*   Remove the identified ad elements from the page.
*   Monitor for new elements being added to the page and removes them if they are ads.

## Technical Details

*   **Manifest Version**: 2
*   **Permissions**: `storage` (to save the toggle state), `activeTab` (to run on Reddit).
*   **Content Script**: Runs on all Reddit pages (`*://www.reddit.com/*`).

## Browser Compatibility

*   Firefox
*   Chrome

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## License

MIT License

## Author

**Jiru Gutema**
Email: [jirudagutema@gmail.com](mailto:jirudagutema@gmail.com)

## Disclaimer

This extension is not affiliated with Reddit. Use at your own discretion.

