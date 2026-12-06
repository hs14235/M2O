# M2O ad and website demo: plan

Status: **recording** (updated 2026-10-22 for the app after #106 and #107). Nothing has shipped yet. The draft recorder and encoder in `drafts/` are being finished; the first attempt crashed (see [Known issues](#known-issues)).

## The app being recorded (as of `main` d7bf03e)

- **Header:** logo, Search (Ctrl+K), a page-link pill (**My day · Meetings · Audit · Settings**; the current page fills with the department color), Sign out.
- **Sidebar:** a **WORKSPACE** heading over three department buttons. The chosen one fills with its color; switching crossfades the accent colors and sends a soft glow from the button. Each workspace reopens where it was left. Below that is the **Tools** card (Local, GitHub, Jira, Slack, LinkedIn). Visitors see the four providers as "Private use".
- **Demo home banner:** the tagline ("Engineering is a team sport", "Financial clarity is a superpower", "Onboarding is a breeze") above the slogan, with no tag chips. The Pause/Play motion control only appears while the pointer is over the art, so **keep the cursor off the banner art** unless the shot calls for it.
- **Meeting flow:** People (progress meter, one row per name), Review (✓ flies into the meter, burst at 100%), Share (plain title, one sticky action bar), My day ("+" flies into the plan meter).

## Goal

A commercial-grade ad and demo of M2O for LinkedIn, the portfolio site and the M2O landing page, built for retention: a hook in the first two seconds, something new on screen every few seconds, and silent-friendly captions.

## Decisions (2026-10-21, from the question round)

| Question | Decision                                                                                                       |
| -------- | -------------------------------------------------------------------------------------------------------------- |
| Format   | Captioned screen recording of the **real app** (not mockups), cursor and captions rendered into the frames     |
| Cuts     | **15 s teaser** (LinkedIn feed) and **60 s demo** (website)                                                    |
| Websites | **Both**: portfolio (`hs14235.github.io`) and the M2O landing page before "Explore the isolated demo"          |
| Voice    | **Hamza's own voice**; Claude writes the timed script, Hamza records it, and the audio is laid under the video |

## Deliverables

| File                                    | Size and format                 | Use                                        |
| --------------------------------------- | ------------------------------- | ------------------------------------------ |
| `m2o-teaser-15s.mp4`                    | 1080×1350 (4:5), H.264, 30 fps  | LinkedIn feed post                         |
| `m2o-demo-60s.mp4`                      | 1920×1080 (16:9), H.264, 30 fps | Portfolio site, M2O landing, LinkedIn link |
| `voiceover-script.md`                   | Timed lines matching captions   | Hamza records over each cut                |
| Poster frames (`*.jpg`)                 | First meaningful frame          | `poster` image for the web players         |
| Optional: final mixes with Hamza's take | Same MP4s with the voice track  | After he records                           |

Store the finished media outside the repository (for example `Desktop\M2O-ad\`). The M2O repo only gets a compressed copy if it is embedded on the landing page (see [Placement](#placement)).

## Storyboard: 60 s demo (16:9)

Each row is one caption beat. Timings are targets after waits are trimmed.

| ~Time | On screen                                                                            | Caption (keyword in the department accent)                                               |
| ----- | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| 0–2   | Title card: logo, **"Your meeting just ended."** / "Who's doing what — and by when?" | (card text)                                                                              |
| 2–5   | Landing page, cursor to **Explore the isolated demo**                                | **M2O** turns the conversation into outcomes you can trust                               |
| 5–8   | Demo home (Engineering): click **Finance Control**, then **Engineering**; the color glides green and back | One workspace per team — **Engineering, Finance, People Ops**              |
| 8–11  | Hover the recording card, then open **Release readiness**                            | Start from a transcript — or a **recording, transcribed offline**                        |
| 11–15 | People step; click **Extract outcomes**; transcript lines morph into cards           | **One click** pulls out every action, decision, blocker and risk                         |
| 15–18 | Draft cards settle                                                                   | Each outcome links to **the exact line** it came from                                    |
| 18–22 | Pick Alex's directory match, **Confirm person**; people meter fills                  | Confirm who's who — **nothing is assigned on a guess**                                   |
| 22–34 | Review: approve all five outcomes, briskly; ✓ flies into the meter; burst at 5/5     | Review each outcome. **Approve what's right.** → Every approval lands in **the meter** ✓ |
| 34–40 | Share: tick outcomes, destination cards visible                                      | Hand it off — a file now, or **Jira, Slack, GitHub and LinkedIn** in your workspace      |
| 40–45 | Prepare handoff → exact preview payload                                              | See **exactly what leaves** before anything is sent                                      |
| 45–52 | Continue to My day; **Add to this day** (+ flies into the plan meter)                | Then plan **your own day** — without touching anyone's ticket                            |
| 52–55 | Set progress to Done; "Room to breathe." burst                                       | **Done is done.** ✦                                                                      |
| 55–60 | End card: logo, "M2O · Meeting to Outcomes", URL, "Built by Hamza Salahuddin"        | (card text)                                                                              |

## Storyboard: 15 s teaser (4:5)

| ~Time | On screen                                           | Caption                                        |
| ----- | --------------------------------------------------- | ---------------------------------------------- |
| 0–2   | Title card: **"Meetings end. Work doesn't start."** | (card text; navigation happens behind it)      |
| 2–6   | Extract outcomes; lines become cards                | **1 click** turns the transcript into outcomes |
| 6–8   | Cards settle                                        | Each one tied to **the line it came from**     |
| 8–11  | Approve two outcomes; ✓ flies into the meter        | Review it. **Approve it.**                     |
| 11–13 | My day; **Add to this day**                         | Then **plan your day** ✦                       |
| 13–15 | End card with the live-demo URL                     | (card text)                                    |

The teaser uses the phone layout (720×900 at 1.5×) with the sidebar hidden, so the action fills the frame.

## Voiceover script (draft, for Hamza)

Read at a relaxed pace; each line starts with its caption beat. Final timings come from the recording's beat log.

**60 s demo**

1. (0 s) "Your meeting just ended. So — who's doing what, and by when?"
2. (2 s) "M2O turns the conversation into outcomes you can trust."
3. (5 s) "Each team gets its own workspace."
4. (8 s) "Start from a transcript, or a recording it transcribes on your own machine."
5. (11 s) "One click pulls out every action, decision, blocker and risk…"
6. (15 s) "…and every one links back to the exact line it came from."
7. (18 s) "You confirm who's who. Nothing gets assigned on a guess."
8. (22 s) "Then review each outcome, and approve what's right."
9. (34 s) "Hand it off as a file, or straight into Jira, Slack, GitHub or LinkedIn."
10. (40 s) "You always see exactly what leaves before anything is sent."
11. (45 s) "And plan your own day, without touching anyone else's ticket."
12. (52 s) "Done is done."
13. (55 s) "M2O — from what was said to what gets done. Try the live demo."

**15 s teaser**

1. (0 s) "Meetings end. Work doesn't start."
2. (2 s) "One click turns the transcript into outcomes, each tied to its source."
3. (8 s) "Review it. Approve it."
4. (11 s) "Then plan your day. Try M2O."

## Honesty rules (from the project contract)

- Record the **synthetic demo** only. It holds no real names or data, and its expiry time is masked or shown as is.
- Visitors cannot deliver to Jira, Slack, GitHub or LinkedIn, so the video shows the **local handoff and the exact preview**. The caption names the tools as available "in your workspace", which is true of the private install. Don't show a provider send that didn't happen.
- The recording card's caption ("transcribed offline") matches the stand-up fixture's provenance: faster-whisper large-v3, 1.1% WER, synthetic voices.
- No invented metrics ("saves 5 hours a week") unless measured.

## Technical approach (drafted in `drafts/`)

1. **Stack:** a throwaway demo-mode stack from current `main` on port 8090, with every provider credential blanked. This is the same setup as `npm run test:visual:demo:keep`, with `VISITOR_START_LIMIT=100` so retakes are not rate limited. Using it avoids cold starts and keeps data synthetic. Remove it with `docker compose -p m2o-visual down -v`.
2. **Capture:** Chrome DevTools screencast (`Page.startScreencast`, JPEG quality 92) at 1.5× device scale, giving crisp 1920×1080 or 1080×1350 frames. Playwright's built-in `recordVideo` is too soft for text.
3. **Overlays:** injected on `<html>`, outside the app, with `bypassCSP` so the injected styles apply:
   - a visible cursor with click ripples
   - caption pills
   - full-screen title and end cards in the Engineering palette
4. **Pacing:** `busy()` marks job and page-load waits as cuts; the encoder removes them so the video never sits on a spinner. Each caption logs a timestamp for the voiceover sync.
5. **Encode:** `encode-ad.py` (PyAV 18.1, `libx264`, CRF 18, `yuv420p`, faststart) resamples to a steady 30 fps from the newest frame at each instant. `--max-seconds` time-compresses a cut that runs long.
6. **Voice:** Hamza records each script in one take (phone or headset is fine), as WAV or M4A. Mix it under the video with PyAV, either aligned per beat or as one track, with light normalization. Optional music is left to the upload tool.

## Placement

- **LinkedIn:** upload the teaser natively (not a link), with the live-demo URL in the post text. Post the 60 s demo later as a follow-up, or link it from the portfolio.
- **Portfolio (`hs14235.github.io`):** a `<video controls muted playsinline poster=…>` for the 60 s demo in the M2O project entry, **without changing the site's existing styling or desktop/mobile interaction** (standing rule for that repo).
- **M2O landing page:** a small muted autoplay loop of the 15 s teaser (or a 6–8 s excerpt) beside "Explore the isolated demo". The file is compressed to stay under ~3 MB, served from `frontend/public`, with `preload="none"` and a poster image, and it respects reduced motion (show the poster only). This is a code change, so it gets its own PR with green CI.

## Known issues

- **The first recording crashed** about 3 s in (80 frames) with a Playwright `TimeoutError`. The output was truncated, so the failing step is unknown. Suspects in order:

  1. The `Open Launch stand-up recording` hover target (the button text may differ).
  2. The landing page's Explore button before the first card cleared.

  Re-run with Playwright's `--debug`, or log each step, before anything else.

- The overlay CSS uses an inline `<style>`, which needs `bypassCSP: true` (already set). A live CSP check would block it, which is intended.
- **Sidebar decision (2026-10-22):** keep it in the 16:9 cut. The WORKSPACE switch and the Tools card show the product's breadth, and "Private use" is accurate for visitors. The 4:5 teaser hides it so the flow fills the frame.
- Workspace resume: the department beat starts and ends on the demo home, so switching back to Engineering reopens the home page, as the storyboard expects.
- Output folder: `Desktop\M2O-ad\` (outside the repository).

## Steps to resume

1. Start Docker Desktop, then `npm run test:visual:demo:keep` from `frontend` (or the Compose command above), so a fresh demo stack is on :8090.
2. Fix the crash, then record both cuts: `node docs/ad-plan/drafts/record-ad.mjs demo <out>` and `… teaser <out>`.
3. Encode both with `backend/.venv/Scripts/python.exe docs/ad-plan/drafts/encode-ad.py <out> <file.mp4>`. Check the length (60 s and 15 s) and look at every caption beat.
4. Update the voiceover script's timings from the printed beat log and hand it to Hamza.
5. Mix his recording; export poster frames; place the files (above).
6. Remove the demo stack: `docker compose -p m2o-visual down -v`.

## Acceptance criteria

- The hook is readable within 2 s; no frame shows a spinner or a blank page; a caption or visible change at least every 3–4 s.
- Text is crisp at 100% zoom on a 1080p screen; captions are legible on a phone at feed size.
- Lengths: teaser 14–16 s, demo 55–62 s.
- Every claim on screen is true of the current app; only synthetic data appears.
- Files: H.264 MP4, `yuv420p`, faststart; teaser under 8 MB, demo under 25 MB.
