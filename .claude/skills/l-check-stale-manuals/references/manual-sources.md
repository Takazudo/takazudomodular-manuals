# Manual source registry

Where each committed manual's currently-published revision lives, per brand — with access quirks and versioning schemes. Compiled from the issue #286 sweep (2026-07-30) and the RYK pass (#280–#283, 2026-07-29).

**This registry is maintenance data, not gospel.** Manufacturers move files, change CMSes, and rename products. Whenever a sweep finds a URL dead, moved, or superseded, UPDATE THIS FILE in the same session — the corrected URL is as much a deliverable of the sweep as the verdict table. Every URL below carries an implicit "last verified" date of the sweep date above unless noted. Re-verified 2026-10-29 (issue #330); rows changed that day say so.

## Table of contents

- [ADDAC System (78)](#addac-system-78)
- [Weston Precision Audio (10)](#weston-precision-audio-10)
- [OXI Instruments (7)](#oxi-instruments-7)
- [AI Synthesis (6)](#ai-synthesis-6)
- [RYK Modular (14)](#ryk-modular-14)
- [Recovery Effects And Devices (3)](#recovery-effects-and-devices-3)
- [Single-manual brands (4)](#single-manual-brands-4)

## ADDAC System (78)

- **Site**: www.addacsystem.com — custom site (NOT Wix). User manuals are static links under `https://www.addacsystem.com/contents/productdownload/<FILENAME>.pdf`; DIY/assembly guides under `https://media.addacsystem.com/diy_guides/<MODULE>_DIYkit.pdf`.
- **Versioning — two parallel schemes**: analogue modules print `Revision.NN` on the cover with a letter-generation filename suffix (`A_0`, `A_1`, `B_0`); microcontroller modules (ADDAC112, ADDAC207, ADDAC511) are **firmware-tied** — the product page lists one guide per firmware release (`FW1.6` … `FW2.0`) and keeps ALL older editions online. "Current" must be read from the newest product-page link text, never inferred from a filename.
- **Trap**: trailing numeric filename suffixes (`_1885`, `_3077`, `_8672`, `_4854`) are per-page upload aliases, not versions — the same bytes can live at several suffixed URLs.
- **Authoritative product-page map**: zzmod repo, `sub-packages/addac-order/src/data/addac-urls.json` (dealer catalog; keyed by model number).

| slug | product page | manual PDF (last known) |
| --- | --- | --- |
| addac005-cv2exp | https://www.addacsystem.com/en/products/standalone/cv-2-expression | contents/productdownload/ADDAC005_StandaloneCV2Expression.pdf — REV01, April 2026; 3 pages; fetched 2026-12-25 |
| addac-mixology-pedal | https://www.addacsystem.com/en/products/standalone/mixology | contents/productdownload/ADDAC_MixologyPedal.pdf — Revision.01, October 2025; 15 pages; fetched 2026-12-25. Standalone pedal, not the Eurorack ADDAC815 Mixology |
| addac-toe-twisters | https://www.addacsystem.com/en/products/standalone/addac-toe-twisters | contents/productdownload/ADDAC_ToeTwisters.pdf — Revision.01, November 2025; 5 pages; fetched 2026-12-25 |
| addac006-rotary-exciter | https://www.addacsystem.com/en/products/standalone/rotary-exciter | contents/productdownload/ADDAC006_RotaryClamp_A_0.pdf — REV01, October 2026; 4 pages; user-provided PDF verified 2026-11-19. Standalone ADDAC006, not Eurorack ADDAC126 |
| addac007-resonator | https://www.addacsystem.com/en/products/standalone/resonator | contents/productdownload/ADDAC007_ResonatorClamp.pdf — REV01, October 2026; 7 pages; user-provided PDF verified 2026-11-19. Covers ADDAC007 and ADDAC007W, not Eurorack ADDAC129 |
| addac104-tnetw | addacsystem.com/en/products/modules/addac100-series/addac104 | contents/productdownload/ADDAC104_VCTNet_A_1.pdf |
| addac104-diy | same product page (addac-urls.json key `ADDAC104`) | media.addacsystem.com/diy_guides/ADDAC104_DIYkit.pdf — DIY guide, not the user's guide |
| addac106-tnoise | .../addac100-series/addac106 | contents/productdownload/ADDAC106_TNoise_A_0.pdf |
| addac107-acids | .../addac100-series/addac107 | contents/productdownload/ADDAC107_AcidSource_B_0.pdf |
| addac112-looper | .../addac100-series/addac112 (siblings: addac112s, addac112sf share the guide) | contents/productdownload/ADDAC112_Granular_FW2.0.pdf — firmware-tied, newest link wins |
| addac120s-strings | .../addac120-series/addac120qs (120, 120F, 122, 124, and 125 each link this series user's guide) | contents/productdownload/ADDAC12X_Strings_REV02_8113_4253.pdf — REV02, August 2026 (was REV01 June 2026). `_4253` (120QS) and `_6311` (addac120) are the same bytes. The other pages use different trailing numbers on `REV02_8113`; those copies were not hashed |
| addac120s-strings-summer | no `ADDAC120` key in addac-urls.json (local copy read 2026-10-29; the map was available and simply has no 120 entry). 120QS and the sibling pages it links do not expose a Summer Updates PDF | none — do not guess `ADDAC12X_Strings_SummerUpdates.pdf` |
| addac200pi-pedal-diy | .../addac200-series/addac200pi | media.addacsystem.com/diy_guides/ADDAC200PI_DIYkit.pdf |
| addac207-quantizer | .../addac200-series/addac207 | contents/productdownload/ADDAC_207_Quantizer_REV05.pdf — the user's guide. Page also links superseded REV2/REV3 and a different file, media.addacsystem.com/firmwares/ADDAC207_Firmware_Rev5.pdf (firmware doc, not this manual) |
| addac210-open-heart | .../addac200-series/addac210 | contents/productdownload/ADDAC210_UsersGuide_web.pdf |
| addac215-sh | .../addac200-series/addac215 | contents/productdownload/ADDAC215_S&H_A_1.pdf |
| addac216-sumdiff | .../addac200-series/addac216 | contents/productdownload/ADDAC216_Sum&Dif_A_0.pdf (page also has a separate SignalFlow PDF — different doc, not ours) |
| addac217-gate2trig | .../addac200-series/addac217 | contents/productdownload/ADDAC217_Gate2Trig_A_0.pdf |
| addac218-atten | .../addac200-series/addac218 | contents/productdownload/ADDAC218_Attenuverters_A_0-compressed.pdf |
| addac219in-stereo-diy | .../addac200-series/addac219in | media.addacsystem.com/diy_guides/ADDAC219IN_DIYkit.pdf |
| addac219out-stereo-diy | .../addac200-series/addac219out | media.addacsystem.com/diy_guides/ADDAC219OUT_DIYkit.pdf |
| addac200ct-cable-tester | .../addac200-series/addac200ct | contents/productdownload/ADDAC200CT_CableTester_B_1.pdf — March 2024; downloaded 2026-12-24 |
| addac200rm-rails-monitor | .../addac200-series/addac200rm | contents/productdownload/ADDAC200RM_RailsMonitor_4862.pdf — downloaded 2026-12-24 |
| addac220-env-follower | .../addac200-series/addac220 | contents/productdownload/ADDAC220_StEnvFollow.pdf — downloaded 2026-12-24 |
| addac221-cv-to-cc | .../addac200-series/addac221 | media.addacsystem.com/apps/ADDAC221_Guide.pdf (http link on the product page) — configuration app guide; downloaded 2026-12-24 |
| addac222-cv-to-notes | .../addac200-series/addac222 | contents/productdownload/ADDAC222_UsersGuide_0.pdf — Revision.01, August 2019; 6 pages; verified as the product page's only User's Guide link 2026-12-05. Page also links ADDAC222_SignalFlow.pdf (a separate diagram, not ours) |
| addac223-cv-to-dmx | .../addac200-series/addac223 | contents/productdownload/ADDAC223_CV2DMX.pdf — Revision.01, May 2025; downloaded 2026-12-24 |
| addac304-manualgates-diy | .../addac300-series/addac304 | media.addacsystem.com/diy_guides/ADDAC304_DIYkit.pdf |
| addac305-latches-diy | .../addac300-series/addac305 | media.addacsystem.com/diy_guides/ADDAC305_DIYkit.pdf |
| addac300-starvation | .../addac300-series/addac300-rev02 | contents/productdownload/ADDAC300_PowerStarvation.pdf — REV.02 module, guide Revision.01 February 2025; 6 pages; fetched 2026-12-25 |
| addac308-light2cv | .../addac300-series/addac308 | contents/productdownload/ADDAC308_LightCV_A_0-compressed.pdf — Revision.01, December 2020; 5 pages; fetched 2026-12-25 |
| addac309-cv2exp | .../addac300-series/addac309 | contents/productdownload/ADDAC309_CV2Expression_A_1_.pdf — Revision.01, November 2023; 3 pages; fetched 2026-12-25 |
| addac310-pressure2cv | .../addac300-series/addac310 | contents/productdownload/ADDAC310_Pressure2cv_B_1.pdf — Revision.01, June 2024; 6 pages; fetched 2026-12-25 |
| addac311-ultrafloor | .../addac300-series/addac311 | contents/productdownload/ADDAC311_UltraFloor_A_1.pdf — Revision.01, April 2022; 7 pages; fetched 2026-12-25 |
| addac320-servo | .../addac300-series/addac320 | contents/productdownload/ADDAC320_ServoControl.pdf — Revision.01, April 2025; 8 pages; fetched 2026-12-25 |
| addac511-svgen | .../addac500-series/addac511 | contents/productdownload/ADDAC511_VCSVGenerator_FW20.pdf — firmware-tied, newest link wins |
| addac604-filter | .../addac600-series/addac604 | contents/productdownload/ADDAC604_DualFilter_A_0_3077.pdf |
| addac701-diy | .../addac700-series/addac701rev2 | media.addacsystem.com/diy_guides/ADDAC701_DIYkit.pdf |
| addac701-calibration | .../addac700-series/addac701rev2 | contents/productdownload/ADDAC701_Calibration.pdf |
| addac712-vintpre | .../addac700-series/addac712 | contents/productdownload/ADDAC712_VintagePre_A_1.pdf |
| addac713-stereomix | .../addac700-series/addac713 | contents/productdownload/ADDAC713_StereoDiscreteMixer_A_2.pdf |
| addac714-vintclip | .../addac700-series/addac714 | contents/productdownload/ADDAC714_VintageClipper_A_0.pdf |
| addac402-heuristic | .../addac400-series/addac402 | contents/productdownload/ADDAC402_UsersGuide_A_0_web_6500.pdf — Revision.01; 18 pages; fetched 2026-12-25 |
| addac402-midi | .../addac400-series/addac402 (402B page links an older `ADDAC402_MIDIguide_0.pdf`) | contents/productdownload/ADDAC402_MIDIguide_1.pdf — Revision.01, January 2017; 9 pages; the 402 page's link is the newer `_1` |
| addac403-clock | .../addac400-series/addac403 | contents/productdownload/ADDAC403_ClockSources_REV02.pdf — Revision.02, April 2021; 13 pages |
| addac405-relabi | .../addac400-series/addac405 | contents/productdownload/ADDAC405_RelabiGenerator_A_2.pdf — Revision.01, October 2020; 7 pages |
| addac406-bender | .../addac400-series/addac406 | contents/productdownload/ADDAC406_ClockBender_1507.pdf — Revision.01; 12 pages (`_1507` is an upload alias) |
| addac501-random | .../addac500-series/addac501 | contents/productdownload/ADDAC501_SignalFlow_A_0.pdf — 1-page signal flow; the module has no user's guide |
| addac501b-setup | .../addac500-series/addac501b (501 page links `ADDAC501B_SetupGuide_0[1].pdf`) | contents/productdownload/ADDAC501B_SetupGuide.pdf — 1 page, image only (no text layer) |
| addac506-stochastic | .../addac500-series/addac506 (506B shares it) | contents/productdownload/ADDAC506_SignalFlow.pdf — Revision.01, July 2018; 2 pages |
| addac507-bezier | .../addac500-series/addac507 | contents/productdownload/ADDAC507_BezierWaves_A_2.pdf — 9 pages |
| addac508-swell | .../addac500-series/addac508 | contents/productdownload/ADDAC508_SwellPhysics_A_1-compressed.pdf — 10 pages |
| addac800x-signalflow | .../addac800-series/addac800x | contents/productdownload/ADDAC800X_SignalFlow.pdf — 1-page signal flow diagram; downloaded 2026-12-25 |
| addac805-router | .../addac800-series/addac805vs2 | contents/productdownload/ADDAC805_VCSignalRouter_A_0.pdf — user's guide; downloaded 2026-12-25 (page also links the DIY kit guide, not ours) |
| addac805-signalflow | .../addac800-series/addac805vs2 | contents/productdownload/ADDAC805_SignalFlow_A_1.pdf — signal flow diagrams; downloaded 2026-12-25 |
| addac807-diagrams | .../addac800-series/addac807 | contents/productdownload/ADDAC807_StereoMixerDiagrams_A_1.pdf — signal flow diagrams; downloaded 2026-12-25 |
| addac807-connections | .../addac800-series/addac807 (807 A+, C, C+ link the same file) | contents/productdownload/ADDAC807_connections_A_2.pdf — connections sheet; downloaded 2026-12-25. Front panel drawing on the same page is not ours |
| addac809-chain-router | .../addac800-series/addac809 | contents/productdownload/ADDAC809_ChainRouter_A_0.pdf — Revision.01, June 2022; downloaded 2026-12-25 |
| addac809s-chain-router | .../addac800-series/addac809s | contents/productdownload/ADDAC809S_StereoChainRouter.pdf — downloaded 2026-12-25 |
| addac813-stereomix | .../addac800-series/addac813 | contents/productdownload/ADDAC813_StereoMixer_A_3.pdf — downloaded 2026-12-25 (DIY kit guide on the page is not ours) |
| addac814-matrix | .../addac800-series/addac814 | contents/productdownload/ADDAC814_MatrixMixer_REV02_3366.pdf — REV02; downloaded 2026-12-25 (DIY kit guide on the page is not ours) |
| addac815-mixology | .../addac800-series/addac815 | contents/productdownload/ADDAC816_Mixology.pdf — ADDAC's file name says 816 but it is the ADDAC815 Mixology guide (January 2026); downloaded 2026-12-25 |
| addac816-perc-vca | .../addac800-series/addac816 | contents/productdownload/ADDAC816_PercussionVCA.pdf — downloaded 2026-12-25 |
| addac102-fmradio | .../addac100-series/addac102 | contents/productdownload/ADDAC102_USERS_GUIDE_VS2_7182.pdf — product page read 2026-12-24 |
| addac103-tnet | .../addac100-series/addac103 | contents/productdownload/ADDAC103_SignalFlow_A_0.pdf — product page read 2026-12-24 |
| addac105-cluster | .../addac100-series/addac105 | contents/productdownload/ADDAC105_4VoiceCluster_A_0.pdf — product page read 2026-12-24 |
| addac120b-bass | .../addac120-series/addac120b | contents/productdownload/ADDAC120B_BassHeadstock&Bridge.pdf — product page read 2026-12-24 |
| addac120pr-palmrest | .../addac120-series/addac120pr | contents/productdownload/ADDAC120PR_PalmRest_REV02.pdf — product page read 2026-12-24 |
| addac128-frets | .../addac120-series/addac128 | contents/productdownload/ADDAC128_Frets.pdf — product page read 2026-12-24 |
| addac128m-mfrets | .../addac120-series/addac128m | contents/productdownload/ADDAC128M_MicrotonalFrets.pdf — product page read 2026-12-24 |
| addac601-filterbank | .../addac600-series/addac601 | contents/productdownload/ADDAC601_USERS_GUIDE.pdf — product page read 2026-12-24 |
| addac603-tribp | .../addac600-series/addac603 | contents/productdownload/ADDAC603_SignalFlow_A_0web_1268.pdf — product page read 2026-12-24 |
| addac605-tilt | .../addac600-series/addac605 | contents/productdownload/ADDAC605_VCTILT.pdf — product page read 2026-12-24 |
| addac607-xover | .../addac600-series/addac607 | contents/productdownload/ADDAC607_Xover_A_0_2176.pdf — product page read 2026-12-24 |
| addac611-tube | .../addac600-series/addac611 | contents/productdownload/ADDAC611_SignalFlow.pdf — product page read 2026-12-24 |
| addac710-balouts | .../addac700-series/addac710 | contents/productdownload/ADDAC710_BalancedOuts_A_0.pdf — product page read 2026-12-24 |
| addac711-balins | .../addac700-series/addac711 | contents/productdownload/ADDAC711_BalancedIns_A_0.pdf — product page read 2026-12-24 |
| addac911-patchbay | www.addacsystem.com/en/products/19-utility-racks/addac911 | contents/productdownload/ADDAC911_UtilityPatchBay_0.pdf (link text says ADDAC911_UtilityPatchBay.pdf) — product page read 2026-12-24 |

### Standalone clamp source notes (2026-11-19)

- **ADDAC006:** The supplied REV01 PDF's physical page 2 still says `from XX to YYmm thick`. Preserve that unresolved placeholder in EN/JA; do not silently substitute the product page's separate `up to 60mm` specification. The product page does not identify that dimension as width or thickness. Source SHA-256: `d2d83fad7209c9a252921059e30b9931ee6d2d704d16063e2aefc75fcabc321a`.
- **ADDAC007 / ADDAC007W:** The contact page is physical page 5; setup diagrams continue on physical pages 6 and 7. Both final pages incorrectly print `page 4` in their footers. Keep all seven pages in physical order; the two setup pages are different and must not be deduplicated. Preserve the original gain wording rather than replacing it with an interpretation from the ADDAC129 documentation. Source SHA-256: `1d0c6ce277a28d2f099a647e37b7371721159b6acc74ab62e1372ec766003068`.

## Weston Precision Audio (10)

- **Site**: www.westonaudio.com (the Shopify store `weston-precision-audio.myshopify.com` is only the shop front). Each module has a page `westonaudio.com/<slug>.html` linked from the homepage nav, carrying exactly one user-manual link under `westonaudio.com/assets/files/`.
- **Versioning**: document revision — cover prints `Revision NN - <date>`. Firmware (H1, HV1) ships separately as versioned zips and does not drive the manual revision.
- **Trap**: the `_rNN` filename suffix is applied inconsistently (half the manuals have none despite being at rev 3–4; some files mutate in place at a stable URL; Trivium was re-uploaded under the same suffixed name). Always re-scrape the product page AND re-hash — neither filename nor suffix proves currency.

| slug | product page | manual PDF (last known) |
| --- | --- | --- |
| weston-2v2 | westonaudio.com/2v2.html | assets/files/2v2manual_r02.pdf |
| weston-h1 | westonaudio.com/h1.html | assets/files/h1manual.pdf |
| weston-hv1 | westonaudio.com/hv1.html | assets/files/hv1manual_r03.pdf |
| weston-m3s | westonaudio.com/m3s.html | assets/files/m3smanual_r01.pdf |
| weston-pa0 | westonaudio.com/pa0.html | assets/files/pa0manual.pdf |
| weston-se1 | westonaudio.com/se1.html | assets/files/se1manual.pdf (DIY build doc `se1builddocs.pdf` on diy.html is a DIFFERENT document) |
| weston-sf1 | westonaudio.com/sf1.html | assets/files/sf1manual.pdf |
| weston-sv1 | westonaudio.com/sv1.html | assets/files/sv1manual_r01.pdf |
| weston-trivium | westonaudio.com/trivium.html | assets/files/triviummanual_r01.pdf |
| weston-tz0 | westonaudio.com/tz0.html | assets/files/tz0manual.pdf |

## OXI Instruments (7)

- **Site**: oxiinstruments.com — behind a **Cloudflare managed challenge**: plain curl and WebFetch get HTTP 403 ("Just a moment..."). Extract links by driving headless Chromium (Playwright) through the challenge. The PDFs themselves are ALL on **Google Drive** (not challenged) — download with curl via `https://drive.usercontent.google.com/download?id=<ID>&export=download&confirm=t`.
- **Hub**: `oxiinstruments.com/support` carries every manual link; per-product pages (e.g. `/oxi-one/manual/`) mirror the same Drive IDs (occasionally different IDs pointing at byte-identical files).
- **Versioning**: firmware/SW version + revision date printed on the title page, with an in-document changelog table. **Trap**: manuals are live Google Docs re-exported on demand — content can change with NO version bump (happened to oxi-one-mk1, 2026-05, and again to oxi-coral on 2026-10-29: cover still "USER GUIDE V 3.0", 31 pages of text differ). The printed version alone is not a staleness signal; Drive `Last-Modified` and the PDF `Producer` (Skia milestone) reveal re-export recency.
- **Trap (2026-10-29)**: each support tab's full manual is the "DOWNLOAD PDF" link. Separate quick-guide links are different documents and are not the committed full manuals: MKII quick guide Drive `1gHs4WMUMcjbNVtf-sOKLEqMRWFSNsgKT` (no committed slug), Coral quick guide `172x4xSrMcH_UCIiH_4G5wBdlzqiNmZc5` (no committed slug).

| slug | doc type | Drive file ID (last known) |
| --- | --- | --- |
| oxi-coral | user manual — cover still "USER GUIDE V 3.0", 42 pp. Drive id unchanged. As of 2026-10-29 the file sha256 is `955c4314eb8f…df15`; the 2026-10-03 file `9c57491040d1…72d3` is no longer what this id serves. Superseded v2.1 (20 Jan 2025, 46 pp) was `1Kokdq4KA3HYU9vBRl-gshFKkLov2fAR2` | 1c_xtj-bJgqSQy4lzuR_9yBNRW5MFefpo |
| oxi-e16-manual | full user manual — cover "Official User Manual 1.3.0a", 138 pp (committed copy was v 0.6.1c, 78 pp). Drive id moved 2026-10-29 | 1bgwWzm3tE2K5uFbUXNGZo0DHjOaIeDW8 |
| oxi-e16-quick-start | quick start — support-page label "OXI E16 QUICK GUIDE", 6 pp, body prints Version 1.3.0. Drive id moved 2026-10-29 | 1FP8lVvEXtWyX2H0Wseh2P4lcXTkKgi0l |
| oxi-meta | user manual (committed as `oxi-meta.pdf`, served as `OXI META User Manual.pdf`) | 1y4BZ7m-dTG28XkOYqOYU11DmiV9_A8jz |
| oxi-one-mk1-quick-guide | quick guide | 14zNjeBv3MyhB3nutKB2_0IouJcKF0Ing (product page uses a second, byte-identical ID) |
| oxi-one-mk1 | full user manual | 18S9YaR88RzGbJc3eaflH6dNYpyFURrpj |
| oxi-one-mk2 | full user manual (~10 MB) | 1LdJvG-GqzzKI2qw92CyZKklE7kSoZLFE |

Quick-start vs full manual are SEPARATE catalog entries here — match document type exactly.

## AI Synthesis (6)

- **Site**: aisynthesis.com (WooCommerce). Each product page links its manual as a **living Google Doc** ("The manual is here"); committed PDFs are `docs.google.com/document/d/<ID>/export?format=pdf` renders.
- **Versioning**: NONE — docs are edited in place, no revision/date anywhere. Content comparison is the only staleness signal.
- **Trap**: the exported PDF **never reproduces byte-wise** (Google's renderer version changes, e.g. `Skia/PDF m145` → `m152`), so sha256 ALWAYS mismatches. Verdict on identical text + page count is `content-equivalent`, not stale. Build guides are separate aisynthesis.com HTML pages, not PDFs — no doc-type collision risk.

| slug | product page | Google Doc ID |
| --- | --- | --- |
| ai008-matrix-mixer | aisynthesis.com/product/ai008-eurorack-matrix-mixer/ | 1gcn3qjk6PcV3AbY9X3s4xbZ4qw5JfA-nC9wfH-pdLLE |
| ai017-low-pass-gate | aisynthesis.com/product/ai017-low-pass-gate/ | 1APAjQ-LKs9sfU6A04OpP4D7E4XVvHTiLg2P4ZSPxd40 |
| ai018-stereo-matrix-mixer | aisynthesis.com/product/ai018-eurorack-stereo-matrix-mixer/ | 1wIH-RSRdjmuw3MbZT9oOvg7QPSo2nwYAKt3aOwPIx44 |
| ai022-harmonic-mixer | aisynthesis.com/product/harmonic-cp3-style-mixer/ | 1U6loljRtOCK3uVPeE4wZYzuXYsV2kjJyfLAg3eBuXDQ |
| ai026-line-io-interface | aisynthesis.com/product/ai026-eurorack-line-interface/ | 1ydOCgshRSeh-HtFA2spZkluCjQ15_cUX0PTbeMyIBRU |
| ai106-west-coast-mixer | aisynthesis.com/product/ai106-west-coast-eurorack-mixer/ | 1XL7TGYsmcuxbnMb3b3W4jrxtwcKvtg0TwDzakd4WYmM |

Known upstream quirk: the AI106 doc opens by calling itself the "AI022 Harmonic Mixer" — a manufacturer copy-paste error present in our committed copy too, NOT a staleness symptom.

## RYK Modular (14)

- **Site**: www.ryk-modular.com — product pages at `www.ryk-modular.com/product/<name>`. User-manual PDFs are not on those pages; they are Dropbox links on `/user-manuals`.
- **Versioning**: firmware-tied for some products (Time Slice manual is titled by firmware, e.g. `TIME-SLICE-MANUAL_Firmware_V1_2.pdf`), plain doc versions for others (`ALGO-Manual-V1.pdf`, `ENVY-MACHINE-MANUAL-V1_4.pdf`).
- **History**: verified 2026-07-29 in #280–#282; Time Slice was found a full revision stale (V1 20p → FW V1.2 24p) and refreshed in PR #283. On 2026-10-29 the hub had renamed several files (`ALGO-_Manual_V1_S.pdf`, `NIGHT_RIDER_MANUAL_V1.pdf`, `Vector_Wave_Manual_V1.24.pdf`, `M185_Euro_Manual_V414.pdf`) but each sha256 matched the committed PDF. An unlabeled extra link `m185_euro_manual_v414.pdf` is a different file; the labeled "M185 Eurorack User Manual" is the matching one. The System 100m manual is a different document.

| slug | product page | last known committed file |
| --- | --- | --- |
| ryk-algo | ryk-modular.com/product/algo | ALGO-Manual-V1.pdf (hub file is now `ALGO-_Manual_V1_S.pdf`; bytes matched 2026-10-29) |
| ryk-envy | ryk-modular.com/product/envy-machine | ENVY-MACHINE-MANUAL-V1_4.pdf |
| ryk-m185 | ryk-modular.com/product/m185-sequencer-eurorack-module | M185-Euro-Manual.pdf (hub file is `M185_Euro_Manual_V414.pdf`; bytes matched 2026-10-29) |
| ryk-night-rider | ryk-modular.com/product/night-rider-quad-sequential-resonator | Night-Rider-Manual.pdf (hub file is `NIGHT_RIDER_MANUAL_V1.pdf`; bytes matched 2026-10-29) |
| ryk-time-slice | ryk-modular.com/product/time-slice | TIME-SLICE-MANUAL_Firmware_V1_2.pdf |
| ryk-vector-wave | ryk-modular.com/product/vector-wave | Vector-Wave-Manual.pdf (hub file is `Vector_Wave_Manual_V1.24.pdf`; bytes matched 2026-10-29) |

### Kit construction documents (8)

- **Hub**: https://www.ryk-modular.com/kit-construction-documents — a third hub alongside `/user-manuals` (table above) and `/firmware-updates`.
- **Access quirks**:
  - Dropbox share links need `dl=1` appended to return the raw PDF; without it you get an HTML preview page that will pass a naive size check.
  - Two link forms coexist on the same page: the legacy `/s/<token>/<filename>` form and the newer `/scl/fi/<id>/<filename>?rlkey=<key>` form. The `rlkey` is required on the latter.
  - Versioning is embedded in the filename (`_V2`, `_V1S`, `_V3`, `_MKII_S2`, `V3775`) — there is no version printed in a predictable cover position, so filename comparison is the primary staleness signal for this subsection.
  - **M185 is keyed to PCB revision, not firmware.** The four M185 documents split main-PCB vs e-panel-PCB and build vs BOM, at revisions `V3.775` and `V3.773`–`V3.774`. A PCB respin means new documents, and the four filenames move independently — treat them as four separate staleness checks.
- **Firmware exclusion**: the hub page also lists `.uf2` firmware binaries (`Envy_Machine_V1_1.uf2`, `ALGO_RELEASE_V1_2.uf2`, `Night_Rider_V1.02_DIY_Kit.uf2`, `VWave_V1_25_KIT_PRESET_CAL_XRA.uf2`, `VWave_V1_25_PRESET_CAL_MCP.uf2`) — these are **deliberately excluded** from this repo and handled on the main website. A future sweep should not "helpfully" ingest them.

| slug | last known committed file | upstream URL |
| --- | --- | --- |
| ryk-algo-diy | ALGO-DIY-KIT-manual_V2.pdf | https://www.dropbox.com/scl/fi/bvnyzquhrq6h20pppgvcd/ALGO-DIY-KIT-manual_V2.pdf?rlkey=ha0mjemk06raa8qdro1ui943t |
| ryk-envy-diy | ENVY-DIY-KIT-manual_V1S.pdf | https://www.dropbox.com/scl/fi/kn5qzubpom695uib8wwtm/ENVY-DIY-KIT-manual_V1S.pdf?rlkey=kazt7y7ab2jrani4ihbofcubp |
| ryk-night-rider-diy | NIGHT-RIDER-DIY-KITT-manual_V3.pdf | https://www.dropbox.com/scl/fi/rx5j9b20mdont2rdzwdeb/NIGHT-RIDER-DIY-KITT-manual_V3.pdf?rlkey=00wlk8bbynuoycjj0v78slrl0 |
| ryk-vector-wave-diy | Vector_Wave_kit DIY manual_MKII_S2.pdf | https://www.dropbox.com/s/4qthr8aa7vzkei6/Vector_Wave_kit%20DIY%20manual_MKII_S2.pdf |
| ryk-m185-diy-build-main | M185_BUILD_MAIN_PCB_V3775.pdf | https://www.dropbox.com/s/hypghy7x3eornua/M185_BUILD_MAIN_PCB_V3775.pdf |
| ryk-m185-diy-bom-main | M185_BOM_MAIN_PCB_V3775_REV-1.pdf | https://www.dropbox.com/s/y77sd4vzts49v49/M185_BOM_MAIN_PCB_V3775_REV-1.pdf |
| ryk-m185-diy-build-panel | M185_BUILD_E-PANEL_PCB_V3773-V3774.pdf | https://www.dropbox.com/s/usra63x3qbfvd83/M185_BUILD_E-PANEL_PCB_V3773-V3774.pdf |
| ryk-m185-diy-bom-panel | M185_BOM_E-PANEL_PCB_V3774.pdf | https://www.dropbox.com/s/clqjkoldul8hfrk/M185_BOM_E-PANEL_PCB_V3774.pdf |

## Recovery Effects And Devices (3)

- **Site**: recoveryeffects.com (Shopify) — PDFs on `cdn.shopify.com/s/files/1/0018/1472/4726/files/`.
- **Best entry point**: `recoveryeffects.com/pages/manuals` — an index of ALL the brand's manual PDFs; cross-check it against the product page.
- **Versioning**: NONE printed in the PDFs. Cheapest staleness signal: the `?v=<unix-timestamp>` upload stamp on each CDN URL (a changed stamp = re-upload; hash still decides). CDN `Last-Modified` is useless (reflects cache fill, not document age). A Shopify UUID suffix appearing in a filename means re-upload under an existing name — hash-compare before concluding anything.
- **Trap**: several products exist as eurorack module AND pedal with separate manuals (Cutting Room Floor has three; Motion Pictures has a pedal sibling). Ours are the **eurorack module** manuals.

| slug | product page | manual PDF (last known) |
| --- | --- | --- |
| recovery-cutting-room-floor-v3 | recoveryeffects.com/products/cutting-room-floor-v3-eurorack-module-vintage-reel-to-reel-tape-echo-and-stutter | files/Cutting_Room_Floor_V3_manual_eurorack_module_Recovery_Effects.pdf?v=1632537196 |
| recovery-motion-pictures | recoveryeffects.com/products/motion-pictures-delay-and-reverb | files/Motion_Pictures_Eurorack_module_manual_Recovery_Effects.pdf?v=1735954165 |
| recovery-mystic | recoveryeffects.com/products/the-mystic-pre-order-semi-modular-desktop-synth | files/THE_MYSTIC_Manual_Recovery_Effects_4441da43-1e2a-4dc7-82dd-b338abda48a9.pdf?v=1668806302 |

## Single-manual brands (4)

| slug | brand | source | versioning / notes |
| --- | --- | --- | --- |
| 4ms-leqa | 4ms | 4mscompany.com/leqa → 4mscompany.com/media/LEQA/Leveling-EQ-Amplifier-Manual-v1.0.pdf | Doc revision in filename + cover date. Large file (8.3 MB) — the server is slow; use `--max-time 500` and verify `size_download` against `Content-Length` (a 120 s timeout produced a silently truncated file once) |
| wingie2 | Meng Qi | mengqimusic.com/wingie2-manual now redirects to wingpinger.com/unlock (password gate). meng-qi-music.squarespace.com is expired. The old static1 v3.1 EN asset 404s (2026-10-29) | No current PDF could be downloaded. GitHub mengqimusic/Wingie2 publishes firmware v4.30 (2026-10-03) plus `MANUAL.en.md` / `MANUAL.zh.md`, not a PDF. Image-based committed PDF: do not treat empty text as content-equivalent. Ours is the EN edition |
| mordax-data | Mordax | **mordax.net** (mordax.com is dead) — www.mordax.net/products/data → short link mordax.link/DATA_User_Guide → Google Drive ID 1DSUlA0fNyNqyg5bpD2xeuHEKmYQqyJry | Firmware-tied + date-stamped: cover prints `SYS V. / BOOT V. / Updated: YYMMDD`; product page names the current guide version ("Version 230310") next to the firmware version |
| shik-n32b-slim | SHIK | shik.tech/n32b-resources/ is 404 (2026-10-29). The homepage "Manuals & Firmware Updates" link `/?page_id=7234` is also 404. GitHub raw still serves the file: `https://raw.githubusercontent.com/Shik-Tech/public-resources/main/N32B%20Slim%20MIDI%20Controller%20User%20Manual.pdf` (HEAD of main; repo listing confirms this filename, not the non-Slim manual beside it) | Unversioned document; freshness = whatever is at GitHub HEAD. Byte-identical to the committed PDF on 2026-10-29 |
