# vanish

a tiny desktop app for thoughts you don't want to keep.

type whatever comes to mind. vent, rant, scream into the void, empty your head — then watch it vanish. no saving, no history, no storage, no one reading it. not even you, if you don't want to.

---

## what it is

sometimes you just need somewhere to put it. not a journal (too permanent). not a notes app (too organised). not a text to someone (too risky). just a place to get it out and let it go.

vanish is that place.

it has sticky note energy — the kind where you scribble something furious or chaotic or embarrassing, then crumple it up and throw it away. except here the throwing away is satisfying and animated and a little dramatic.

good for overthinkers. good for people who want to empty their head before bed. good for a quiet rant that doesn't need an audience. good for anger that needs somewhere to go. good for the kind of writing that was never meant to be read.

no anxiety about privacy. no cloud. no logs. the moment you hit the button, it's gone. better animations coming — this is just the beginning.

---

## how it works

- open the app
- type anything
- pick a colour if you're feeling it
- hit the button — "let it go" / "throw it away" / "burn it" / "gone." (it rotates)
- watch it vanish
- close when you're done, or write again

the button cycles through phrases each time so it never gets old. the app stays open until you close it yourself — one vanish doesn't end the session. keep going as long as you need.

---

## download and install

go to the [releases](../../releases) page and grab the file for your system:

- **windows** -- `vanish-x.x.x Setup.exe`, double click, done
- **mac** -- `vanish-x.x.x.dmg`, open and drag to applications
- **linux** -- `vanish-x.x.x.deb` or `.rpm`

nothing to install, no terminal, no setup. just open and type.

---

## run from source

**what you need**
- [node.js](https://nodejs.org) v18 or higher
- git

**steps**

```bash
git clone https://github.com/rashmishanbhogue/vanish.git
cd vanish
npm install
npm start
```

to build an installer for your platform:

```bash
npm run make
```

installer lands in `out/make/`.

---

## should this be a mobile app?

honestly — yes, probably. the use case fits mobile even better. type on your phone at 2am when your brain won't stop. hit vanish. done.

if enough people want it, a mobile version is on the list. drop a note in [issues](../../issues) if that's you.

---

## what's coming

- better dissolve animations
- maybe sound (the satisfying crumple or whoosh)
- font options
- mobile (if you ask nicely)

---

## stack

- [electron](https://electronjs.org)
- [electron forge](https://electronforge.io)
- vanilla html, css, js — no frameworks

---

made by [rashmi shanbhogue](https://github.com/rashmishanbhogue)
