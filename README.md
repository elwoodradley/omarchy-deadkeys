# Dead Keys • Omarchy Typing Club

**Learn to type. Save the library.**

The zombies are coming for the books. Your keyboard is the only thing standing between them and the school library.

![Dead Keys](preview.png)

Click the little zombie on your Omarchy bar to join the club. Choose an animal, then try one of four ways to play.

- **Typing Lessons** — Find F and J and work up to full sentences at your own pace.
- **Survival** — Protect three books from hungry zombies. A perfect streak can win a book back.
- **Daily 10** — Take on ten new prompts each day.
- **Firefly Sprint** — Type a story for 60 seconds and watch the night sky light up.

Four local players can compete for speed, accuracy, improvement, survival and books collected. Earn a title from Key Scout to Midnight Legend, then save your scorecard. Stick it on the fridge. Send it to Grandma. Challenge Dad.

The widget opens a local HTML page in a separate Chromium app window.
No downloads during play, accounts, analytics or background service.

## Install

Requires an Omarchy shell with plugin support and a Chromium-based browser supported by omarchy-launch-webapp.

```sh
omarchy plugin add https://github.com/elwoodradley/omarchy-deadkeys
omarchy bar put io.github.elwoodradley.deadkeys --section right
```

## Play

Click the zombie and choose an animal. Rest your index fingers on F and J.
Follow the highlighted keys on a US QWERTY keyboard. Type each character
in order including spaces and capitals. A mistake lets you try again.
Use Esc to pause or resume. Clubhouse leaves the round.

* Lessons have ten prompts and no time limit. Pick any of eight stages.
* Daily 10 uses the selected stage with a sequence that changes at midnight UTC.
* Survival starts with three-letter words. Every six saves, words get longer up to eight or more letters. At 36 saves, Scouts bring capitalized phrases. At 42, Scholars bring short sentences. At 48, they bring longer sentences. Type the spaces and punctuation too. Scouts move a little faster, and longer prompts give you extra time. A zombie at the library steals one of three books. Type three prompts in a row without mistakes to recover a missing book. Lose all three and the round ends.

The offline vocabulary includes over 2,000 English words and word forms. Word rescue draws from the whole pool of words with three or more letters. Each lesson deals ten distinct prompts.

Progress and scores live in browser local storage for the game file.
Changing browser profiles or moving the file can make saves inaccessible.
The four animal profiles share a device. No personal information is needed.

## Remove

Run `omarchy plugin remove io.github.elwoodradley.deadkeys`.
Browser storage is managed separately by your browser.

MIT license. Game audio and seeded randomness adapted from the Omarchy Game Vibes template.

## My library

Each player earns a storybook every ten completed prompts across all modes,
up to twelve books. Open My library in the clubhouse to see your collection.
Two books unlock a shield and six unlock a second one. Each Survival round
starts with all unlocked shields. Each shield prevents one theft.
Progress starts with the first prompt saved in version 0.3.0.

## Browser checks

From the repository root run `python -m http.server 18742 --bind 127.0.0.1`
and open `http://127.0.0.1:18742/tests/game.html` in Chromium.

## Firefly Sprint

![Sample paragraph test](typing-test.png)

Choose **Typing test** to start a 60-second story. The first printable
character starts the clock. Copy the passage, including spaces and
punctuation. Red characters show mismatches. Keep typing or use Backspace
to correct them. The text scrolls automatically into the next story.
Esc and switching windows pause the clock.

WPM counts five correct characters left in the passage as one word.
Accuracy counts all correct printable attempts divided by all printable
attempts, including corrected mistakes. Backspace itself does not count.
Each five correct characters earn a firefly. Each fifteen add one library
save at the end. Story records are separate from earlier short tests.

## Family leaderboard

Choose Family leaderboard for five local rankings. Ties share a place.
Speed titles follow each player's best completed story test. Accuracy
uses the most accurate test, even if it was slower. Improvement measures
WPM gained since the first recorded test (the previous best for returning
players). Survival and books use existing game progress.

After a test, Save PNG downloads a card for that run with the animal
alias, title, speed, accuracy and date. No scores are uploaded.

![Example scorecard with fictional results](scorecard.png)
