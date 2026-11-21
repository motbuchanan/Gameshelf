# Creature Daycare Plan v1.1 (Nov 14 2026)

Goal: a daycare game where the player cares for his own 16 creatures through scheduled days, with real juggling and no way to lose.
For: the shelf's youngest player, on his iPad. "He loves it" means he replays days to beat his hearts, reads every creature's story pages, and asks for more things to build.
Approach: one flat file, daycare.html, in the Game Shelf repo root. Built in four phases. Mot put it on the shelf for the player after the Guide wiring (Nov 14 2026); later phases ship as updates.
Files: daycare.html (the whole game), daycare-plan.md (this plan and its ledger), creature-guide.html (the Creature Guide, owned by its own build, must sit in the same folder).

## Decided (by Mot, Nov 13 and 14 2026)
- Challenge version: juggle several creatures at once. Not a passive tap-the-need pet.
- Unmet needs escalate: calm, fussy, loud. Loud bothers creatures standing close. A day cannot be lost. Each creature goes home with 1 to 3 hearts.
- Creatures move around a daycare room with objects and activities.
- Tap to care for now. Two-tap (tap creature, then tap where to send it) is parked for later.
- Friendship plus growing up: hearts build a bond with each creature. Bond levels unlock its story and a learned skill.
- A currency earned from play pays for building and upgrades. Creatures make requests. The player chooses what to build.
- Daily shift on a posted schedule plus one invite slot. Game days, playable back to back.
- Stuck moments can happen on any task, not only schoolwork. Different issues practice different things.
- Flat files in the shelf repo.

## Creature Guide wiring (decided Nov 14 2026, built in v0.2)
- The creatures he designs in the Creature Guide are the roster. The daycare reads the Guide's own save every time the front desk opens. It never writes, changes or deletes that save.
- Stand-ins fill spots up to 16. Each new arrival he designs takes the place of a stand-in. More than 16 is fine.
- The Guide's drawing code (bodySVG and helpers) is lifted unchanged into daycare.html as the CG module, so creatures look exactly as designed. If the Guide's drawing code changes, re-lift it.
- "Creature Maker" on the front desk opens creature-guide.html inside the daycare with a Back bar. This is where new arrivals get designed.
- "Meet" on the sign-in sheet shows the creature's Guide page: bio, what it knows, who it learned from, who it taught.
- Next step Mot named: evolve the Maker so designing new arrivals is part of the daycare itself.
- Decided: the Maker asks nothing new. Daycare quirks (schedule, needs, calm-down, stuck issues, patience) stay hidden and he discovers them by playing. Phase 2 hides the Meet card's daycare lines until each has been seen.

## Claude's calls (change any of these)
- One currency: every heart counts toward that creature's bond and into the wallet.
- Replaying a day only adds the hearts that improved, so replays cannot farm the wallet.
- Requests never expire and are never required.
- More than one calm-down works. Each creature has a favorite. Wrong "what could help" picks cost nothing.
- Each creature only gets the issues that fit it (two each).
- Time slows to 15 percent for everyone else during a stuck moment.
- Difficulty is a pace he picks on the sign-in sheet (v0.4, after his feedback: Day 1 too easy, Day 2 just right, Day 3 too hard). Easy going: 3 at once, patience 19, at most 2 needing something at once, 4 s between new needs, fewer stuck moments, 2 quiet-time bells. Busy (default): 3 at once, patience 15, at most 2 needing at once, 2.5 s between needs, 1 bell. Super busy: 4 at once, patience 12, no cap, 1 bell. The pace is saved. Phase 3 can still make the fourth spot something he buys.
- Quiet time bell: limited uses per day; every waiting creature goes back to calm and no new needs start for 8 seconds.
- Guide traits steer daycare quirks: Sleepy gets sleepy fast, Bouncy or Wild gets bored easily, Silly gets messy fast, Calm or Gentle is very patient, Shy calms best in the quiet corner, Cuddly with the squishy pillow, Proud wants it perfect, Bossy wants no help, Grumpy stays upset about mistakes, Wild or Loud does not listen. Everything else comes from a hash of the creature's id so it stays the same every day.
- A skill a creature knows in the Guide makes the matching daycare task 40 percent faster (nap skills for the nap mat, washing skills for the tub, and so on), matched by whole words.
- In daycare, a fussy creature shows the Guide's wobbly mouth and a loud one shows the "oh" mouth.
- On the shelf since v0.3 (shelf v79): Old Video Games box after Oops Lab, daycare.html and creature-guide.html in the offline cache. No GAME_KEYS or achievements entry, same as Oops Lab, until it records plays.

## Global constraints
- Storage key: daycare_v1 = {v:2, day, wallet, bond:{key:hearts}, dayBest:{dayN:{total, per:{key:hearts}}}, notes:[]}. Keys are g<Guide id> for his creatures, s<number> for stand-ins, inv for the invite slot. v1 saves migrate on load. Guarded localStorage with in-memory fallback. Migrate forward, never wipe.
- ROSTER is rebuilt by buildRoster() from the Guide save plus STANDINS: {id (index), key, name (escaped), plain, short, color, guide, fast, slow, patient, issues[], calmBest, knows{}, quirk}.
- Version in one meta name="build" tag, drives the tappable badge. Bump number and real date on every touch.
- Older emoji only (Unicode 6 era). Newer ones show as blank boxes on his iPad.
- Landscape first, portrait must work. Room is 1000x600 logical in landscape, 620x900 in portrait, scaled to fit.
- Fixed 60Hz timestep. No audio. No lives, no game over.
- Public repo: no family names in any shipped file.

## Review focus
1. Button mashing on overlapping creatures (tap routing to the needy one).
2. Rotating the iPad mid-day (positions rescale, nothing lands outside the room).
3. Old save data after an update (daycare_v1 migration).
4. A day where nothing is tapped still ends.
5. Stuck panel always has a way out, and stuck moments keep appearing afterward.

## Phases

### Phase 1: The day (gate: Mot plays it)
Delivers: sign-in sheet with invite, the room with six stations, wandering creatures, tap care with a NEXT queue, escalation with a loud ring, stuck moments on any task, staggered pick-ups with hearts, saved day counter and wallet.
Provides: daycare_v1, ROSTER, NEEDS, ISSUES, PURE.buildDay, PURE.hearts, PURE.gain, bond and wallet totals.

### Phase 2: Friendship and growing up (gate: Mot plays it)
Delivers: a creature book. Bond levels from bond hearts. Each level unlocks one story page and one learned skill (the creature handles one need alone). Story pages hint at favorite calm-down and usual issues.
Depends on: bond, ROSTER.calmBest, ROSTER.issues.
Open for Mot before it starts: story page text needs the real creatures' names and personalities, or stand-in text for now.

### Phase 3: The wallet (gate: Mot plays it, then decide if the player gets it)
Delivers: build and upgrade menu paid from the wallet, creature requests with a bond boost, the fourth-creature spot and new room activities as purchases, drop-in visitors as a late unlock.
Depends on: wallet, bond, LEVELS.

### Phase 4: Polish and the shelf
Delivers: (his creatures are in as of v0.2, shelf tile as of v0.3) motion and polish, GAME_KEYS and achievements entries if it starts recording plays, break-it pass.

## Look (v0.4)
- The room is an illustrated daycare drawn in code: aqua polka-dot wall with bunting, windows (landscape), honey wood floor, blue and yellow rug where creatures wander, red door with a green welcome mat. Stations are drawn furniture with a sign: snack table with fruit, clawfoot tub with bubbles and a duck, potty with step stool, toy chest with blocks, nap mat with a teddy, work desk with books. Screens use the same wall, paper cards with dark outlines, a coral sign title and a wood top bar.

## Ledger
Phase 1: complete, v0.1, Nov 14 2026, proof: node syntax check, unit tests of schedule and scoring across 40 days, headless tap-through at 320x568, 915x412, 1024x768, 768x1024 (invite, care, stuck moment, rotation, full bot-played day, untouched day), Breaker run with 0 crashes, fit check 0 problems.
Break-it, Nov 14 2026: Breaker 0 crashes on phone, iPad, storage blocked, landscape. Separate reviewer found 1 Break (a fast double tap on Start over erased the save) and 4 Fixes (unmet-need creatures overstaying past the posted limit, an ignored stuck creature blocking all later stuck moments, replay hearts farmed by swapping the invite, a double tap skipping a stuck-panel step). All fixed and rechecked before delivery. Also done from its list: old-iPad layout fallbacks, text-style hearts, two-tap Quit, Nobody option on the invite, harder heart thresholds (start mood 60, 3 hearts at 80), NEXT scored when tapped, creatures spread out when wandering.
Left for Mot: wrong picks in a stuck moment still cost nothing (his call from the brief).
Ruling: taps on an idle creature pass to a needy creature within 130 units | overlapping creatures swallowed taps in testing | cost if wrong: an occasional tap helps the neighbor.
Ruling: a creature whose need is ignored past 20 seconds after closing time drops the need and goes home with its hearts | otherwise a day could hang forever | cost if wrong: none.
Guide wiring: complete, v0.2, Nov 14 2026, proof: every Guide look option renders through the lifted code (55 variants), scripted run with a sample Guide save (enrollment, portraits, Meet cards with learned-from links, a played day, Maker open and close with a new arrival appearing), Guide save byte-identical after play, reset and Maker use, v1 save migration, Breaker 0 crashes, fit check 0 problems.
Break-it on v0.2: reviewer found 1 Break (Back to the daycare threw away a creature mid-design; now asks for a second tap when the Guide's form is open) and 5 Fixes (long names on the phone sheet and in the room, slow rotation past 18 creatures, skills matched inside other words, unescaped topping from a hand-edited save). All fixed and rechecked.
Ruling: the Guide file is not edited by the daycare build | it has its own chat and version line | cost if wrong: none, it runs in a frame.
Open: creature-guide.html loads its fonts from Google's font server; the daycare itself contacts nothing. Real iPad check of typing and scrolling inside the Maker frame.
Shelf: v0.3, Nov 14 2026, shelf v79. Daycare box in Old Video Games, back-to-shelf link on the front desk, sw.js cache gameshelf-v79 with daycare.html and creature-guide.html. Proof: local copy of the live repo with the changes, first-run player pick, open the box, tap the cartridge, back link returns to the shelf, both files in the offline cache, at iPad portrait, iPad landscape and phone. Fit check 0 problems.
v0.4, Nov 15 2026: pace choice, need pacing (cap and spacing), quiet-time bell, illustrated room and warm restyle. Proof: bot play at each pace with a quick and a slow helper (most creatures needing at once: Easy 1 to 2, Busy 2, Super busy 2 to 3), quiet time by real taps, earlier playthroughs and Guide tests still pass, Breaker 0 crashes, fit check 0 problems.
Break-it on v0.4: reviewer found no Breaks and 2 Fixes (tapping the picked pace wiped the invite; the quiet-time button squeezed the clock bar on phones). Both fixed, plus from its list: Busy now caps at 2 needing at once (it had matched the Day 3 settings), top-row signs moved above the furniture, need bubbles are tappable, quiet time also calms the creature being helped, stronger text contrast.
v0.5, Nov 21 2026: drawn treats. Mot asked for marshmallow and lots more food and dessert options; there is no marshmallow emoji, so creature-guide.html gained 11 drawn treats beside Jelly (Marshmallow, Toasty, Cotton candy, Popsicle, Gummy bear, Macaron, Jelly bean, Gumdrop, Whipped cream, Cinnamon roll, Brownie), each recolorable with Treat color. The drawing code was re-lifted into daycare.html. Both files must be uploaded together: an older daycare.html would print the treat's key as text. Proof: picker tapped for real, old jelly and emoji saves draw the same, all 12 render in the daycare, Guide save untouched, Breaker 0 crashes, fit check 0 problems, earlier day playthrough passes.
Break-it on v0.5: reviewer found no Breaks and 2 Fixes (re-tapping a treat reset the color he chose; odd topping values from a hand-edited backup could blank the Guide). Both fixed.
Ruling: the daycare chat now edits creature-guide.html at Mot's request (earlier ruling was hands off) | he asked for the treats here | cost if wrong: the Guide chat must fetch the live file before its next change.
Open: several emoji in the Guide's treat lists are newer than his iPad showed in September (bubble tea, bubbles, blueberries, jar, pouring glass and others); they may show as blank boxes there.
