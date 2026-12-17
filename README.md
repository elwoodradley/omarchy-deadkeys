# Dead Keys • Midnight Typing Club

An offline typing game for kids with a ghost button on the Omarchy bar.
The widget opens a local HTML page in a separate Chromium app window.
No downloads during play, accounts, analytics or background service.

![Dead Keys](preview.png)

## Install

Requires an Omarchy shell with plugin support and a Chromium-based browser supported by omarchy-launch-webapp.

```sh
omarchy plugin add https://github.com/elwoodradley/omarchy-deadkeys
omarchy bar put io.github.elwoodradley.deadkeys --section right
```

## Play

Click the ghost and choose an animal. Rest your index fingers on F and J.
Follow the highlighted keys on a US QWERTY keyboard. Type each character
in order including spaces and capitals. A mistake lets you try again.
Use Esc to pause or resume. Clubhouse leaves the round.

* Lessons have ten prompts and no time limit. Pick any of eight stages.
* Daily 10 uses the selected stage with a sequence that changes at midnight UTC.
* Survival speeds up as you rescue zombies. Lose a heart when one reaches the fence.

Progress and scores live in browser local storage for the game file.
Changing browser profiles or moving the file can make saves inaccessible.
The four animal profiles share a device. No personal information is needed.

## Remove

Run `omarchy plugin remove io.github.elwoodradley.deadkeys`.
Browser storage is managed separately by your browser.

MIT license. Game audio and seeded randomness adapted from the Omarchy Game Vibes template.
