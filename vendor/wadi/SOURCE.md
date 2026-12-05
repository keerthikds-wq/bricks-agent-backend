# Wadi viewer (vendored build)

The built web viewer of **Wadi**, a parametric home designer by Ashutosh Bijoor, under the
MIT licence (see `LICENSE`).

- Upstream: <https://github.com/bijoor/wadi>, forked at <https://github.com/keerthikds-wq/wadi>
- Build: `docs/app` at commit `a144e08aec7816f390920d897b0214b01057fbf6` (2026-12-01),
  copied unmodified, apart from dropping a stray `_surve_tmp.json`.
- Also: `docs/2d/roof/roof-cross-section.svg`, the eave drawing the viewer fetches from `../2d/`.

## How Bricks Agent uses it

Served at `/wadi/app/` (`index.js`, with its own content policy: inline scripts, blob workers
and WebAssembly, allowed on this path only). The app opens `/wadi/app/?load`, which is
Wadi's embed mode and waits for a design. It then:

1. fetches the design with the user's own login: `GET /api/projects/:pid/ai/plan-wadi`
   (`Utils/planToWadi.js` builds it from the saved floor plan);
2. hands it to the page: `window.wadi.load(design)`;
3. hides the architect chrome with a stylesheet and `wadi.setPanels(false)`.

No token or user data reaches the page.

**Outside requests the 3D scene makes (as built upstream):**
- the sky/lighting map: `https://dl.polyhaven.org/.../citrus_orchard_road_puresky_1k.hdr`
  (Poly Haven, CC0);
- text-rendering data for 3D labels: `https://cdn.jsdelivr.net/gh/lojjic/unicode-font-resolver@v1.0.1/...`;
- furniture models from `templates.wadi.house`, only for a design with furniture (ours have none).

Our content policy blocks all of these, and with the first two blocked the 3D view
renders black. (An earlier version of this note said there were no outside requests:
that check was cut off at 25 lines and missed them.)

**So the first two are self-hosted** (owner's decision, 2026-12-06), and three literals in
`app/assets/viewer-O2YFBMVF.js` are rewritten. Redo these after any update:

| was | now | file here |
|---|---|---|
| `https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/citrus_orchard_road_puresky_1k.hdr` | `/wadi/env/citrus_orchard_road_puresky_1k.hdr` | `env/` (Poly Haven, CC0) |
| `` f=`https://cdn.jsdelivr.net/gh/lojjic/unicode-font-resolver@v1.0.1/packages/data` `` | ``f=self.location.origin+`/wadi/fonts` `` (absolute: it runs in a blob worker) | `fonts/`: index, Latin metadata, sans-serif Latin weights 100–900. The resolver is MIT (`fonts/LICENSE`); the fonts are Google Noto subsets (SIL OFL 1.1). |
| `` z5=`/2d/roof/roof-cross-section.svg` `` | `` z5=`/wadi/2d/roof/roof-cross-section.svg` `` | `2d/roof/` |

Checked 2026-12-06: the 3D view loads with **zero requests outside our server** and a clean
console, under the `/wadi` content policy. Text outside Latin + general punctuation would
ask for another font block. That block isn't mirrored, so the label falls back and nothing
leaves the server.

## Updating

Rebuild or pull upstream, then copy `docs/app` over `vendor/wadi/app`. Run
`eval/wadi/README.md` against the new build before shipping it.
