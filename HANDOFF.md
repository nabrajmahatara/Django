# Portfolio Redesign — Project Handoff

> **Repository:** `https://github.com/nabrajmahatara/Django.git` (branch: `main`)  
> **Local Workspace:** `c:\Users\Predator\Documents\django`  
> **Live Domain Target:** `https://nabrajmahatara.com.np` (deployed via Render using `build.sh` + WhiteNoise)  
> **Last Updated:** 2026-12-20

---

## 1. Design Inspiration & Aesthetic Direction

Our complete visual redesign was inspired by **`https://jalovectadeas.cz/`**, adapted authentically to **Nabraj Mahatara's identity as a Full-Stack Developer & BIT student from Pokhara, Nepal**.

### Key Visual Principles Borrowed from `jalovectadeas.cz`
- **Warm Retro-Pixel Editorial Craft:** Combines crisp 8-bit/16-bit pixel geometry and stepped animations with generous editorial whitespace, oversized display typography, and zero blurry shadows or glassmorphism.
- **Color Palette (CSS Custom Properties in `static/css/style.css`):**
  - `--paper: #f5f1e4` — Warm cream primary canvas & card surface
  - `--paper-2: #ebe5d1` — Tinted cream secondary card surface (About status card, inputs)
  - `--ink: #1c2431` — Deep slate-navy text, crisp 3px pixel borders, dark buttons/bars
  - `--ink-soft: #4b5465` — Muted slate secondary copy & metadata
  - `--line: #d6cfb8` — Subtle warm divider tone
  - `--sky: #8cc8f5` / `--sky-soft: #cfe8fb` — Daylight Himalayan sky accents
  - `--grass: #6b911e` / `--grass-dark: #547514` — Olive-green primary CTA, status dots, and `::selection`
  - `--sun: #ffb547` & `--dusk: #f08a6f` — Golden-hour sunset accents
- **Typography:**
  - **Display / Headings / Nav / Buttons / Pills:** `"Jersey 15"` (`font-weight: 400`, `font-synthesis: none`, tight `0.85–0.9` line-height)
  - **Body / Copy / Metadata:** `"Instrument Sans"` (`400`, `500`, `600`, `700`)
- **Signature Geometry & Motion:**
  - **Pixel-Notched Corners:** Pure CSS `clip-path: polygon(...)` via `.px-corners` (4px notch), `.px-corners-2` (double-stepped 8px notch), and `.px-lid` (top-only notch for pixel laptop lids).
  - **Crisp Pixel Frames (`.px-frame`):** Outer ink wrapper with `padding: 3px` (or `2px` for badges) around a clipped inner surface — razor-sharp corners with zero anti-aliased `border-radius`.
  - **Stepped Retro Motion:** `steps(2)`, `steps(3)`, and `steps(4)` CSS transitions on hover lifts, ink inversions, scroll reveals (`[data-reveal]`), and smart-hide navbar.
- **How We Adapted It for Nabraj (Pokhara, Nepal):**
  - Replaced the European alpine meadow with custom **16-bit pixel art of the Pokhara Himalayan valley** (snow-capped Machhapuchhre / Annapurna massif, terraced green hillsides, winding river, sunlit daisy meadow, and a matching golden-hour sunset valley for the contact section).
  - Built an interactive **Three.js 3D pixelated voxel avatar** standing on the meadow with Pokhara/Django/React dialogue lines.

---

## 2. What We Did So Far (Chronological Summary)

### Commit History Pushed to `origin/main`
| Commit | Summary |
| :--- | :--- |
| `f033913` | Created the retro-pixel editorial design system (`templates/base.html`, `static/css/style.css`, `static/js/main.js`) with floating pixel navbar, mobile drawer, session splash loader, notched buttons/frames, and stepped scroll reveals. |
| `af5ab8c` | Redesigned `templates/mysite/home.html` and updated `mysite/views.py` to pass `projects` (ordered newest-first) alongside skills, experience, education, certificates, blogs, and socials. |
| `0387133` | Redesigned all inner pages (`projects.html`, `about.html`, `cv.html`, `social.html`, `blog.html`, `blog_details.html`) to match the pixel-editorial system, fixed the `project.github_link` → `project.github` bug, and added `?tag=` filtering in `post/views.py`. |
| `4e06690` | Refined responsive canvas aspect ratios on mobile viewports. |
| `40eec12` | Upgraded hero & contact backgrounds from flat geometric shapes to **custom 16-bit pixel art Pokhara landscapes** (`valley-day.png`, `valley-sunset.png`), added a **4×4 Bayer graduated pixel dither strip** (`dither-paper.png`), and built the **Three.js 3D pixelated voxel character** (`static/js/voxel-avatar.js`). |
| `238af27` | Adjusted `.avatar-bubble` vertical offset so the tailed pixel speech bubble sits cleanly above the 3D character's hair. |
| `7477aea` | Fetched all public repositories from `https://github.com/nabrajmahatara`, read their READMEs, languages, and live Vercel URLs, synced 13 projects into `db.sqlite3`, updated `/projects/` ordering, and expanded the Home page showcase to the top 6 flagship projects. |

### Key Files Created / Modified
- **Base & Assets:**
  - `templates/base.html` — Floating pixel navbar, mobile menu, session splash loader, standalone footer.
  - `static/css/style.css` — Complete retro-pixel editorial stylesheet.
  - `static/js/main.js` — Splash loader, smart-hide navbar, mobile toggle, stepped IntersectionObserver reveals, copy-email button.
  - `static/js/voxel-avatar.js` — Three.js orthographic 3D voxel character rendered at low resolution (`1/4` scale + `image-rendering: pixelated`) with 3D turning, arm/leg walking animation, click-to-walk on the meadow, click-to-jump dialogue cycling, blinking, and speech bubble tracking.
  - `static/images/valley-day.png` (`480×270`, 120 KB) — 16-bit pixel art daytime Pokhara Himalayan valley.
  - `static/images/valley-sunset.png` (`480×270`, 113 KB) — 16-bit pixel art golden-hour sunset Himalayan valley.
  - `static/images/dither-paper.png` (`4×16`) — Graduated Bayer pixel-dither strip dissolving grass/sky into `#f5f1e4`.
- **Views & Templates:**
  - `mysite/views.py` — Passes ordered `projects`, `skills`, `experiences`, `qualifications`, `certificates`, `socials`, and latest 3 `blogs` to `home`; orders `projects` newest-first on `/projects/`.
  - `post/views.py` — Added `?tag=` filtering alongside `?search=` on `/blog/`.
  - `templates/mysite/home.html` — Full 7-section home page (Hero + 3D Voxel Avatar, Skills 10-block meters, Featured Projects retro OS windows, About 7/5 + tinted status card, Experience & Education timeline, Recent Blog pixel laptops, Sunset Valley Contact + floating footer).
  - `templates/mysite/projects.html`, `about.html`, `cv.html`, `social.html`
  - `templates/post/blog.html`, `blog_details.html`
- **Database (`db.sqlite3`):**
  - Synced 13 projects from `github.com/nabrajmahatara`:
    1. **Chapsta** (GitHub + Vercel live demo)
    2. **Pendlo** (GitHub + Vercel live demo)
    3. **Claude Reel Editor** (GitHub)
    4. **B2B Multi-Tenant Store** (GitHub)
    5. **CareConnect** (GitHub)
    6. **NoteSecure** (GitHub + Vercel live demo)
    7. **Application Development (.NET)** (GitHub)
    8. **Zneisung Music Player** (GitHub)
    9. **KOMS** (GitHub)
    10. **Heartly AI** (GitHub)
    11. **Baliyo Watch E-Commerce** (updated existing record + attached real GitHub repo)
    12. **Django Portfolio & Blog** (GitHub + `nabrajmahatara.com.np`)
    13. **MARKETPLACE FOR ARTS** (kept existing project)

### Verification Completed
- Tested all 8 routes (`/`, `/projects/`, `/about/`, `/cv/`, `/blog/`, `/blog/?tag=Nepal`, `/blog/1/`, `/social/`) via Django test client — all returned `200 OK`.
- Verified desktop (`1440×900`) and mobile (`390×844`) rendering in a live browser against `http://127.0.0.1:8000/`:
  - Zero console errors, zero WebGL errors, zero failed image/static requests, zero horizontal overflow.
  - Confirmed 3D voxel character renders cleanly, turns & walks on grass click, and speech bubble tracks smoothly.

---

## 3. Running Locally

Because `portfolio/settings.py` has `DEBUG = False` for Render production, run `collectstatic` after changing files in `static/`:

```powershell
python manage.py collectstatic --no-input
python manage.py runserver 127.0.0.1:8000
```

> **Note:** On this machine, a temporary venv with `requirements.txt` installed was used outside the repo during verification so the git working tree stays clean. For everyday development, create a `.venv` (and add `.venv/` to `.gitignore`).

---

## 4. What We Are Going to Do Next (Roadmap)

### High Priority — Visual & Content Polish
1. **Capture Real Project Screenshots for `Project.image`:**
   - Currently the 13 projects use the styled retro terminal fallback inside the OS window frames.
   - Capture live screenshots of **Chapsta**, **Pendlo**, **NoteSecure**, and **Django Portfolio** (and UI previews for CareConnect / B2B Store), save them under `media/projects/`, and attach them to the `Project` records so the retro OS windows showcase real product UIs just like `jalovectadeas.cz`.
2. **Add Project Category / Featured Flag (Optional Model Upgrade):**
   - Add an `is_featured = models.BooleanField(default=False)` or `category` field to `Project` (with a Django migration) so Nabraj can control exactly which 4–6 flagship projects appear on the Home page from Django Admin.
3. **Add Pixel Laptop Showcase Option for Projects:**
   - Currently Home shows retro OS browser windows for Projects and pixel laptops for Blog posts. If desired, add a second tier on `/projects/` separating **Featured Live Apps** (2-col retro OS windows) from **Other Repositories** (3-col pixel laptop grid).
4. **Update `MyDetail` & `Skill` Records via Admin:**
   - Expand `Skill` entries to include TypeScript, MongoDB, C#/.NET, Docker, and WebRTC to reflect the newly added GitHub repositories.
   - Polish `MyDetail.bio` copy for a crisp editorial introduction.

### Medium Priority — UX, Performance & SEO
5. **Add Open Graph / Social Meta Tags & Pixel Favicon:**
   - Add `<meta property="og:title">`, `og:description`, `og:image` (using `valley-day.png`), and a crisp 16×16 pixel-art favicon in `templates/base.html`.
6. **Self-Host or Bundle Three.js Fallback:**
   - Right now `three.min.js` loads from `cdn.jsdelivr.net`. Keep a lightweight fallback or vendor `three.min.js` locally in `static/js/` if offline resilience is desired.
7. **Contact Form Hardening & Spam Protection:**
   - Add basic rate-limiting or a hidden honeypot field (or Cloudflare Turnstile) to the home contact form, plus email notifications when a new `Contact` message is submitted.
8. **Git Hygiene:**
   - Add `.venv/` to `.gitignore` and remove already-tracked `__pycache__/*.pyc` files from git history/index (`git rm -r --cached mysite/__pycache__ post/__pycache__`).

### Deployment Check (Render / Cloudflare)
9. **Verify Production Deploy on Render (`nabrajmahatara.com.np`):**
   - Confirm `build.sh` runs `python manage.py collectstatic --no-input` cleanly and serves `valley-day.png`, `valley-sunset.png`, `dither-paper.png`, and `voxel-avatar.js` over HTTPS.
   - Note: Since `db.sqlite3` is committed in the repo, Render will pick up all 13 synced GitHub projects automatically on the next deploy (be mindful not to overwrite production admin edits to `db.sqlite3` if you later switch to PostgreSQL).
