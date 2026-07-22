<div align="center">

# 🥦 ABA — Anti Broccoli Association

**“We've been watching broccoli for 18 years.”**

A satirical, conspiracy-thriller **scrollytelling** landing experience — built as a surveillance terminal that puts a single vegetable under investigation.

[![Live](https://img.shields.io/badge/live-aba--ecru.vercel.app-6a9c1c?style=for-the-badge)](https://aba-ecru.vercel.app)
&nbsp;
![Made with](https://img.shields.io/badge/HTML·CSS·JS-vanilla-111?style=for-the-badge)
&nbsp;
![Deploy](https://img.shields.io/badge/deploy-Vercel-000?style=for-the-badge)

### ▸ [Enter the console](https://aba-ecru.vercel.app) ◂

<img src="docs/screenshots/hero.png" alt="ABA hero — Anti Broccoli Association" width="100%">

</div>

---

## ◆ The premise

**ABA** is a fictional underground organization that has been surveilling broccoli since 2008.
The site is a single-scroll narrative: it opens as a locked terminal ("you are not supposed to be here"),
walks the visitor through a dossier of *evidence*, and closes with a recruitment call — *do you suspect?*

Every screen leans into a **green-on-black surveillance aesthetic**: monospace readouts, target reticles,
scan HUDs, redacted case files, and a live "cafeteria cam".

---

## ◆ Walkthrough

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/evidence.png" alt="Evidence scene" width="100%"></td>
    <td width="50%"><img src="docs/screenshots/join-select.png" alt="Suspect selection" width="100%"></td>
  </tr>
  <tr>
    <td align="center"><b>Evidence</b><br>Scroll-driven scenes reframe broccoli as something it isn't.</td>
    <td align="center"><b>Suspect line-up</b><br>Pick one — it lifts in colour while the rest fall to black &amp; white.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/join-finale.png" alt="Join finale" width="100%"></td>
    <td width="50%" valign="top">
      <br>
      <b>The finale</b>
      <br><br>
      As you scroll into the call-to-action, the background floods with a pulsing green <i>signal</i> — you are being pulled in. Statement left, action right.
      <br><br>
      <i>“The moment you suspect, you become one of us.”</i>
    </td>
  </tr>
</table>

---

## ◆ Features

- **Cinematic scrollytelling** — sticky scenes driven by scroll progress → CSS custom properties (manifesto → evidence → turn → join).
- **Fit-to-viewport hero** — a fixed design frame scaled to fill any window, edge to edge.
- **Interactive join flow** — suspect selection (green dim + scale-up on the pick, grayscale on the rest), nickname claim, and a registration receipt, all unified as one card system.
- **Scroll-reactive finale** — the recruitment screen warms from cold black to a pulsing green flood.
- **Surveillance UI kit** — target reticles, scan HUDs, live feed, member counter, redacted dossiers.
- **Smooth, buttery scroll** via [Lenis](https://github.com/darkroomengineering/lenis), with full `prefers-reduced-motion` fallbacks.

---

## ◆ Built with

| | |
|---|---|
| **Markup / logic** | Vanilla HTML, CSS & JavaScript — no framework |
| **Motion** | Lenis smooth scroll · `IntersectionObserver` · scroll-linked custom properties |
| **Modern CSS** | Container queries · `:has()` · `color-mix()` · `text-wrap`, driven by design tokens |
| **Type** | `Teko` (display) · `Share Tech Mono` (terminal) |
| **Hosting** | Vercel |

---

## ◆ Run it locally

```bash
git clone https://github.com/cherrymixy/ABA.git
cd ABA

# any static server works — e.g.
python3 -m http.server 8000
# → open http://127.0.0.1:8000
```

No build step. It's static.

---

## ◆ Structure

```
ABA/
├─ index.html            # the scrollytelling console (hero → evidence → turn → join)
├─ join-check.html       # suspect selection
├─ join-nickname.html    # claim an alias
├─ join-complete.html    # registration receipt
├─ styles/
│  ├─ tokens.css         # colours, spacing, type scale
│  ├─ shell.css          # hero + console shell
│  └─ stage.css          # scroll scenes + join flow
├─ scripts/
│  ├─ shell.js           # hero scaling + live console
│  ├─ stage.js           # scroll sequences (reveal, evidence, turn, join)
│  └─ join.js            # suspect / nickname / member logic
├─ assets/               # imagery, footage, textures
└─ docs/                 # PRD, worldview, screenshots
```

---

<div align="center">

*ABA is a work of fiction. No broccoli was trusted in the making of this site.*

**[▸ aba-ecru.vercel.app ◂](https://aba-ecru.vercel.app)**

</div>
