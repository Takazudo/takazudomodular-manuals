/**
 * GENERATED FILE — DO NOT EDIT BY HAND.
 *
 * Regenerate with: node scripts/gen-registry.js
 *
 * Scans public/<slug>/data for manifest.json + pages-ja.json and emits the
 * static import list + REGISTRY map consumed by lib/zfb-registry.ts.
 *
 * pages-en.json is intentionally NOT imported here (bundle-size constraint;
 * see lib/zfb-registry.ts). Do not add EN page imports to this file.
 */

import type { ManualManifest, ManualPagesData } from './types/manual';

export interface RegistryEntry {
  manifest: ManualManifest;
  pagesJa: ManualPagesData;
}

// ── Manifests (~26KB total) ────────────────────────────────────────────────
import m0 from '@/public/4ms-leqa/data/manifest.json';
import m1 from '@/public/addac-mixology-pedal/data/manifest.json';
import m2 from '@/public/addac-toe-twisters/data/manifest.json';
import m3 from '@/public/addac005-cv2exp/data/manifest.json';
import m4 from '@/public/addac006-rotary-exciter/data/manifest.json';
import m5 from '@/public/addac007-resonator/data/manifest.json';
import m6 from '@/public/addac102-fmradio/data/manifest.json';
import m7 from '@/public/addac103-tnet/data/manifest.json';
import m8 from '@/public/addac104-diy/data/manifest.json';
import m9 from '@/public/addac104-tnetw/data/manifest.json';
import m10 from '@/public/addac105-cluster/data/manifest.json';
import m11 from '@/public/addac106-tnoise/data/manifest.json';
import m12 from '@/public/addac107-acids/data/manifest.json';
import m13 from '@/public/addac112-looper/data/manifest.json';
import m14 from '@/public/addac120b-bass/data/manifest.json';
import m15 from '@/public/addac120pr-palmrest/data/manifest.json';
import m16 from '@/public/addac120s-strings/data/manifest.json';
import m17 from '@/public/addac120s-strings-summer/data/manifest.json';
import m18 from '@/public/addac128-frets/data/manifest.json';
import m19 from '@/public/addac128m-mfrets/data/manifest.json';
import m20 from '@/public/addac200ct-cable-tester/data/manifest.json';
import m21 from '@/public/addac200pi-pedal-diy/data/manifest.json';
import m22 from '@/public/addac200rm-rails-monitor/data/manifest.json';
import m23 from '@/public/addac207-quantizer/data/manifest.json';
import m24 from '@/public/addac210-open-heart/data/manifest.json';
import m25 from '@/public/addac215-sh/data/manifest.json';
import m26 from '@/public/addac216-sumdiff/data/manifest.json';
import m27 from '@/public/addac217-gate2trig/data/manifest.json';
import m28 from '@/public/addac218-atten/data/manifest.json';
import m29 from '@/public/addac219in-stereo-diy/data/manifest.json';
import m30 from '@/public/addac219out-stereo-diy/data/manifest.json';
import m31 from '@/public/addac220-env-follower/data/manifest.json';
import m32 from '@/public/addac221-cv-to-cc/data/manifest.json';
import m33 from '@/public/addac222-cv-to-notes/data/manifest.json';
import m34 from '@/public/addac223-cv-to-dmx/data/manifest.json';
import m35 from '@/public/addac300-starvation/data/manifest.json';
import m36 from '@/public/addac304-manualgates-diy/data/manifest.json';
import m37 from '@/public/addac305-latches-diy/data/manifest.json';
import m38 from '@/public/addac308-light2cv/data/manifest.json';
import m39 from '@/public/addac309-cv2exp/data/manifest.json';
import m40 from '@/public/addac310-pressure2cv/data/manifest.json';
import m41 from '@/public/addac311-ultrafloor/data/manifest.json';
import m42 from '@/public/addac320-servo/data/manifest.json';
import m43 from '@/public/addac402-heuristic/data/manifest.json';
import m44 from '@/public/addac402-midi/data/manifest.json';
import m45 from '@/public/addac403-clock/data/manifest.json';
import m46 from '@/public/addac405-relabi/data/manifest.json';
import m47 from '@/public/addac406-bender/data/manifest.json';
import m48 from '@/public/addac501-random/data/manifest.json';
import m49 from '@/public/addac501b-setup/data/manifest.json';
import m50 from '@/public/addac506-stochastic/data/manifest.json';
import m51 from '@/public/addac507-bezier/data/manifest.json';
import m52 from '@/public/addac508-swell/data/manifest.json';
import m53 from '@/public/addac511-svgen/data/manifest.json';
import m54 from '@/public/addac601-filterbank/data/manifest.json';
import m55 from '@/public/addac603-tribp/data/manifest.json';
import m56 from '@/public/addac604-filter/data/manifest.json';
import m57 from '@/public/addac605-tilt/data/manifest.json';
import m58 from '@/public/addac607-xover/data/manifest.json';
import m59 from '@/public/addac611-tube/data/manifest.json';
import m60 from '@/public/addac701-calibration/data/manifest.json';
import m61 from '@/public/addac701-diy/data/manifest.json';
import m62 from '@/public/addac710-balouts/data/manifest.json';
import m63 from '@/public/addac711-balins/data/manifest.json';
import m64 from '@/public/addac712-vintpre/data/manifest.json';
import m65 from '@/public/addac713-stereomix/data/manifest.json';
import m66 from '@/public/addac714-vintclip/data/manifest.json';
import m67 from '@/public/addac800x-signalflow/data/manifest.json';
import m68 from '@/public/addac805-router/data/manifest.json';
import m69 from '@/public/addac805-signalflow/data/manifest.json';
import m70 from '@/public/addac807-connections/data/manifest.json';
import m71 from '@/public/addac807-diagrams/data/manifest.json';
import m72 from '@/public/addac809-chain-router/data/manifest.json';
import m73 from '@/public/addac809s-chain-router/data/manifest.json';
import m74 from '@/public/addac813-stereomix/data/manifest.json';
import m75 from '@/public/addac814-matrix/data/manifest.json';
import m76 from '@/public/addac815-mixology/data/manifest.json';
import m77 from '@/public/addac816-perc-vca/data/manifest.json';
import m78 from '@/public/addac911-patchbay/data/manifest.json';
import m79 from '@/public/ai008-matrix-mixer/data/manifest.json';
import m80 from '@/public/ai017-low-pass-gate/data/manifest.json';
import m81 from '@/public/ai018-stereo-matrix-mixer/data/manifest.json';
import m82 from '@/public/ai022-harmonic-mixer/data/manifest.json';
import m83 from '@/public/ai026-line-io-interface/data/manifest.json';
import m84 from '@/public/ai106-west-coast-mixer/data/manifest.json';
import m85 from '@/public/mordax-data/data/manifest.json';
import m86 from '@/public/oxi-coral/data/manifest.json';
import m87 from '@/public/oxi-e16-manual/data/manifest.json';
import m88 from '@/public/oxi-e16-quick-start/data/manifest.json';
import m89 from '@/public/oxi-meta/data/manifest.json';
import m90 from '@/public/oxi-one-mk1/data/manifest.json';
import m91 from '@/public/oxi-one-mk1-quick-guide/data/manifest.json';
import m92 from '@/public/oxi-one-mk2/data/manifest.json';
import m93 from '@/public/recovery-cutting-room-floor-v3/data/manifest.json';
import m94 from '@/public/recovery-motion-pictures/data/manifest.json';
import m95 from '@/public/recovery-mystic/data/manifest.json';
import m96 from '@/public/ryk-algo/data/manifest.json';
import m97 from '@/public/ryk-algo-diy/data/manifest.json';
import m98 from '@/public/ryk-envy/data/manifest.json';
import m99 from '@/public/ryk-envy-diy/data/manifest.json';
import m100 from '@/public/ryk-m185/data/manifest.json';
import m101 from '@/public/ryk-m185-diy-bom-main/data/manifest.json';
import m102 from '@/public/ryk-m185-diy-bom-panel/data/manifest.json';
import m103 from '@/public/ryk-m185-diy-build-main/data/manifest.json';
import m104 from '@/public/ryk-m185-diy-build-panel/data/manifest.json';
import m105 from '@/public/ryk-night-rider/data/manifest.json';
import m106 from '@/public/ryk-night-rider-diy/data/manifest.json';
import m107 from '@/public/ryk-time-slice/data/manifest.json';
import m108 from '@/public/ryk-vector-wave/data/manifest.json';
import m109 from '@/public/ryk-vector-wave-diy/data/manifest.json';
import m110 from '@/public/shik-n32b-slim/data/manifest.json';
import m111 from '@/public/weston-2v2/data/manifest.json';
import m112 from '@/public/weston-h1/data/manifest.json';
import m113 from '@/public/weston-hv1/data/manifest.json';
import m114 from '@/public/weston-m3s/data/manifest.json';
import m115 from '@/public/weston-pa0/data/manifest.json';
import m116 from '@/public/weston-se1/data/manifest.json';
import m117 from '@/public/weston-sf1/data/manifest.json';
import m118 from '@/public/weston-sv1/data/manifest.json';
import m119 from '@/public/weston-trivium/data/manifest.json';
import m120 from '@/public/weston-tz0/data/manifest.json';
import m121 from '@/public/wingie2/data/manifest.json';

// ── pages-ja.json (~4MB total) ─────────────────────────────────────────────
import p0 from '@/public/4ms-leqa/data/pages-ja.json';
import p1 from '@/public/addac-mixology-pedal/data/pages-ja.json';
import p2 from '@/public/addac-toe-twisters/data/pages-ja.json';
import p3 from '@/public/addac005-cv2exp/data/pages-ja.json';
import p4 from '@/public/addac006-rotary-exciter/data/pages-ja.json';
import p5 from '@/public/addac007-resonator/data/pages-ja.json';
import p6 from '@/public/addac102-fmradio/data/pages-ja.json';
import p7 from '@/public/addac103-tnet/data/pages-ja.json';
import p8 from '@/public/addac104-diy/data/pages-ja.json';
import p9 from '@/public/addac104-tnetw/data/pages-ja.json';
import p10 from '@/public/addac105-cluster/data/pages-ja.json';
import p11 from '@/public/addac106-tnoise/data/pages-ja.json';
import p12 from '@/public/addac107-acids/data/pages-ja.json';
import p13 from '@/public/addac112-looper/data/pages-ja.json';
import p14 from '@/public/addac120b-bass/data/pages-ja.json';
import p15 from '@/public/addac120pr-palmrest/data/pages-ja.json';
import p16 from '@/public/addac120s-strings/data/pages-ja.json';
import p17 from '@/public/addac120s-strings-summer/data/pages-ja.json';
import p18 from '@/public/addac128-frets/data/pages-ja.json';
import p19 from '@/public/addac128m-mfrets/data/pages-ja.json';
import p20 from '@/public/addac200ct-cable-tester/data/pages-ja.json';
import p21 from '@/public/addac200pi-pedal-diy/data/pages-ja.json';
import p22 from '@/public/addac200rm-rails-monitor/data/pages-ja.json';
import p23 from '@/public/addac207-quantizer/data/pages-ja.json';
import p24 from '@/public/addac210-open-heart/data/pages-ja.json';
import p25 from '@/public/addac215-sh/data/pages-ja.json';
import p26 from '@/public/addac216-sumdiff/data/pages-ja.json';
import p27 from '@/public/addac217-gate2trig/data/pages-ja.json';
import p28 from '@/public/addac218-atten/data/pages-ja.json';
import p29 from '@/public/addac219in-stereo-diy/data/pages-ja.json';
import p30 from '@/public/addac219out-stereo-diy/data/pages-ja.json';
import p31 from '@/public/addac220-env-follower/data/pages-ja.json';
import p32 from '@/public/addac221-cv-to-cc/data/pages-ja.json';
import p33 from '@/public/addac222-cv-to-notes/data/pages-ja.json';
import p34 from '@/public/addac223-cv-to-dmx/data/pages-ja.json';
import p35 from '@/public/addac300-starvation/data/pages-ja.json';
import p36 from '@/public/addac304-manualgates-diy/data/pages-ja.json';
import p37 from '@/public/addac305-latches-diy/data/pages-ja.json';
import p38 from '@/public/addac308-light2cv/data/pages-ja.json';
import p39 from '@/public/addac309-cv2exp/data/pages-ja.json';
import p40 from '@/public/addac310-pressure2cv/data/pages-ja.json';
import p41 from '@/public/addac311-ultrafloor/data/pages-ja.json';
import p42 from '@/public/addac320-servo/data/pages-ja.json';
import p43 from '@/public/addac402-heuristic/data/pages-ja.json';
import p44 from '@/public/addac402-midi/data/pages-ja.json';
import p45 from '@/public/addac403-clock/data/pages-ja.json';
import p46 from '@/public/addac405-relabi/data/pages-ja.json';
import p47 from '@/public/addac406-bender/data/pages-ja.json';
import p48 from '@/public/addac501-random/data/pages-ja.json';
import p49 from '@/public/addac501b-setup/data/pages-ja.json';
import p50 from '@/public/addac506-stochastic/data/pages-ja.json';
import p51 from '@/public/addac507-bezier/data/pages-ja.json';
import p52 from '@/public/addac508-swell/data/pages-ja.json';
import p53 from '@/public/addac511-svgen/data/pages-ja.json';
import p54 from '@/public/addac601-filterbank/data/pages-ja.json';
import p55 from '@/public/addac603-tribp/data/pages-ja.json';
import p56 from '@/public/addac604-filter/data/pages-ja.json';
import p57 from '@/public/addac605-tilt/data/pages-ja.json';
import p58 from '@/public/addac607-xover/data/pages-ja.json';
import p59 from '@/public/addac611-tube/data/pages-ja.json';
import p60 from '@/public/addac701-calibration/data/pages-ja.json';
import p61 from '@/public/addac701-diy/data/pages-ja.json';
import p62 from '@/public/addac710-balouts/data/pages-ja.json';
import p63 from '@/public/addac711-balins/data/pages-ja.json';
import p64 from '@/public/addac712-vintpre/data/pages-ja.json';
import p65 from '@/public/addac713-stereomix/data/pages-ja.json';
import p66 from '@/public/addac714-vintclip/data/pages-ja.json';
import p67 from '@/public/addac800x-signalflow/data/pages-ja.json';
import p68 from '@/public/addac805-router/data/pages-ja.json';
import p69 from '@/public/addac805-signalflow/data/pages-ja.json';
import p70 from '@/public/addac807-connections/data/pages-ja.json';
import p71 from '@/public/addac807-diagrams/data/pages-ja.json';
import p72 from '@/public/addac809-chain-router/data/pages-ja.json';
import p73 from '@/public/addac809s-chain-router/data/pages-ja.json';
import p74 from '@/public/addac813-stereomix/data/pages-ja.json';
import p75 from '@/public/addac814-matrix/data/pages-ja.json';
import p76 from '@/public/addac815-mixology/data/pages-ja.json';
import p77 from '@/public/addac816-perc-vca/data/pages-ja.json';
import p78 from '@/public/addac911-patchbay/data/pages-ja.json';
import p79 from '@/public/ai008-matrix-mixer/data/pages-ja.json';
import p80 from '@/public/ai017-low-pass-gate/data/pages-ja.json';
import p81 from '@/public/ai018-stereo-matrix-mixer/data/pages-ja.json';
import p82 from '@/public/ai022-harmonic-mixer/data/pages-ja.json';
import p83 from '@/public/ai026-line-io-interface/data/pages-ja.json';
import p84 from '@/public/ai106-west-coast-mixer/data/pages-ja.json';
import p85 from '@/public/mordax-data/data/pages-ja.json';
import p86 from '@/public/oxi-coral/data/pages-ja.json';
import p87 from '@/public/oxi-e16-manual/data/pages-ja.json';
import p88 from '@/public/oxi-e16-quick-start/data/pages-ja.json';
import p89 from '@/public/oxi-meta/data/pages-ja.json';
import p90 from '@/public/oxi-one-mk1/data/pages-ja.json';
import p91 from '@/public/oxi-one-mk1-quick-guide/data/pages-ja.json';
import p92 from '@/public/oxi-one-mk2/data/pages-ja.json';
import p93 from '@/public/recovery-cutting-room-floor-v3/data/pages-ja.json';
import p94 from '@/public/recovery-motion-pictures/data/pages-ja.json';
import p95 from '@/public/recovery-mystic/data/pages-ja.json';
import p96 from '@/public/ryk-algo/data/pages-ja.json';
import p97 from '@/public/ryk-algo-diy/data/pages-ja.json';
import p98 from '@/public/ryk-envy/data/pages-ja.json';
import p99 from '@/public/ryk-envy-diy/data/pages-ja.json';
import p100 from '@/public/ryk-m185/data/pages-ja.json';
import p101 from '@/public/ryk-m185-diy-bom-main/data/pages-ja.json';
import p102 from '@/public/ryk-m185-diy-bom-panel/data/pages-ja.json';
import p103 from '@/public/ryk-m185-diy-build-main/data/pages-ja.json';
import p104 from '@/public/ryk-m185-diy-build-panel/data/pages-ja.json';
import p105 from '@/public/ryk-night-rider/data/pages-ja.json';
import p106 from '@/public/ryk-night-rider-diy/data/pages-ja.json';
import p107 from '@/public/ryk-time-slice/data/pages-ja.json';
import p108 from '@/public/ryk-vector-wave/data/pages-ja.json';
import p109 from '@/public/ryk-vector-wave-diy/data/pages-ja.json';
import p110 from '@/public/shik-n32b-slim/data/pages-ja.json';
import p111 from '@/public/weston-2v2/data/pages-ja.json';
import p112 from '@/public/weston-h1/data/pages-ja.json';
import p113 from '@/public/weston-hv1/data/pages-ja.json';
import p114 from '@/public/weston-m3s/data/pages-ja.json';
import p115 from '@/public/weston-pa0/data/pages-ja.json';
import p116 from '@/public/weston-se1/data/pages-ja.json';
import p117 from '@/public/weston-sf1/data/pages-ja.json';
import p118 from '@/public/weston-sv1/data/pages-ja.json';
import p119 from '@/public/weston-trivium/data/pages-ja.json';
import p120 from '@/public/weston-tz0/data/pages-ja.json';
import p121 from '@/public/wingie2/data/pages-ja.json';

export const REGISTRY: Record<string, RegistryEntry> = {
  '4ms-leqa': {
    manifest: m0 as unknown as ManualManifest,
    pagesJa: p0 as unknown as ManualPagesData,
  },
  'addac-mixology-pedal': {
    manifest: m1 as unknown as ManualManifest,
    pagesJa: p1 as unknown as ManualPagesData,
  },
  'addac-toe-twisters': {
    manifest: m2 as unknown as ManualManifest,
    pagesJa: p2 as unknown as ManualPagesData,
  },
  'addac005-cv2exp': {
    manifest: m3 as unknown as ManualManifest,
    pagesJa: p3 as unknown as ManualPagesData,
  },
  'addac006-rotary-exciter': {
    manifest: m4 as unknown as ManualManifest,
    pagesJa: p4 as unknown as ManualPagesData,
  },
  'addac007-resonator': {
    manifest: m5 as unknown as ManualManifest,
    pagesJa: p5 as unknown as ManualPagesData,
  },
  'addac102-fmradio': {
    manifest: m6 as unknown as ManualManifest,
    pagesJa: p6 as unknown as ManualPagesData,
  },
  'addac103-tnet': {
    manifest: m7 as unknown as ManualManifest,
    pagesJa: p7 as unknown as ManualPagesData,
  },
  'addac104-diy': {
    manifest: m8 as unknown as ManualManifest,
    pagesJa: p8 as unknown as ManualPagesData,
  },
  'addac104-tnetw': {
    manifest: m9 as unknown as ManualManifest,
    pagesJa: p9 as unknown as ManualPagesData,
  },
  'addac105-cluster': {
    manifest: m10 as unknown as ManualManifest,
    pagesJa: p10 as unknown as ManualPagesData,
  },
  'addac106-tnoise': {
    manifest: m11 as unknown as ManualManifest,
    pagesJa: p11 as unknown as ManualPagesData,
  },
  'addac107-acids': {
    manifest: m12 as unknown as ManualManifest,
    pagesJa: p12 as unknown as ManualPagesData,
  },
  'addac112-looper': {
    manifest: m13 as unknown as ManualManifest,
    pagesJa: p13 as unknown as ManualPagesData,
  },
  'addac120b-bass': {
    manifest: m14 as unknown as ManualManifest,
    pagesJa: p14 as unknown as ManualPagesData,
  },
  'addac120pr-palmrest': {
    manifest: m15 as unknown as ManualManifest,
    pagesJa: p15 as unknown as ManualPagesData,
  },
  'addac120s-strings': {
    manifest: m16 as unknown as ManualManifest,
    pagesJa: p16 as unknown as ManualPagesData,
  },
  'addac120s-strings-summer': {
    manifest: m17 as unknown as ManualManifest,
    pagesJa: p17 as unknown as ManualPagesData,
  },
  'addac128-frets': {
    manifest: m18 as unknown as ManualManifest,
    pagesJa: p18 as unknown as ManualPagesData,
  },
  'addac128m-mfrets': {
    manifest: m19 as unknown as ManualManifest,
    pagesJa: p19 as unknown as ManualPagesData,
  },
  'addac200ct-cable-tester': {
    manifest: m20 as unknown as ManualManifest,
    pagesJa: p20 as unknown as ManualPagesData,
  },
  'addac200pi-pedal-diy': {
    manifest: m21 as unknown as ManualManifest,
    pagesJa: p21 as unknown as ManualPagesData,
  },
  'addac200rm-rails-monitor': {
    manifest: m22 as unknown as ManualManifest,
    pagesJa: p22 as unknown as ManualPagesData,
  },
  'addac207-quantizer': {
    manifest: m23 as unknown as ManualManifest,
    pagesJa: p23 as unknown as ManualPagesData,
  },
  'addac210-open-heart': {
    manifest: m24 as unknown as ManualManifest,
    pagesJa: p24 as unknown as ManualPagesData,
  },
  'addac215-sh': {
    manifest: m25 as unknown as ManualManifest,
    pagesJa: p25 as unknown as ManualPagesData,
  },
  'addac216-sumdiff': {
    manifest: m26 as unknown as ManualManifest,
    pagesJa: p26 as unknown as ManualPagesData,
  },
  'addac217-gate2trig': {
    manifest: m27 as unknown as ManualManifest,
    pagesJa: p27 as unknown as ManualPagesData,
  },
  'addac218-atten': {
    manifest: m28 as unknown as ManualManifest,
    pagesJa: p28 as unknown as ManualPagesData,
  },
  'addac219in-stereo-diy': {
    manifest: m29 as unknown as ManualManifest,
    pagesJa: p29 as unknown as ManualPagesData,
  },
  'addac219out-stereo-diy': {
    manifest: m30 as unknown as ManualManifest,
    pagesJa: p30 as unknown as ManualPagesData,
  },
  'addac220-env-follower': {
    manifest: m31 as unknown as ManualManifest,
    pagesJa: p31 as unknown as ManualPagesData,
  },
  'addac221-cv-to-cc': {
    manifest: m32 as unknown as ManualManifest,
    pagesJa: p32 as unknown as ManualPagesData,
  },
  'addac222-cv-to-notes': {
    manifest: m33 as unknown as ManualManifest,
    pagesJa: p33 as unknown as ManualPagesData,
  },
  'addac223-cv-to-dmx': {
    manifest: m34 as unknown as ManualManifest,
    pagesJa: p34 as unknown as ManualPagesData,
  },
  'addac300-starvation': {
    manifest: m35 as unknown as ManualManifest,
    pagesJa: p35 as unknown as ManualPagesData,
  },
  'addac304-manualgates-diy': {
    manifest: m36 as unknown as ManualManifest,
    pagesJa: p36 as unknown as ManualPagesData,
  },
  'addac305-latches-diy': {
    manifest: m37 as unknown as ManualManifest,
    pagesJa: p37 as unknown as ManualPagesData,
  },
  'addac308-light2cv': {
    manifest: m38 as unknown as ManualManifest,
    pagesJa: p38 as unknown as ManualPagesData,
  },
  'addac309-cv2exp': {
    manifest: m39 as unknown as ManualManifest,
    pagesJa: p39 as unknown as ManualPagesData,
  },
  'addac310-pressure2cv': {
    manifest: m40 as unknown as ManualManifest,
    pagesJa: p40 as unknown as ManualPagesData,
  },
  'addac311-ultrafloor': {
    manifest: m41 as unknown as ManualManifest,
    pagesJa: p41 as unknown as ManualPagesData,
  },
  'addac320-servo': {
    manifest: m42 as unknown as ManualManifest,
    pagesJa: p42 as unknown as ManualPagesData,
  },
  'addac402-heuristic': {
    manifest: m43 as unknown as ManualManifest,
    pagesJa: p43 as unknown as ManualPagesData,
  },
  'addac402-midi': {
    manifest: m44 as unknown as ManualManifest,
    pagesJa: p44 as unknown as ManualPagesData,
  },
  'addac403-clock': {
    manifest: m45 as unknown as ManualManifest,
    pagesJa: p45 as unknown as ManualPagesData,
  },
  'addac405-relabi': {
    manifest: m46 as unknown as ManualManifest,
    pagesJa: p46 as unknown as ManualPagesData,
  },
  'addac406-bender': {
    manifest: m47 as unknown as ManualManifest,
    pagesJa: p47 as unknown as ManualPagesData,
  },
  'addac501-random': {
    manifest: m48 as unknown as ManualManifest,
    pagesJa: p48 as unknown as ManualPagesData,
  },
  'addac501b-setup': {
    manifest: m49 as unknown as ManualManifest,
    pagesJa: p49 as unknown as ManualPagesData,
  },
  'addac506-stochastic': {
    manifest: m50 as unknown as ManualManifest,
    pagesJa: p50 as unknown as ManualPagesData,
  },
  'addac507-bezier': {
    manifest: m51 as unknown as ManualManifest,
    pagesJa: p51 as unknown as ManualPagesData,
  },
  'addac508-swell': {
    manifest: m52 as unknown as ManualManifest,
    pagesJa: p52 as unknown as ManualPagesData,
  },
  'addac511-svgen': {
    manifest: m53 as unknown as ManualManifest,
    pagesJa: p53 as unknown as ManualPagesData,
  },
  'addac601-filterbank': {
    manifest: m54 as unknown as ManualManifest,
    pagesJa: p54 as unknown as ManualPagesData,
  },
  'addac603-tribp': {
    manifest: m55 as unknown as ManualManifest,
    pagesJa: p55 as unknown as ManualPagesData,
  },
  'addac604-filter': {
    manifest: m56 as unknown as ManualManifest,
    pagesJa: p56 as unknown as ManualPagesData,
  },
  'addac605-tilt': {
    manifest: m57 as unknown as ManualManifest,
    pagesJa: p57 as unknown as ManualPagesData,
  },
  'addac607-xover': {
    manifest: m58 as unknown as ManualManifest,
    pagesJa: p58 as unknown as ManualPagesData,
  },
  'addac611-tube': {
    manifest: m59 as unknown as ManualManifest,
    pagesJa: p59 as unknown as ManualPagesData,
  },
  'addac701-calibration': {
    manifest: m60 as unknown as ManualManifest,
    pagesJa: p60 as unknown as ManualPagesData,
  },
  'addac701-diy': {
    manifest: m61 as unknown as ManualManifest,
    pagesJa: p61 as unknown as ManualPagesData,
  },
  'addac710-balouts': {
    manifest: m62 as unknown as ManualManifest,
    pagesJa: p62 as unknown as ManualPagesData,
  },
  'addac711-balins': {
    manifest: m63 as unknown as ManualManifest,
    pagesJa: p63 as unknown as ManualPagesData,
  },
  'addac712-vintpre': {
    manifest: m64 as unknown as ManualManifest,
    pagesJa: p64 as unknown as ManualPagesData,
  },
  'addac713-stereomix': {
    manifest: m65 as unknown as ManualManifest,
    pagesJa: p65 as unknown as ManualPagesData,
  },
  'addac714-vintclip': {
    manifest: m66 as unknown as ManualManifest,
    pagesJa: p66 as unknown as ManualPagesData,
  },
  'addac800x-signalflow': {
    manifest: m67 as unknown as ManualManifest,
    pagesJa: p67 as unknown as ManualPagesData,
  },
  'addac805-router': {
    manifest: m68 as unknown as ManualManifest,
    pagesJa: p68 as unknown as ManualPagesData,
  },
  'addac805-signalflow': {
    manifest: m69 as unknown as ManualManifest,
    pagesJa: p69 as unknown as ManualPagesData,
  },
  'addac807-connections': {
    manifest: m70 as unknown as ManualManifest,
    pagesJa: p70 as unknown as ManualPagesData,
  },
  'addac807-diagrams': {
    manifest: m71 as unknown as ManualManifest,
    pagesJa: p71 as unknown as ManualPagesData,
  },
  'addac809-chain-router': {
    manifest: m72 as unknown as ManualManifest,
    pagesJa: p72 as unknown as ManualPagesData,
  },
  'addac809s-chain-router': {
    manifest: m73 as unknown as ManualManifest,
    pagesJa: p73 as unknown as ManualPagesData,
  },
  'addac813-stereomix': {
    manifest: m74 as unknown as ManualManifest,
    pagesJa: p74 as unknown as ManualPagesData,
  },
  'addac814-matrix': {
    manifest: m75 as unknown as ManualManifest,
    pagesJa: p75 as unknown as ManualPagesData,
  },
  'addac815-mixology': {
    manifest: m76 as unknown as ManualManifest,
    pagesJa: p76 as unknown as ManualPagesData,
  },
  'addac816-perc-vca': {
    manifest: m77 as unknown as ManualManifest,
    pagesJa: p77 as unknown as ManualPagesData,
  },
  'addac911-patchbay': {
    manifest: m78 as unknown as ManualManifest,
    pagesJa: p78 as unknown as ManualPagesData,
  },
  'ai008-matrix-mixer': {
    manifest: m79 as unknown as ManualManifest,
    pagesJa: p79 as unknown as ManualPagesData,
  },
  'ai017-low-pass-gate': {
    manifest: m80 as unknown as ManualManifest,
    pagesJa: p80 as unknown as ManualPagesData,
  },
  'ai018-stereo-matrix-mixer': {
    manifest: m81 as unknown as ManualManifest,
    pagesJa: p81 as unknown as ManualPagesData,
  },
  'ai022-harmonic-mixer': {
    manifest: m82 as unknown as ManualManifest,
    pagesJa: p82 as unknown as ManualPagesData,
  },
  'ai026-line-io-interface': {
    manifest: m83 as unknown as ManualManifest,
    pagesJa: p83 as unknown as ManualPagesData,
  },
  'ai106-west-coast-mixer': {
    manifest: m84 as unknown as ManualManifest,
    pagesJa: p84 as unknown as ManualPagesData,
  },
  'mordax-data': {
    manifest: m85 as unknown as ManualManifest,
    pagesJa: p85 as unknown as ManualPagesData,
  },
  'oxi-coral': {
    manifest: m86 as unknown as ManualManifest,
    pagesJa: p86 as unknown as ManualPagesData,
  },
  'oxi-e16-manual': {
    manifest: m87 as unknown as ManualManifest,
    pagesJa: p87 as unknown as ManualPagesData,
  },
  'oxi-e16-quick-start': {
    manifest: m88 as unknown as ManualManifest,
    pagesJa: p88 as unknown as ManualPagesData,
  },
  'oxi-meta': {
    manifest: m89 as unknown as ManualManifest,
    pagesJa: p89 as unknown as ManualPagesData,
  },
  'oxi-one-mk1': {
    manifest: m90 as unknown as ManualManifest,
    pagesJa: p90 as unknown as ManualPagesData,
  },
  'oxi-one-mk1-quick-guide': {
    manifest: m91 as unknown as ManualManifest,
    pagesJa: p91 as unknown as ManualPagesData,
  },
  'oxi-one-mk2': {
    manifest: m92 as unknown as ManualManifest,
    pagesJa: p92 as unknown as ManualPagesData,
  },
  'recovery-cutting-room-floor-v3': {
    manifest: m93 as unknown as ManualManifest,
    pagesJa: p93 as unknown as ManualPagesData,
  },
  'recovery-motion-pictures': {
    manifest: m94 as unknown as ManualManifest,
    pagesJa: p94 as unknown as ManualPagesData,
  },
  'recovery-mystic': {
    manifest: m95 as unknown as ManualManifest,
    pagesJa: p95 as unknown as ManualPagesData,
  },
  'ryk-algo': {
    manifest: m96 as unknown as ManualManifest,
    pagesJa: p96 as unknown as ManualPagesData,
  },
  'ryk-algo-diy': {
    manifest: m97 as unknown as ManualManifest,
    pagesJa: p97 as unknown as ManualPagesData,
  },
  'ryk-envy': {
    manifest: m98 as unknown as ManualManifest,
    pagesJa: p98 as unknown as ManualPagesData,
  },
  'ryk-envy-diy': {
    manifest: m99 as unknown as ManualManifest,
    pagesJa: p99 as unknown as ManualPagesData,
  },
  'ryk-m185': {
    manifest: m100 as unknown as ManualManifest,
    pagesJa: p100 as unknown as ManualPagesData,
  },
  'ryk-m185-diy-bom-main': {
    manifest: m101 as unknown as ManualManifest,
    pagesJa: p101 as unknown as ManualPagesData,
  },
  'ryk-m185-diy-bom-panel': {
    manifest: m102 as unknown as ManualManifest,
    pagesJa: p102 as unknown as ManualPagesData,
  },
  'ryk-m185-diy-build-main': {
    manifest: m103 as unknown as ManualManifest,
    pagesJa: p103 as unknown as ManualPagesData,
  },
  'ryk-m185-diy-build-panel': {
    manifest: m104 as unknown as ManualManifest,
    pagesJa: p104 as unknown as ManualPagesData,
  },
  'ryk-night-rider': {
    manifest: m105 as unknown as ManualManifest,
    pagesJa: p105 as unknown as ManualPagesData,
  },
  'ryk-night-rider-diy': {
    manifest: m106 as unknown as ManualManifest,
    pagesJa: p106 as unknown as ManualPagesData,
  },
  'ryk-time-slice': {
    manifest: m107 as unknown as ManualManifest,
    pagesJa: p107 as unknown as ManualPagesData,
  },
  'ryk-vector-wave': {
    manifest: m108 as unknown as ManualManifest,
    pagesJa: p108 as unknown as ManualPagesData,
  },
  'ryk-vector-wave-diy': {
    manifest: m109 as unknown as ManualManifest,
    pagesJa: p109 as unknown as ManualPagesData,
  },
  'shik-n32b-slim': {
    manifest: m110 as unknown as ManualManifest,
    pagesJa: p110 as unknown as ManualPagesData,
  },
  'weston-2v2': {
    manifest: m111 as unknown as ManualManifest,
    pagesJa: p111 as unknown as ManualPagesData,
  },
  'weston-h1': {
    manifest: m112 as unknown as ManualManifest,
    pagesJa: p112 as unknown as ManualPagesData,
  },
  'weston-hv1': {
    manifest: m113 as unknown as ManualManifest,
    pagesJa: p113 as unknown as ManualPagesData,
  },
  'weston-m3s': {
    manifest: m114 as unknown as ManualManifest,
    pagesJa: p114 as unknown as ManualPagesData,
  },
  'weston-pa0': {
    manifest: m115 as unknown as ManualManifest,
    pagesJa: p115 as unknown as ManualPagesData,
  },
  'weston-se1': {
    manifest: m116 as unknown as ManualManifest,
    pagesJa: p116 as unknown as ManualPagesData,
  },
  'weston-sf1': {
    manifest: m117 as unknown as ManualManifest,
    pagesJa: p117 as unknown as ManualPagesData,
  },
  'weston-sv1': {
    manifest: m118 as unknown as ManualManifest,
    pagesJa: p118 as unknown as ManualPagesData,
  },
  'weston-trivium': {
    manifest: m119 as unknown as ManualManifest,
    pagesJa: p119 as unknown as ManualPagesData,
  },
  'weston-tz0': {
    manifest: m120 as unknown as ManualManifest,
    pagesJa: p120 as unknown as ManualPagesData,
  },
  wingie2: {
    manifest: m121 as unknown as ManualManifest,
    pagesJa: p121 as unknown as ManualPagesData,
  },
};
