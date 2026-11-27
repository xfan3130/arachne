# ARACHNE website (Team OrbWeaver)

A one-page website for our Conrad Challenge entry. Plain HTML, CSS and a little JavaScript. No frameworks and no build step.

| File | What it holds |
| --- | --- |
| `index.html` | The page. Every piece of text has a `data-content="..."` attribute. |
| `content.md` | A copy of all website text, one `## id` per piece. |
| `styles.css` | All styling. Colors, fonts and spacing are variables at the top. |
| `script.js` | The menu, the video loader and the hero animation. It holds no website text. |
| `intro.js` | The OrbWeaver intro: plays once per browser tab session, skips on any click or key, never plays with reduced motion on. It must stay the first line in `<body>`, with no `defer` or `async`. Its "Skip intro" button label lives in this file. To see it again, open the page in a new tab or run `orbweaverIntro(true)` in the browser console. |
| `images/` | Our photos, diagrams and logos. `orbweaver-icon-sky.svg` is the browser tab icon. |

## Before publishing: fill in every [CHECK]

Some text on the page is wrapped in `[CHECK: ...]` and shown with a dashed pink box. Each one needs a real fact from us (team names, sensor count, test results and so on). Search both files for `CHECK` and replace each marker, brackets included, with the real text. When none are left, delete the `mark.check` rule in `styles.css` if you want.

## Editing text

1. Find the text in `content.md`. Note its id, for example `problem.body`.
2. Change it there.
3. In `index.html`, search for `data-content="problem.body"` and paste the same text into that element.

Keep any markup inside the element:
- `<a class="cite" href="#src-2">[2]</a>` is a citation link to the Sources list.
- `<mark class="check">...</mark>` wraps a `[CHECK]` marker. Delete the `<mark>` tags once the text is final.

The two files must say the same thing. `index.html` is what visitors see.

For an image, the text is its `alt`. Some `data-content` elements hold a logo image instead of words (the hero title and the nav name both show the ARACHNE wordmark): there, the image's `alt="ARACHNE"` is the text that matches `content.md`.

## Adding the Innovation Video

In `index.html`, find `data-video-id=""` and paste the YouTube video ID between the quotes. The ID is the part after `watch?v=` in the link: for `https://www.youtube.com/watch?v=abc123XYZ`, it is `abc123XYZ`. The page then shows a play button and loads YouTube only when someone presses it. Then delete the `[CHECK: add the YouTube link]` marker in `video.placeholder` in both files.

## The three space photos

| Original | Where it shows | Sizes the page loads |
| --- | --- | --- |
| `images/hero-earth.jpg` | Full-width background behind the hero, under a dark overlay | `hero-earth-1280/1920/2560.jpg` |
| `images/debris-impact.jpg` | Problem section, beside the size scale, with caption and credit | `debris-impact-640/960/1280.jpg` |
| `images/cubesat-deploy.jpg` | How It Works, wide banner above the steps | `cubesat-deploy-768/1280/1920.jpg` |

The originals are 0.8 to 1.1 MB, so the page never loads them. It loads the smaller copies (23 to 114 KB), and `srcset` lets each browser pick the size it needs. If a file goes missing, its slot shows an empty dark frame, not a broken image.

To swap in a new photo, keep the same name, then remake the smaller copies, for example with ffmpeg:

```
ffmpeg -i images/hero-earth.jpg -vf scale=1920:-2 -q:v 5 images/hero-earth-1920.jpg
```

Repeat for each width listed above, and update the `width` and `height` on its `<img>` if the shape changed.

Still to fill in: the credit (`Image: ...`) for each photo, the caption's `[CHECK]`, and Sources entries 7 to 9.

The hero overlay is dark enough that even a pure-white photo keeps the hero text at 4.5:1 contrast or better. On the current photo, the faintest hero text measures 7.5:1.

## Logos

`images/` also holds the OrbWeaver logos: `orbweaver-icon-for-dark-sites.svg` (nav), `orbweaver-icon-sky.svg` (browser tab icon), and `orbweaver-wordmark-for-dark-sites.svg` (Team section and footer). `orbweaver-wordmark-sky.svg` is included but not used on the page.

The ARACHNE wordmark (`arachne-wordmark-for-dark-sites.svg`) is the hero title on wide screens. Two small-size copies of the same drawing keep it sharp when small:
- `arachne-wordmark-for-dark-sites-small.svg`: the hero under 900 px wide. The web threads stay 1 px wide so they remain visible.
- `arachne-wordmark-for-dark-sites-nav.svg`: the 20 px nav. The letters stay 1.6 px wide so they remain crisp.

If the wordmark design changes, update all three files. `arachne-wordmark-for-light-sites.svg` and `arachne-wordmark-sky.svg` are included but not used.

## Adding photos and the diagram

1. Put the image in `images/`, for example `images/prototype-panel.jpg`. Keep each photo under about 300 KB (resize to about 1600 px wide).
2. In `index.html`, replace the whole placeholder `<div class="placeholder ...">...</div>` with:

   ```html
   <img class="gallery__main" src="images/prototype-panel.jpg" alt="Say what the photo shows" width="1600" height="1200" loading="lazy">
   ```

   Keep `gallery__main` only on the first (large) photo. Set `width` and `height` to the image's real size.
3. Add this to `styles.css` so photos fill their frame:

   ```css
   .gallery img, .how__detail img { width: 100%; height: 100%; object-fit: cover; border-radius: var(--radius); }
   ```

4. Delete the matching `progress.photoN` or `how.diagram` entry in `content.md`, and add a line with the alt text instead.

## Showing 6 sensors instead of 4

The hero drawing reads its sensors from `index.html`. Find the four `<circle class="sensor" ...>` lines and add two more, for example:

```html
<circle class="sensor" cx="200" cy="72" r="9" />
<circle class="sensor" cx="200" cy="328" r="9" />
```

The animation and the web lines adjust by themselves. The small step drawings in How It Works show 4 sensors; edit their `mini__sensors` groups the same way if needed (they use a 120 x 120 grid).

## Changing colors and fonts

Open `styles.css`. The `:root` block at the top holds every color (`--color-...`), both fonts (`--font-heading`, `--font-body`) and the spacing scale (`--space-1` to `--space-10`, a 4 px base). If you change a font, also change the Google Fonts link in the `<head>` of `index.html`.

## Previewing on your computer

Open `index.html` in a browser, or for a closer match to the live site run a small local server in this folder:

```
python -m http.server 8000
```

Then visit http://localhost:8000.

## Deploying to GitHub Pages

1. Create a new public repository on GitHub, for example `arachne`.
2. Upload `index.html`, `styles.css`, `script.js`, `content.md`, `README.md` and the `images/` folder to the repository root. Do not upload the `.claude`, `.agents` or `.codex` folders or `skills-lock.json`; they are local AI tool settings, not part of the site. If you use git, add them to a `.gitignore` file:

   ```
   .claude/
   .agents/
   .codex/
   skills-lock.json
   ```

3. In the repository, open **Settings > Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, pick `main` and `/ (root)`, and save.
5. After a minute or two, the site is live at `https://<your-username>.github.io/arachne/`.

Every new commit to `main` updates the site.

## Accessibility notes

- The page works with a keyboard: Tab reaches "Skip to content" first, and every link and button shows an amber focus ring.
- With "reduce motion" on in the operating system, the hero shows one still frame and the entrance fade is shortened.
- The hero animation has a Pause button.
- When you add images, always write `alt` text that says what the picture shows.
