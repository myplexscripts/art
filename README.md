# Scenes

Static recreations of the Essentials genre covers, with all text and Apple logos removed, are available in [`covers/essentials/`](covers/essentials/).

Scenes includes the 32 original living posters published at [WAVZ](https://wavz.us), five **Music Series** posters, three **Geometry** scenes, six **Dreamscapes** and seven **Almanac** scenes: 53 scenes across ten series. Original WAVZ artwork, code and audio are by **Nick Saulino**. Source attribution is retained in this repository; the app has no credit footer.

The existing original **Lantern Cove** page is preserved at [`lantern-cove/index.html`](lantern-cove/index.html).

[`STYLE.md`](STYLE.md) is the style guide for making new scenes with an AI, from a text prompt or a reference image. It describes **Cutlight**, the carved-print style of the Almanac scenes, and contains the whole drawing engine and a working example. [`docs/style-flat.md`](docs/style-flat.md) is the earlier guide, for the flat poster style of the original scenes.

## Run

No build or dependencies are required. Serve this directory over HTTP so the browser can load JavaScript modules:

```sh
python3 serve.py 8000
```

Open `http://localhost:8000/`. The local server supports byte-range requests, which Safari needs for streamed audio; ordinary static hosting such as GitHub Pages supports them too. Open an individual poster using `?scene=beach`, for example. The page also works beneath a path such as `/art/`: navigation, icons and audio are relative to the site. `.nojekyll` supports static GitHub Pages hosting.

Opening a poster fills the entire viewport with artwork, including the safe areas beneath a phone's status bar, notch and home indicator. The bottom controls overlay the artwork and respect those safe areas; hiding them leaves no reserved strip. This applies to browser playback, native fullscreen and the standalone PWA. The gallery-to-player transition removes the thumbnail's frame. The clock stays invisible during expansion and fades in over 180 ms after the poster has landed and Barlow Condensed has loaded. Closing fades the clock out before the poster starts shrinking. Rapid navigation cancels outgoing viewers without leaving a second clock or restoring stale page styles. Reduced motion skips both transitions. Browsers with the DOM Fullscreen API can hide their browser chrome; iPhone Safari keeps its own browser bars, while the installed PWA fills the screen. The old iPhone video-player workaround is removed to avoid its letterboxing and preserve the app's controls.

The app adds no status-bar tint, blur, gradient or overlay. The page and manifest omit `theme-color`, and iOS uses `black-translucent` with `viewport-fit=cover` so the artwork can show beneath the status bar in the installed PWA. Any remaining blur or glass in Safari/iOS chrome is controlled by the operating system; websites have no API to remove it. Recent installed-PWA top-edge fade reports include [this iOS issue](https://github.com/stephanfo/club-o-clock/issues/112); the report describes failed CSS and metadata workarounds. Gallery and welcome content stay below the status-bar safe area, with extra space for headings and controls. The welcome fits the currently visible viewport as Safari’s bars expand or collapse. Full-screen artwork still extends beneath the status bar. The manifest URL and the complete local JavaScript/CSS module graph are versioned to prevent mixed cached releases.

The bottom bar's **Clock** button toggles a local-time clock. It is off by default, updates on the minute and refreshes when the app resumes. Barlow Condensed uses fixed character slots, with room reserved for two hour digits and the locale's day period. The colon and other characters stay in place through every time change, and the clock's fitted size remains constant. Changed characters scroll upward as their replacements enter from below; toggling the whole clock uses that same 480 ms motion for every visible character. The default weight is 800. Text is fully opaque during playback, with no shadow, and sits beneath the print grain. The clock starts white. Tap it to switch between white and the last colour explicitly chosen for that scene.

**Colour** opens a picker with **White**, up to eight distinct colours from the poster, and **Pick from scene**. It samples a tapped pixel directly from the artwork canvas, so grain and clock overlays cannot affect the result; it also works on mobile browsers. A small swatch beside the tool shows the selected custom ink. Poster swatches and custom selections keep their exact RGB colour through movement, animation, reloads and hue cycling. Colour choices are remembered separately for each poster, including the last non-white choice for quick taps; earlier custom selections remain intact. Earlier automatic choices become white while preserving any separately chosen colour. Opening the picker turns the clock on if needed. Tab stays within the editor and Escape cancels scene sampling or closes the editor.

Clock colour changes only when the user chooses an ink in the picker or taps the clock to switch between that ink and solid white. Poster animation, placement and the Geometry colour cycle do not recolour it.

Hold the clock for 380 ms to drag it anywhere within the poster; a small compression and rebound confirms the hold. Placement and centring use the visible lettering, excluding blank hour cells, outer font bearings and invisible touch padding. Character slots still keep their fixed widths and the fitted size always reserves the longest time. The placement measurements stay fixed between gestures and changes in the hour field, so thin replacement minute digits do not shift the other characters. Dragging to the left or right edge pins that visible edge; it stays there through hour-length changes, resizing, rotation and reloads. Elsewhere, existing cells stay in place when an hour digit appears or disappears, with a placement correction only if the new digit would leave the poster. Placement is stored separately for each poster as normalized coordinates, with older saved edge attempts carried forward. Triple tap clears that poster's position and glides the visible clock back to the centre with a gentle overshoot. Single taps wait briefly so a triple tap does not change colour. Pinch to resize; at its largest size, up to 3% of the lettering can clip beyond each screen edge. An oversized clock stays centred on the filled axis. Saved zoom is reconciled with the visible size limit, and each pinch movement uses the previous distance, so shrinking responds immediately even after reaching that limit. Quick horizontal swipes adjust weight (100–900). Size and weight stay saved across scenes and reloads. Trackpad pinch also resizes it. Keyboard controls: Enter/Space for colour, +/− for size, left/right arrows for weight, Shift+arrows for placement, and Home to centre. Reduced motion removes the digit, hold and centring animations. [View the clock](docs/player-clock-preview.png).

On the first visit, a short welcome splash leads to the app's features and an animated iPhone installation guide. It demonstrates Safari's page menu, Share, scrolling to Add to Home Screen, keeping Open as Web App enabled, adding the icon and opening Scenes without browser bars. The steps follow [Apple's iPhone guide](https://support.apple.com/guide/iphone/turn-a-website-into-an-app-iph42ab2f3a7/ios). The top **Skip** button dismisses the welcome; the bottom **Next** button advances from features through each installation step and then returns to the gallery. **Back** returns to the previous step. The welcome occupies the visible viewport, keeps navigation visible and scrolls its own content while freezing the gallery; closing restores the exact gallery position. Its scroll lock also works when a first visit opens directly into a scene. Pause, replay, direct step selection and skipping are available; reduced motion uses static, manually advanced steps. Installed PWA launches show the features and skip installation instructions. Dismissing the welcome is remembered on that device. The gallery has no welcome or iPhone-setup button.

**Barlow Condensed** is the fixed global font for the interface, headings, poster lettering and clock; the preview selectors have been removed. Interface labels, onboarding copy, phone-guide labels and the clock colour editor have a 16px minimum, with larger headings retained. All 46 gallery cards use HTML captions beneath the artwork: 28px names and 16px series/number labels. Captions therefore keep their real text size independently of canvas resolution or thumbnail size. Other framed canvas layouts also use a 16 CSS-pixel caption minimum. Clock colour, weight, size and position preferences stay intact; earlier preview font choices are ignored. All nine static font weights (100–900) load before clock fitting. Google Fonts WOFF2 files are self-hosted under [`live/fonts/`](live/fonts/) with their SIL Open Font License and source URLs, so font loading needs no Google connection at runtime.

The gallery has light and dark appearances. On a fresh device it follows `prefers-color-scheme`, including system changes while the page is open. The **Dark mode** switch changes the gallery and welcome palette and remembers that explicit choice across visits. The artwork and clock palettes remain scene-specific.

The toolbar's **Focus** button offers 15-, 30-, 45- and 60-minute sessions, with 30 minutes selected by default, or a custom whole-minute duration from 1 to 99. Starting a session replaces the time with a fixed-width, animated `MM:SS` countdown beneath the grain. It keeps the clock's colour, weight and movable per-scene position; countdown size is saved separately so ending a session restores the normal clock's size and on/off preference. Controls offer pause, resume and end. A completed focus session offers a five-minute break, and a completed break offers another 30-minute focus session; neither starts automatically.

The timer stores an absolute deadline and a paused remainder. It continues between scenes and the gallery and survives reloads or a PWA reopening. A small gallery control shows its remaining time and opens the same controls. If the browser suspends the app, it catches up on return rather than counting missed intervals. Completing a session gently stops both music and ambience, retaining their volume settings so either can be turned back on explicitly. The completion notice disappears after five seconds, including across reloads; the Focus controls still offer a break or a new session. The original **Soft Arrival** chime always plays once on completion while the app is visible, independently of the music and ambience mute settings, and its tail continues after the notice disappears. An unfinished background alert waits until the app returns; a fresh page may need a tap to unlock iOS audio. Completed-session acknowledgement is remembered. Timer controls use the global Barlow Condensed font with a 16px minimum, respect mobile safe areas and keyboards, trap keyboard focus, and support Escape and reduced motion.

Clock depth is temporarily inactive in the app, with no toolbar button or loaded depth editor. Its authored layer boundaries, renderer, picker module and saved selections remain intact for future use. The viewer's `DEPTH_ENABLED` switch disables foreground compositing without deleting those preferences.

The retained depth renderer uses a foreground coverage mask clipped to the clock's area, captured during the existing Canvas 2D drawing pass. The finished poster is shown through that mask so its colours and translucent details stay unchanged. Every active scene except the seven Almanac scenes has authored boundaries; gallery previews use the original rendering without depth. [`scene_depth.py`](scene_depth.py) maintains their labels and reapplies the original scene boundaries during an upstream refresh. Geometry, Dreamscapes and the archived Afterglow Arcade stage supply their own boundaries. No segmentation service, image downloads or WebGL are required. [Archived depth editor preview](docs/clock-depth-preview.png).

## Included posters

| Series | Posters |
| --- | --- |
| Nocturne | Moonpath, Hidden Falls, Lantern Harbor, Campfire Ridge, Night Train, Desert Mesa, Northern Lights |
| Weather | Summer Storm, First Snow, Fog Bank, Autumn Gale, After the Rain |
| Window | Rainy Cafe, Sleeper Car, Cabin Window, City Loft, Sea View |
| Daybreak | Rice Terraces, Lavender Field, Alpine Lake, Balloon Dawn, Savanna Sunrise |
| Deep | Kelp Forest, Coral Garden, The Wreck, Jellyfish Bloom, Open Blue |
| Orbit | Earthrise, Ringed Giant, Space Station, Red Planet, Comet Pass |
| Music | Needle Drop, Tape Loop, Blue Hour, Brass Midnight, Signal Bloom |
| Geometry | Stacks, Blooms, Deep Waves |
| Dreamscapes | Sea Door, Endless Arches, Hanging Gardens, Moon Stairs, Mirror Garden, After Hours |
| Almanac | First Blossom, Sunflower Hour, Covered Bridge, Skating Pond, Upstairs, Skylight, Mountain Line |

**Needle Drop** (`?scene=needledrop`) is an original animated listening-room scene: a detailed direct-drive turntable with vinyl grooves, strobe dots, a calibrated pitch fader and a cueing lever, flanked by cloth-front speakers. A shelf of records, rainy round window, pendant light, sleeve, plant and steaming mug establish the room. Its warm rose, plum and teal inks use the collection's shared poster frame. This poster is intentionally silent: it creates no audio context, requests no audio files and hides the player audio controls.

The rest of the Music Series is also original and silent:

- **Tape Loop** (`?scene=tapeloop`): wound tape, turning reel hubs, guides and an inspection window; a stereo receiver with analog meters, slatted afternoon light, record shelves, a pencil and an open tape case.
- **Blue Hour** (`?scene=bluehour`): an open-front upright piano with strings, dampers, hammer mechanisms, ivory keys, pedals and an upholstered bench. Marked scores, a working metronome and lamp sit beneath a rainy city window.
- **Brass Midnight** (`?scene=brassmidnight`): a tapered saxophone with pearl keys, rods, bow guards and an engraved bell, resting on a padded stand. Velvet curtains, a rhythm section, ribbon microphone, near tables and moving stage light complete the jazz room.
- **Signal Bloom** (`?scene=signalbloom`): a wood-sided analog synth with labeled modules, calibrated pots, patch-plug collars, faders and a phosphor-style scope. Test gear, circuit studies, a task lamp, headphones and a penciled patch sheet fill the workshop.

Silk Current, Orbital Drift, Tidal Bloom and Afterglow Arcade are no longer registered in the gallery. Their earlier [four-poster preview](docs/music-art-preview.png) and [`music-art-references.json`](music-art-references.json) remain archived in the repository.

The scenes use deterministic geometry for fine details and independent, slow clocks for environmental movement. Wood grain, metal fasteners, glass reflections and instrument mechanisms are drawn as vectors; there are no image or audio dependencies in the Music Series.

The **Geometry** collection contains only **Stacks**, **Blooms** and **Deep Waves**. The Essentials series and the other Geometry scenes are no longer registered in the gallery. Previously supplied static Essentials covers remain archived in `covers/essentials/`. Existing `?scene=sand` links open Deep Waves.

All three Geometry scenes use flat shapes and a muted, bedside-friendly palette. Gallery cards display the same name, series and number band as the original posters and rely on the page's global grain, with no grain baked into their artwork or an extra card overlay. The gallery and viewer retain the same grain strength. Full-screen playback fills every edge, with grain covering both the artwork and clock. Stacks and Blooms each complete a continuous hue cycle every 90 seconds; Deep Waves keeps a fixed blue hue with layered lighter and darker shades. Animations use standard Canvas 2D and cached vector paths for mobile Safari. Their clocks are independent of frame rate and remain consistent after a resize or a long pause.

| Scene | Motion | Reused ambience and music |
| --- | --- | --- |
| **Stacks** (`?scene=stacks`) | Flat bars are exactly five times the previous thickness. Left/right arrivals and camera drift independently change pace through smooth seeded randomness. Shades run from light at the top to dark at the bottom. Bounded drift always leaves background showing. | Open Blue: deep-water ambience and its two music tracks. |
| **Blooms** (`?scene=blooms`) | Contrasting shades alternate between expanding flowers. A new bloom starts at zero radius every 5.8 seconds. Four-, six-, three- and five-lobed shapes take turns about every three minutes, with enough time to fill the canvas. Existing blooms keep their shape as the next variation emerges from the center. | Lavender Field: field ambience and its two music tracks. |
| **Deep Waves** (`?scene=deepwaves`) | Concentric water ripples expand outward while the scene slowly scrolls vertically and drifts sideways. Gentle reversals keep the scroll continuous. Inner layers are lighter and outer layers darker, all in one fixed blue hue. | Open Blue: deep-water ambience and its two music tracks. |

The audio uses existing local files, streamed and crossfaded through the same Ambience, Music and Next Track controls as the original scenes. Track choices are saved separately for each new scene. On iOS, an initial tap can unlock playback when autoplay is blocked.

[View the Geometry scenes](docs/geometry-preview.png) or [watch ten seconds of their motion](docs/geometry-motion.mp4). These exported previews contain no grain. [`geometry-references.json`](geometry-references.json) records the authored motion and audio sources. No external SVGs or image assets are needed.

The **Dreamscapes** series contains six original illustrated places. Flat architectural shapes, botanical details and muted inks use the existing poster language, with layered wind, water and perspective animation adapted from the gallery's original scenes. The gallery supplies its usual titles, numbers and global grain; the player supplies full-bleed artwork, grain over the clock, clock gestures and colours, the focus timer and independent audio sliders. No grain is baked into these images, and no new audio or image dependencies are needed.

| Scene | Motion | Reused ambience and music |
| --- | --- | --- |
| **Sea Door** (`?scene=seadoor`) | Wind carries sand trails and dust over the dunes, bends rooted grass and moves two cloud layers. Inside the doorway, travelling wave crests, foam and moonlight glints surround a crossing, bobbing skiff. | Moonpath (beach). |
| **Endless Arches** (`?scene=endlessarches`) | Arches and paving approach the viewer 3.4 times faster than their first version, against moving cloud banks. Reindexing preserves continuous travel; the planter is removed. | Desert Mesa. |
| **Hanging Gardens** (`?scene=hanginggardens`) | Orchards visibly drift at different rates. Trees, leaves, hanging vines and flowers follow the wind with different delays. Pool rings spread and a waterfall flows from the floating garden. | Lavender Field. |
| **Moon Stairs** (`?scene=moonstairs`) | An endless escalator carries individual grooved treads along a fixed curved track towards a stationary moon. A new tread enters every 2.2 seconds, shrinking into the distance. Stringers, rails and posts remain stationary while wisps drift below. | Northern Lights. |
| **Mirror Garden** (`?scene=mirrorgarden`) | Wind moves the trees and leaves. The enlarged lake reflects the current sky, moon and upright trees; travelling water distortion, spreading rings and swimming fish move across the reflection. | Hidden Falls. |
| **After Hours** (`?scene=afterhours`) | A city corner at night, composed after the supplied cartoon street still: a purple corner wall with blue folding shutters, a lamp post with its 156th street sign, blue and violet apartments, a teal block with a water tower, a parked sedan and a brick building with arched windows, a fire escape and a herringbone door. The overhead lamp casts a flat violet cone. Everything inside it is repainted in lamp-lit inks, and the ground catches an oval pool. The lamp occasionally dips and dims the whole beam, moths circle its lens and a distant skyline shows late windows. Rooms switch on and off, one television flickers, clouds drift, steam rises from a storm drain, a puddle ripples and paper and a leaf tumble across the corner. Still parts are baked once per screen size so playback stays light; tall screens move closer. The illustration is original, with no characters, logos or reused footage. | First Snow. |

Their palettes stay within each scene's inks. Standard Canvas 2D paths and time-based motion allow the same artwork to recompose for mobile Safari, portrait and landscape screens. [View the Dreamscapes](docs/dreamscapes-preview.png) or [watch their motion](docs/dreamscapes-motion.mp4); these exported previews contain no grain.

The **Almanac** series is original: the four seasons, a city, a skylight and a mountain railway. It has its own style, [Cutlight](STYLE.md): every form is built from tapered cut marks shaded by one light, in true perspective, with wind, water, falling leaves and people moving by physical rules. The engine is `live/cutlight.js`; section 9 of `STYLE.md` holds a copy of it, so change both together. Each scene borrows the sound of an existing one.

- **First Blossom** (`?scene=firstblossom`): spring. A child swings from an old cherry over a stream; ducks go by and petals drift down.
- **Sunflower Hour** (`?scene=sunflowerhour`): summer. A lane between sunflowers, a wind pump turned by the gusts, swallows, bees and distant thunderheads.
- **Covered Bridge** (`?scene=coveredbridge`): autumn. A red lattice bridge among maples, seen from the river, with geese overhead and a walker crossing inside.
- **Skating Pond** (`?scene=skatingpond`): winter. Skaters lean into their turns round a lit bandstand while the band plays.
- **Upstairs** (`?scene=upstairs`): city night. A corner building with people at home behind its windows, a café below, and traffic on a wet street.
- **Skylight** (`?scene=skylight`): an attic whose light comes and goes as clouds cross the moon, with a sleeper and a cat at the glass.
- **Mountain Line** (`?scene=mountainline`): a steam train rounds a curved stone viaduct between snowy peaks at first light.

[View the Almanac](docs/almanac-preview.png); the preview contains no grain.

All **132 original WAVZ audio files** are included in `live/audio/` (about 553 MB), so playback does not depend on WAVZ's CDN. Audio starts after browser interaction when autoplay restrictions apply. Ambience and music have separate volume and mute controls; available music tracks cycle as in the original.

**Soft Arrival** is an original Scenes chime: three soft bell notes (D4, A4, D5) with a rounded attack and a warm reverberant tail. The 7.2-second [MP3](live/audio/scenes-chime.mp3) plays on focus completion; the [WAV master](live/audio/scenes-chime.wav) is also included. It uses synthesized tones and room reflections, with no third-party samples. To regenerate it, install NumPy and SciPy, make ffmpeg available, and run `python3 make-chime.py`.

## Desert Mesa panorama

[`panorama.html`](panorama.html) plays **Desert Mesa Drift**, an endless panoramic version of Desert Mesa made for a TV home-screen background. The plain slides from right to left with five depth layers. The far tableland moves about 11 design units a second and the foreground about 80. The moon, its halo and the stars stay put. Each layer is a repeating strip that travels a whole number of its own widths in six minutes. The wind pumps, grass, dust, twinkling stars, clouds, tumbleweeds, meteors and distant headlights also complete whole cycles in that time, so the six-minute loop has no seam. The panorama adds stone arches, telephone poles, a ranch fence, prickly pear, yucca and ocotillo to the original scene. [`live/mesapano.js`](live/mesapano.js) draws it in 1080-tall design units, so any width shows more plain rather than a stretched one.

To record the loop as a video, install ffmpeg and run:

```sh
npm install --no-save @napi-rs/canvas
node make-panorama.mjs --out mesa-panorama.mp4                         # 1920x1080, 60 fps, H.264
node make-panorama.mjs --width 3840 --height 2160 --fps 30 --out mesa-panorama-4k.mp4
node make-panorama.mjs --still mesa-panorama.png --width 3840 --height 2160
```

The video's last frame falls one step before the loop point, so a player set to repeat shows no seam.

## Snapshot and refresh

`wavz-source.json` records the original asset URLs, retrieval time, sizes and SHA-256 hashes. `wavz-audio.json` records all audio URLs, sizes and hashes. Scene drawing code is copied as published. Hosting adaptations remove upstream Google Analytics, make URLs relative and use local audio.

To refresh the published snapshot, with Python 3.9+ and Node.js 22+ installed:

```sh
python3 import-wavz.py
python3 import-audio.py
```

The first script follows same-site browser dependencies, reapplies hosting adaptations and retains the Music, Geometry and Dreamscapes collections, Scenes branding, footer removal, reused audio sources, local player, movable clock with per-poster colours and retained depth logic, the focus timer and original chime, sequenced clock fades, fixed Barlow Condensed typography with a 16px interface minimum, readable HTML gallery captions, system-aware gallery themes, a full-screen welcome guide, versioned UI assets, Geometry grain and untinted browser chrome. [`live/player-local.js`](live/player-local.js) is the maintained viewer; `live/player.js` re-exports it after an upstream refresh. The second fetches all audio referenced by scenes that support audio, skips files already downloaded and records files unavailable at the source. Neither changes the preserved Lantern Cove page.
