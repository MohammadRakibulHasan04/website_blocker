# Focus Guard - Distraction-Free Browsing Extension

🛡️ A Chrome extension for safe and undistracted browsing using a whitelist system.

## Features

- **Whitelist System**: Only access websites you explicitly allow
- **Easy Management**: Add or remove domains through a simple popup interface
- **Local Storage**: All whitelist data is saved locally on your device
- **Productivity Messages**: Blocked sites show motivational productivity content
- **Quick Access**: Add blocked domains to whitelist directly from the blocked page
- **Clean Interface**: Beautiful, modern design with gradient styling

## Installation

### Install in Chrome/Edge

1. **Download the Extension**

   - Download or clone this repository to your computer

2. **Open Extension Management**

   - Open Chrome/Edge
   - Navigate to `chrome://extensions/` (or `edge://extensions/` for Edge)
   - Enable "Developer mode" (toggle in top-right corner)

3. **Load the Extension**

   - Click "Load unpacked"
   - Select the folder containing the extension files
   - The Focus Guard extension should now appear in your extensions list

4. **Pin the Extension** (Optional but recommended)
   - Click the puzzle icon in your browser toolbar
   - Find "Focus Guard" and click the pin icon
   - This makes the extension easily accessible

## How to Use

### Managing Your Whitelist

1. **Click the extension icon** in your browser toolbar
2. **Add domains** by typing them in the input field (e.g., `github.com`, `stackoverflow.com`)
3. **Remove domains** by clicking the "Remove" button next to any domain
4. The whitelist is automatically saved to local storage

### Accessing Websites

- **Whitelisted domains**: Open normally without any restrictions
- **Non-whitelisted domains**: Redirected to a productivity message page
- **From blocked page**: You can add the domain to whitelist and continue

### Domain Format

When adding domains:

- Enter just the domain: `example.com`
- Don't include `https://` or `www.`
- Subdomains are automatically allowed (e.g., adding `google.com` allows `mail.google.com`)

## Default Whitelisted Domains

The extension comes with these pre-whitelisted domains:

- `google.com`
- `gmail.com`
- `docs.google.com`
- `drive.google.com`

You can remove these or add your own domains as needed.

## Files Structure

```
productivity/
├── manifest.json          # Extension configuration
├── background.js          # Background service worker (blocking logic)
├── popup.html            # Whitelist management UI
├── popup.css             # Popup styling
├── popup.js              # Popup functionality
├── blocked.html          # Blocked page UI
├── blocked.css           # Blocked page styling
├── blocked.js            # Blocked page functionality
├── icons/                # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md            # This file
```

## Creating Icons

The extension needs PNG icons in three sizes. You can:

1. **Use online tools** like:

   - [Favicon Generator](https://favicon.io/)
   - [CloudConvert](https://cloudconvert.com/svg-to-png) to convert the SVG

2. **Use image editing software** like:
   - GIMP (free)
   - Photoshop
   - Any PNG editor

Create these three sizes:

- `icon16.png` (16x16 pixels)
- `icon48.png` (48x48 pixels)
- `icon128.png` (128x128 pixels)

Or use the provided SVG as a template and convert it to PNG format.

## Permissions

The extension requires these permissions:

- **storage**: To save whitelist to local storage
- **tabs**: To manage tab navigation
- **webNavigation**: To intercept and block navigation to non-whitelisted sites
- **host_permissions**: To access all URLs for blocking

## Privacy

- All data is stored locally on your device
- No data is sent to external servers
- No analytics or tracking
- Your whitelist never leaves your browser

## Troubleshooting

**Extension not blocking sites:**

- Make sure the extension is enabled
- Refresh the page after adding/removing domains
- Check if developer mode is still enabled

**Can't access a site I whitelisted:**

- Check the domain format (no `www.` or `https://`)
- Try removing and re-adding the domain
- Open the popup to verify the domain is in the list

**Extension icon not showing:**

- The icons folder must contain icon16.png, icon48.png, and icon128.png
- Reload the extension after adding icons

## Customization

You can customize:

- **Blocked page design**: Edit `blocked.html` and `blocked.css`
- **Productivity quotes**: Modify the quotes array in `blocked.js`
- **Color scheme**: Update gradient colors in CSS files
- **Default whitelist**: Change default domains in `background.js`

## Technical Details

- Built for Manifest V3 (latest Chrome extension standard)
- Uses Chrome Storage API for data persistence
- Service worker for background processing
- No external dependencies

## Support

For issues or questions:

1. Check the browser console for errors (`F12`)
2. Verify all files are present in the extension folder
3. Try reloading the extension

## License

Free to use and modify for personal or commercial purposes.

---

**Stay focused. Stay productive. 🎯**
