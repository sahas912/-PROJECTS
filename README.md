# Droppy — Desktop Hydration Companion 💧

Droppy is a desktop companion built with Electron. An animated pet lives on the desktop, while configurable reminders and a local hydration log help users build a simple water-tracking habit.

> **Project status:** Active personal/portfolio project. The core hydration calculations have automated unit tests. The full Electron desktop experience still needs manual testing on each target operating system before a production release.

## Features

### Desktop companion
- Animated pet with selectable skins, themes, and accessories
- Click interactions, moods, movement modes, and mini-games
- Frameless, transparent desktop window with saved position
- Optional always-on-top behavior and startup preference

### Hydration tracking
- Log water manually in 100 ml, 200 ml, 250 ml, or 500 ml increments
- Set a configurable daily goal (250–10,000 ml)
- View today's logged total, remaining amount, and goal progress
- Review a seven-day summary and today's individual entries
- Export locally recorded hydration entries to CSV
- Keep hydration history locally between application sessions

### Reminders and settings
- Enable or disable reminders
- Choose a 15, 30, 45, or 60 minute reminder interval
- Customize reminder text and snooze from the pet
- Configure pet size, opacity, movement, mood, and appearance

## Screenshots

Screenshots are not included in this source archive yet. Add genuine screenshots of the running application to a `screenshots/` directory and embed them here before publishing the repository if you want a visual project preview.

## Requirements

- Node.js 22.12.0 or newer
- npm (included with Node.js)
- A supported desktop environment for Electron

## Run locally

```bash
git clone https://github.com/YOUR-USERNAME/droppy-desktop-water-pet.git
cd droppy-desktop-water-pet
npm ci
npm start
```

You can also download the repository ZIP from GitHub, extract it, and run `npm ci` followed by `npm start` inside the project directory.

## Quality checks

Run the automated hydration helper tests:

```bash
npm test
```

Check JavaScript syntax:

```bash
npm run check
```

GitHub Actions runs both checks on pushes and pull requests.

## Project structure

```text
.
├── .github/workflows/   # Automated GitHub Actions checks
├── assets/              # Pet artwork and skin assets
├── tests/               # Node.js unit tests
├── ball.html            # Ball mini-game window
├── ballPreload.js       # Restricted bridge for ball game
├── ballScript.js        # Ball mini-game behavior
├── footprints.html      # Footprint animation window
├── footprintsPreload.js # Restricted bridge for footprints
├── footprintsScript.js  # Footprint animation behavior
├── hydration.js         # Pure hydration validation and data helpers
├── index.html           # Main desktop pet interface
├── main.js              # Electron main process and IPC handlers
├── preload.js           # Restricted bridge for the pet renderer
├── script.js            # Pet interactions and animations
├── settings.html        # Settings and hydration dashboard
├── settingsPreload.js   # Restricted settings/hydration bridge
├── settingsScript.js    # Settings and hydration dashboard behavior
└── style.css            # Application styling and animations
```

## Data, privacy, and accuracy

- Hydration records and preferences are stored locally on the user's computer through `electron-store`.
- Droppy does not independently detect or measure water consumption. Only quantities explicitly entered by the user count toward the logged total.
- Displaying or dismissing a reminder does **not** add water to the hydration total.
- The default daily goal is an example setting, not medical advice or a personalized recommendation. Individual hydration needs vary.
- The application does not require a Droppy account or a cloud hydration service.

## Security notes

Renderer processes use Electron context isolation and do not enable Node.js integration. Renderer access to privileged operations is exposed through limited preload APIs. Continue to validate all new IPC inputs in the main process and avoid committing personal data, secrets, or generated build files.

## Technology

- Electron
- HTML, CSS, and JavaScript
- `electron-store` for local persistence
- Node.js built-in test runner
- GitHub Actions for automated checks

## Known limitations

- Automated tests currently cover the pure hydration validation, summary helper, and CSV serialization logic; they do not launch Electron or test the full UI.
- Full runtime testing and packaged installer builds have not yet been verified on Windows, macOS, and Linux.
- The app's startup behavior and some desktop integration features may vary by operating system.
- Screenshots and release binaries are not included in this source repository archive.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the development workflow. Please report security concerns privately; see [SECURITY.md](SECURITY.md).

## License

This project is distributed under the MIT License. See [LICENSE](LICENSE). Check that you have the right to redistribute all bundled artwork and third-party assets before publishing a public repository.
