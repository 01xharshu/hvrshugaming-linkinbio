# Codex handoff

## Error check — 2026-11-12
- Last updated: 2026-11-12 16:58 IST
- Task: Check the project for errors and repair reproducible issues.
- Status: COMPLETE
- Completed: Inspected project scripts and existing worktree; existing source and generated dist changes predate this task and must be preserved.
- Files changed: CODEX_HANDOFF.md (this entry).
- Evidence: `git status --short`; project uses Vite and React; no test or lint scripts are defined.
- Blockers: None identified yet.
- Next action: Run the production build and inspect the app's runtime and interactions; fix and verify any reproducible errors.
- Milestone: Production build passed. Browser smoke check opened the collection, opened and toggled a game case, and closed its detail with Escape; browser console reported no warnings or errors. Found that Escape did not close the collection and its backdrop did not lock background scrolling; added matching modal cleanup behavior in `src/App.jsx`.
- Next action: Rebuild and verify the collection's Escape behavior and runtime after the change; inspect remaining limitations.
- Final verification: `npm run build` passed after the fix. Browser smoke test confirmed collection Escape dismissal; game detail toggle and Escape dismissal worked; console had no warnings or errors. Social links currently point to generic platform homepages, so actual profile destinations remain unverified. No automated lint or test scripts exist.
- Next action: Supply the intended social profile URLs if the links should lead directly to the creator accounts.

## 3D poster cases — 2026-11-12
- Last updated: 2026-11-12 17:00 IST
- Task: Make the game posters look like real 3D boxes and show a preview.
- Status: COMPLETE
- Completed: Reviewed current case markup and layered CSS; the collection already has separate box faces, but its shallow angle and face styling make depth hard to read.
- Files changed: CODEX_HANDOFF.md (this entry).
- Evidence: `rg` inspection of `.game-case-large` and existing uncommitted worktree.
- Blockers: None.
- Next action: Refine the case geometry and material treatment, then build and inspect the collection in a browser preview.
- Milestone: Added a top face and refined the collection cases' angle, edge shading, cover frame, and depth in `src/App.jsx` and `styles.css`.
- Next action: Run the build and inspect the collection preview, adjusting any visible geometry defects.
- Preview finding: The inherited `filter: drop-shadow` flattened the 3D descendants in the browser. Removed the filter from large cases and retained the back-face shadow so the actual box faces can render in depth.
- Next action: Reinspect the preview and rebuild.
- Final verification: `npm run build` passed; browser preview confirmed visible side and bottom faces on the cases, and the browser console reported no warnings or errors. Preview left open at `http://127.0.0.1:5173/` with the collection displayed.
- Next action: Review the open preview; drag a case to rotate it or click to open its details.

## Opening game cases and collection additions — 2026-11-12
- Last updated: 2026-11-12 17:10 IST
- Task: Make selected cases open like a book with a disc, game name, developer, release date and 100% played; add Control, Hitman World of Assassination and the Tomb Raider reboot trilogy.
- Status: COMPLETE
- Completed: Inspected existing case interaction and data. It already has a detail view but lacks developer/release metadata and a physical opening animation. Using original game release dates, and the 2023 World of Assassination rebrand date for Hitman.
- Files changed: CODEX_HANDOFF.md (this entry).
- Evidence: Existing `src/App.jsx` and `styles.css`; Control original release corroborated by Remedy press release dated 27 August 2019.
- Blockers: None.
- Next action: Add complete metadata and five titles, implement hinged case animation, build, and verify desktop/mobile interaction.
- Milestone: Added five requested games and developer/release metadata for all entries in `src/App.jsx`. Reworked the detail case to animate a cover around a hinge, reveal its information opposite the disc, and return to the collection on close; added responsive styles in `styles.css`.
- Next action: Build and test the case opening, content, new games and responsive layout in the browser.
- Verification: `npm run build` passed. Browser showed the animated cover opening to the developer, date, 100% and disc; Escape returned to the collection. Inspected at desktop and 390px viewport; browser console had no warnings or errors. All five new Steam cover URLs returned HTTP 200 via `curl`. Preview remains open at `http://127.0.0.1:5173/`.
- Next action: Review the collection in the open preview.

## Straight cases and continuous opening — 2026-11-12
- Last updated: 2026-11-12 17:25 IST
- Task: Keep cases straight by default, retain manual pointer/touch rotation, and make case opening and closing seamless.
- Status: COMPLETE
- Completed: Inspected existing case transforms and modal transitions. Opening currently removes the collection and closing immediately unmounts the detail view.
- Files changed: CODEX_HANDOFF.md (this entry).
- Evidence: `src/App.jsx` GameShelf and GameModal; final `.game-case-large` rules in `styles.css`.
- Blockers: None.
- Next action: Straighten resting and hover transforms, preserve the collection behind the detail, animate close before returning, and verify pointer drag and both dismissal paths.
- Milestone: Straightened case transforms without removing drag rotation, kept the collection mounted behind the detail, and made dismissing the detail wait for the hinged cover to close before returning. Escape targets the active detail first; reduced-motion users return immediately.
- Next action: Build and inspect interactions including drag, case toggle, close, Escape, and preserved collection position.
- Verification: `npm run build` passed. Browser confirmed straight resting cases, pointer drag rotation, cover toggle, and Escape closing the cover before returning to the preserved collection; console had no warnings or errors. Preview remains open at `http://127.0.0.1:5173/`.
- Next action: Review the interaction in the open preview.

## Open the selected box itself — 2026-11-12
- Last updated: 2026-11-12 17:13 IST
- Task: Make the actual selected collection box open and close, rather than replacing it with a separate detail view.
- Status: COMPLETE
- Completed: Reviewed the current implementation; the selected box is currently hidden behind a separate detail modal, which causes the discontinuity the user reported.
- Files changed: CODEX_HANDOFF.md (this entry).
- Evidence: `DiscCase`, `GameModal`, and `GameShelf` in `src/App.jsx`.
- Blockers: None.
- Next action: Move the disc and information into each case, hinge its existing front cover, and verify opening, closing, rotation, and responsive layout in the live preview.
- Milestone: Removed the separate detail modal. Each `DiscCase` now contains its own disc tray and a two-sided hinged lid, with details on the lid's inside; clicking the same case toggles it and Escape closes it. Rotation remains on the case itself.
- Next action: Build and inspect real interaction on desktop and phone, correcting clipping or geometry issues.
- Preview finding: Left-column covers swung partly off-screen. Added a coordinated translation of those same boxes as their lids open, keeping the hinge and tray attached and the contents visible.
- Next action: Verify both columns, closing, drag, phone layout, and production build.
- Verification: `npm run build` passed. Browser confirmed the original case lid opens over its own disc tray, left and right columns fit at desktop and 390px, Escape closes the same case, and console reported no warnings or errors. The pointer rotation implementation was retained. Preview remains open at `http://127.0.0.1:5173/`.
- Next action: Review the live collection preview.

## Homepage 3D shelf — 2026-11-12
- Last updated: 2026-11-12 17:14 IST
- Task: Make the homepage shelf feel like physical 3D game boxes are placed on it.
- Status: COMPLETE
- Completed: Inspected the homepage and shelf styles. The current spines stretch across the shelf as flat, wide panels, obscuring individual box depth.
- Files changed: CODEX_HANDOFF.md (this entry).
- Evidence: Browser preview and `ShelfSpine` / `.shelf-spine` styles.
- Blockers: None.
- Next action: Give each shelf case individual depth and a visible cover face, retain its collection interaction, and verify desktop/mobile in the browser.
- Milestone: Changed shelf markup to give each box a cover surface and separate printed spine; added dimensional transforms, individual sizes and contact shadows in `styles.css` while retaining collection click behavior.
- Next action: Build, inspect desktop/mobile rendering and interaction, and adjust geometry as needed.
- Verification: `npm run build` passed. Browser inspection at desktop and 390px showed distinct dimensional cases resting on the shelf; clicking a case opened the collection. Console reported no warnings or errors. Preview remains at `http://127.0.0.1:5173/`.
- Next action: Review the homepage shelf in the preview.

## Homepage and bento refinement — 2026-11-12
- Last updated: 2026-11-12 17:14 IST
- Task: Improve the homepage and bento boxes while preserving existing content and game shelf interaction.
- Status: COMPLETE
- Completed: Reviewed existing desktop and phone layouts. The featured card's text wrapper lacks its intended layout styling; desktop social cards are cramped and mobile hides them entirely.
- Files changed: CODEX_HANDOFF.md (this entry).
- Evidence: Existing homepage CSS/markup and prior desktop/mobile browser preview.
- Blockers: None.
- Next action: Refine hierarchy, responsive card sizing and typography, show the social cards on mobile, and verify visual layout and interactions in the existing local preview.
- Milestone: Fixed featured-copy layout, introduced mobile social cards, and refined responsive hero, bento sizing, typography, colors, spacing and focus/hover states in `src/App.jsx` and `styles.css`.
- Next action: Build and inspect the revised desktop and phone layouts, then test shelf and links for regressions.
- Verification: `npm run build` passed. Browser reviewed desktop and 390px layouts; featured text is separated and social cards appear on mobile. Shelf click opened the collection, and console reported no warnings or errors. Local preview remains at `http://127.0.0.1:5173/`.
- Remaining limitation: Social links still use platform homepages pending actual account URLs.
- Next action: Review the homepage preview and supply profile URLs when available.

## Larger DVD cases on shelf — 2026-11-12
- Last updated: 2026-11-12 17:16 IST
- Task: Enlarge the homepage game cases and make them look like DVD boxes placed on the shelf.
- Status: COMPLETE
- Completed: Reviewed the current shelf geometry; the visible cover surfaces are very narrow and make the cases appear small.
- Files changed: CODEX_HANDOFF.md (this entry).
- Evidence: Existing `.shelf-spine`, `.shelf-box-cover`, and `.shelf-box-spine` rules.
- Blockers: None.
- Next action: Increase case dimensions and present their covers with a physical spine and contact shadows, then verify desktop/mobile and shelf interaction.
- Milestone: Enlarged the homepage cases, oriented the cover fronts toward the visitor, and added a narrow physical spine and contact shading while retaining the shelf click behavior.
- Next action: Build and inspect desktop and mobile previews; correct any visual or interaction issues.
- Preview refinement: Adjusted case proportions to better match DVD covers; at phone widths the shelf shows four larger cases while the full collection remains accessible.
- Next action: Recheck both viewports and the shelf-to-collection interaction, then rebuild.
- Verification: `npm run build` passed. Browser inspection at desktop and 390px confirmed larger cover-facing cases seated on the shelf; a mobile shelf click opened the complete collection, and the console had no warnings or errors. Preview remains at `http://127.0.0.1:5173/`.
- Next action: Review the open homepage preview.

## Visible 3D shelf cases — 2026-11-12
- Last updated: 2026-11-12 17:19 IST
- Task: Ensure homepage shelf games visibly read as 3D boxes.
- Status: COMPLETE
- Completed: Inspected the current shelf geometry. Its shallow angle and narrow depth leave covers looking flat.
- Files changed: CODEX_HANDOFF.md (this entry).
- Evidence: Existing shelf cover and spine transforms in `src/App.jsx` and `styles.css`.
- Blockers: None.
- Next action: Add connected back, side, and top surfaces with sufficient perspective, then verify desktop and mobile visually and test collection access.
- Milestone: Added connected back, side, and top surfaces to every shelf case and increased depth and perspective in `src/App.jsx` and `styles.css`.
- Next action: Inspect actual rendering at desktop/mobile, test click access, and build.
- Verification: `npm run build` passed. Browser inspection at desktop and 390px showed connected visible side faces and depth on the shelf cases; console had no warnings or errors. The shelf click handler was unchanged from the previously verified implementation. Preview remains at `http://127.0.0.1:5173/`.
- Next action: Review the live shelf preview.

## Centred transparent DVD case — 2026-11-12
- Last updated: 2026-11-12 17:21 IST
- Task: Move the selected actual DVD box to the screen centre, blur its surroundings, close on outside click, open from the centred position, and render a transparent shell, reversed cover and more realistic disc.
- Status: COMPLETE
- Completed: Inspected the existing in-place hinge and collection. The selected case must remain the same element while moving, rather than swapping to another modal.
- Files changed: CODEX_HANDOFF.md (this entry).
- Evidence: `DiscCase` and `GameShelf` in `src/App.jsx`; existing case geometry in `styles.css`.
- Blockers: None.
- Next action: Implement measured case movement and backdrop, staged hinge opening/closing, transparent surfaces and disc materials; test both shelf and collection entry, outside dismissal and responsive layouts.
- Milestone: Added measured movement of the same case to the viewport centre, staged hinge opening, a blurred click-to-close backdrop, direct shelf selection, translucent materials, reversed inside artwork, and new disc shading.
- Next action: Build and visually verify direct shelf selection, collection selection, centred animation, backdrop dismissal, and mobile fit; correct any geometry or timing defects.
- Verification: `npm run build` passed. In a clean browser tab, one shelf click selected and centred the case; desktop and 390px previews showed the hinged interior, mirrored artwork, disc, and blurred collection. Outside click closed it on desktop and mobile; browser console had no warnings or errors. The original tab has an unsaved browser-comment overlay, so a separate clean tab was used for click verification.
- Next action: Review the local preview at `http://127.0.0.1:5173/`.

## Reduce centred case zoom — 2026-11-12
- Last updated: 2026-11-12 17:24 IST
- Task: Reduce the zoom of the centred open DVD case.
- Status: COMPLETE
- Completed: Identified the current scale cap of 1.8 and viewport-based sizing in `focusCase`.
- Files changed: CODEX_HANDOFF.md (this entry).
- Evidence: `src/App.jsx` focus-case scale calculation.
- Blockers: None.
- Next action: Lower the scale and viewport occupancy, then build and inspect desktop and phone previews.
- Milestone: Reduced the scale cap and limited the open case to approximately 78% of viewport width and 55% of viewport height.
- Next action: Build and verify the centred result at desktop and phone widths.
- Verification: `npm run build` passed. Desktop and 390px browser previews showed the smaller centred open case with its details visible; console reported no warnings or errors.
- Next action: Review the updated local preview at `http://127.0.0.1:5173/`.

## Verify game posters — 2026-11-12
- Last updated: 2026-11-12 17:25 IST
- Task: Ensure every game has its own matching poster.
- Status: COMPLETE
- Completed: Identified 18 unique Steam artwork IDs in `src/App.jsx`.
- Files changed: CODEX_HANDOFF.md (this entry).
- Evidence: Current game catalog and cover URL function.
- Blockers: None.
- Next action: Verify each ID against its game and test each poster URL; fix missing or mismatched art and verify in the browser.
- Milestone: Checked all 18 artwork URLs and Steam game IDs. Found missing images for both Prince of Persia games and an incorrect Two Thrones ID; fixed the ID and added verified local poster art for both. Also used the original Vice City poster rather than the Definitive Edition cover. Assets are `public/posters/sands-of-time.jpg`, `two-thrones.jpg`, and `vice-city.jpg` (art sourced from the corresponding Wikipedia game pages). Other 15 unique Steam images returned HTTP 200 and matched the game or its named edition.
- Next action: Build and verify the three local posters and the full collection in the browser.
- Verification: `npm run build` passed. Browser inspection confirmed all 18 distinct poster images loaded successfully, including the corrected Sands of Time case; console had no warnings or errors. Steam metadata was checked against all existing IDs, with the two corrected Prince of Persia entries and original Vice City cover handled locally.
- Next action: Review the collection at `http://127.0.0.1:5173/`.

## Shelf opens collection first — 2026-11-12
- Last updated: 2026-11-12 17:29 IST
- Task: Clicking any homepage DVD should open the whole collection; clicking a DVD in the collection should open that specific case.
- Status: COMPLETE
- Completed: Located the pending selection that currently opens a specific case immediately after the shelf click.
- Files changed: CODEX_HANDOFF.md (this entry).
- Evidence: `GameShelf` pending state and shelf click handler in `src/App.jsx`.
- Blockers: None.
- Next action: Remove the automatic selection, preserve collection case selection, build, and test the two-step interaction.
- Milestone: Removed the homepage's automatic case selection and updated its accessible label to identify the collection action. Collection selection retains the existing centred case interaction.
- Next action: Build and test homepage-to-collection and specific case opening and closing.
- Verification: `npm run build` passed. Browser test clicked a homepage box and saw the complete collection with no case selected, then opened Red Dead Redemption specifically and confirmed its matching details; outside click initiated closing. Console reported no warnings or errors.
- Next action: Review the updated preview at `http://127.0.0.1:5173/`.
