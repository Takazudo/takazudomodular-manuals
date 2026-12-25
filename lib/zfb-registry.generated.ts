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
import m0 from '@/public/4ms-buffmult/data/manifest.json';
import m1 from '@/public/4ms-catcon/data/manifest.json';
import m2 from '@/public/4ms-catseq/data/manifest.json';
import m3 from '@/public/4ms-dev/data/manifest.json';
import m4 from '@/public/4ms-dld/data/manifest.json';
import m5 from '@/public/4ms-enosc/data/manifest.json';
import m6 from '@/public/4ms-envvca/data/manifest.json';
import m7 from '@/public/4ms-l4/data/manifest.json';
import m8 from '@/public/4ms-l4q/data/manifest.json';
import m9 from '@/public/4ms-ld/data/manifest.json';
import m10 from '@/public/4ms-leqa/data/manifest.json';
import m11 from '@/public/4ms-lio/data/manifest.json';
import m12 from '@/public/4ms-lup/data/manifest.json';
import m13 from '@/public/4ms-mesa/data/manifest.json';
import m14 from '@/public/4ms-mpeg/data/manifest.json';
import m15 from '@/public/4ms-peg/data/manifest.json';
import m16 from '@/public/4ms-pi/data/manifest.json';
import m17 from '@/public/4ms-qcd/data/manifest.json';
import m18 from '@/public/4ms-qcdexp/data/manifest.json';
import m19 from '@/public/4ms-rcd/data/manifest.json';
import m20 from '@/public/4ms-rcdbo/data/manifest.json';
import m21 from '@/public/4ms-rp25/data/manifest.json';
import m22 from '@/public/4ms-rp35/data/manifest.json';
import m23 from '@/public/4ms-rp45/data/manifest.json';
import m24 from '@/public/4ms-sampler/data/manifest.json';
import m25 from '@/public/4ms-scm/data/manifest.json';
import m26 from '@/public/4ms-scmplus/data/manifest.json';
import m27 from '@/public/4ms-shev/data/manifest.json';
import m28 from '@/public/4ms-sism/data/manifest.json';
import m29 from '@/public/4ms-smr/data/manifest.json';
import m30 from '@/public/4ms-sts/data/manifest.json';
import m31 from '@/public/4ms-swn/data/manifest.json';
import m32 from '@/public/4ms-tapo/data/manifest.json';
import m33 from '@/public/4ms-vcam/data/manifest.json';
import m34 from '@/public/4ms-wav/data/manifest.json';
import m35 from '@/public/addac006-rotary-exciter/data/manifest.json';
import m36 from '@/public/addac007-resonator/data/manifest.json';
import m37 from '@/public/addac104-diy/data/manifest.json';
import m38 from '@/public/addac104-tnetw/data/manifest.json';
import m39 from '@/public/addac106-tnoise/data/manifest.json';
import m40 from '@/public/addac107-acids/data/manifest.json';
import m41 from '@/public/addac112-looper/data/manifest.json';
import m42 from '@/public/addac120s-strings/data/manifest.json';
import m43 from '@/public/addac120s-strings-summer/data/manifest.json';
import m44 from '@/public/addac200pi-pedal-diy/data/manifest.json';
import m45 from '@/public/addac207-quantizer/data/manifest.json';
import m46 from '@/public/addac210-open-heart/data/manifest.json';
import m47 from '@/public/addac215-sh/data/manifest.json';
import m48 from '@/public/addac216-sumdiff/data/manifest.json';
import m49 from '@/public/addac217-gate2trig/data/manifest.json';
import m50 from '@/public/addac218-atten/data/manifest.json';
import m51 from '@/public/addac219in-stereo-diy/data/manifest.json';
import m52 from '@/public/addac219out-stereo-diy/data/manifest.json';
import m53 from '@/public/addac222-cv-to-notes/data/manifest.json';
import m54 from '@/public/addac304-manualgates-diy/data/manifest.json';
import m55 from '@/public/addac305-latches-diy/data/manifest.json';
import m56 from '@/public/addac511-svgen/data/manifest.json';
import m57 from '@/public/addac604-filter/data/manifest.json';
import m58 from '@/public/addac701-calibration/data/manifest.json';
import m59 from '@/public/addac701-diy/data/manifest.json';
import m60 from '@/public/addac712-vintpre/data/manifest.json';
import m61 from '@/public/addac713-stereomix/data/manifest.json';
import m62 from '@/public/addac714-vintclip/data/manifest.json';
import m63 from '@/public/ai008-matrix-mixer/data/manifest.json';
import m64 from '@/public/ai017-low-pass-gate/data/manifest.json';
import m65 from '@/public/ai018-stereo-matrix-mixer/data/manifest.json';
import m66 from '@/public/ai022-harmonic-mixer/data/manifest.json';
import m67 from '@/public/ai026-line-io-interface/data/manifest.json';
import m68 from '@/public/ai106-west-coast-mixer/data/manifest.json';
import m69 from '@/public/mordax-data/data/manifest.json';
import m70 from '@/public/oxi-coral/data/manifest.json';
import m71 from '@/public/oxi-e16-manual/data/manifest.json';
import m72 from '@/public/oxi-e16-quick-start/data/manifest.json';
import m73 from '@/public/oxi-meta/data/manifest.json';
import m74 from '@/public/oxi-one-mk1/data/manifest.json';
import m75 from '@/public/oxi-one-mk1-quick-guide/data/manifest.json';
import m76 from '@/public/oxi-one-mk2/data/manifest.json';
import m77 from '@/public/recovery-cutting-room-floor-v3/data/manifest.json';
import m78 from '@/public/recovery-motion-pictures/data/manifest.json';
import m79 from '@/public/recovery-mystic/data/manifest.json';
import m80 from '@/public/ryk-algo/data/manifest.json';
import m81 from '@/public/ryk-algo-diy/data/manifest.json';
import m82 from '@/public/ryk-envy/data/manifest.json';
import m83 from '@/public/ryk-envy-diy/data/manifest.json';
import m84 from '@/public/ryk-m185/data/manifest.json';
import m85 from '@/public/ryk-m185-diy-bom-main/data/manifest.json';
import m86 from '@/public/ryk-m185-diy-bom-panel/data/manifest.json';
import m87 from '@/public/ryk-m185-diy-build-main/data/manifest.json';
import m88 from '@/public/ryk-m185-diy-build-panel/data/manifest.json';
import m89 from '@/public/ryk-night-rider/data/manifest.json';
import m90 from '@/public/ryk-night-rider-diy/data/manifest.json';
import m91 from '@/public/ryk-time-slice/data/manifest.json';
import m92 from '@/public/ryk-vector-wave/data/manifest.json';
import m93 from '@/public/ryk-vector-wave-diy/data/manifest.json';
import m94 from '@/public/shik-n32b-slim/data/manifest.json';
import m95 from '@/public/weston-2v2/data/manifest.json';
import m96 from '@/public/weston-h1/data/manifest.json';
import m97 from '@/public/weston-hv1/data/manifest.json';
import m98 from '@/public/weston-m3s/data/manifest.json';
import m99 from '@/public/weston-pa0/data/manifest.json';
import m100 from '@/public/weston-se1/data/manifest.json';
import m101 from '@/public/weston-sf1/data/manifest.json';
import m102 from '@/public/weston-sv1/data/manifest.json';
import m103 from '@/public/weston-trivium/data/manifest.json';
import m104 from '@/public/weston-tz0/data/manifest.json';
import m105 from '@/public/wingie2/data/manifest.json';

// ── pages-ja.json (~4MB total) ─────────────────────────────────────────────
import p0 from '@/public/4ms-buffmult/data/pages-ja.json';
import p1 from '@/public/4ms-catcon/data/pages-ja.json';
import p2 from '@/public/4ms-catseq/data/pages-ja.json';
import p3 from '@/public/4ms-dev/data/pages-ja.json';
import p4 from '@/public/4ms-dld/data/pages-ja.json';
import p5 from '@/public/4ms-enosc/data/pages-ja.json';
import p6 from '@/public/4ms-envvca/data/pages-ja.json';
import p7 from '@/public/4ms-l4/data/pages-ja.json';
import p8 from '@/public/4ms-l4q/data/pages-ja.json';
import p9 from '@/public/4ms-ld/data/pages-ja.json';
import p10 from '@/public/4ms-leqa/data/pages-ja.json';
import p11 from '@/public/4ms-lio/data/pages-ja.json';
import p12 from '@/public/4ms-lup/data/pages-ja.json';
import p13 from '@/public/4ms-mesa/data/pages-ja.json';
import p14 from '@/public/4ms-mpeg/data/pages-ja.json';
import p15 from '@/public/4ms-peg/data/pages-ja.json';
import p16 from '@/public/4ms-pi/data/pages-ja.json';
import p17 from '@/public/4ms-qcd/data/pages-ja.json';
import p18 from '@/public/4ms-qcdexp/data/pages-ja.json';
import p19 from '@/public/4ms-rcd/data/pages-ja.json';
import p20 from '@/public/4ms-rcdbo/data/pages-ja.json';
import p21 from '@/public/4ms-rp25/data/pages-ja.json';
import p22 from '@/public/4ms-rp35/data/pages-ja.json';
import p23 from '@/public/4ms-rp45/data/pages-ja.json';
import p24 from '@/public/4ms-sampler/data/pages-ja.json';
import p25 from '@/public/4ms-scm/data/pages-ja.json';
import p26 from '@/public/4ms-scmplus/data/pages-ja.json';
import p27 from '@/public/4ms-shev/data/pages-ja.json';
import p28 from '@/public/4ms-sism/data/pages-ja.json';
import p29 from '@/public/4ms-smr/data/pages-ja.json';
import p30 from '@/public/4ms-sts/data/pages-ja.json';
import p31 from '@/public/4ms-swn/data/pages-ja.json';
import p32 from '@/public/4ms-tapo/data/pages-ja.json';
import p33 from '@/public/4ms-vcam/data/pages-ja.json';
import p34 from '@/public/4ms-wav/data/pages-ja.json';
import p35 from '@/public/addac006-rotary-exciter/data/pages-ja.json';
import p36 from '@/public/addac007-resonator/data/pages-ja.json';
import p37 from '@/public/addac104-diy/data/pages-ja.json';
import p38 from '@/public/addac104-tnetw/data/pages-ja.json';
import p39 from '@/public/addac106-tnoise/data/pages-ja.json';
import p40 from '@/public/addac107-acids/data/pages-ja.json';
import p41 from '@/public/addac112-looper/data/pages-ja.json';
import p42 from '@/public/addac120s-strings/data/pages-ja.json';
import p43 from '@/public/addac120s-strings-summer/data/pages-ja.json';
import p44 from '@/public/addac200pi-pedal-diy/data/pages-ja.json';
import p45 from '@/public/addac207-quantizer/data/pages-ja.json';
import p46 from '@/public/addac210-open-heart/data/pages-ja.json';
import p47 from '@/public/addac215-sh/data/pages-ja.json';
import p48 from '@/public/addac216-sumdiff/data/pages-ja.json';
import p49 from '@/public/addac217-gate2trig/data/pages-ja.json';
import p50 from '@/public/addac218-atten/data/pages-ja.json';
import p51 from '@/public/addac219in-stereo-diy/data/pages-ja.json';
import p52 from '@/public/addac219out-stereo-diy/data/pages-ja.json';
import p53 from '@/public/addac222-cv-to-notes/data/pages-ja.json';
import p54 from '@/public/addac304-manualgates-diy/data/pages-ja.json';
import p55 from '@/public/addac305-latches-diy/data/pages-ja.json';
import p56 from '@/public/addac511-svgen/data/pages-ja.json';
import p57 from '@/public/addac604-filter/data/pages-ja.json';
import p58 from '@/public/addac701-calibration/data/pages-ja.json';
import p59 from '@/public/addac701-diy/data/pages-ja.json';
import p60 from '@/public/addac712-vintpre/data/pages-ja.json';
import p61 from '@/public/addac713-stereomix/data/pages-ja.json';
import p62 from '@/public/addac714-vintclip/data/pages-ja.json';
import p63 from '@/public/ai008-matrix-mixer/data/pages-ja.json';
import p64 from '@/public/ai017-low-pass-gate/data/pages-ja.json';
import p65 from '@/public/ai018-stereo-matrix-mixer/data/pages-ja.json';
import p66 from '@/public/ai022-harmonic-mixer/data/pages-ja.json';
import p67 from '@/public/ai026-line-io-interface/data/pages-ja.json';
import p68 from '@/public/ai106-west-coast-mixer/data/pages-ja.json';
import p69 from '@/public/mordax-data/data/pages-ja.json';
import p70 from '@/public/oxi-coral/data/pages-ja.json';
import p71 from '@/public/oxi-e16-manual/data/pages-ja.json';
import p72 from '@/public/oxi-e16-quick-start/data/pages-ja.json';
import p73 from '@/public/oxi-meta/data/pages-ja.json';
import p74 from '@/public/oxi-one-mk1/data/pages-ja.json';
import p75 from '@/public/oxi-one-mk1-quick-guide/data/pages-ja.json';
import p76 from '@/public/oxi-one-mk2/data/pages-ja.json';
import p77 from '@/public/recovery-cutting-room-floor-v3/data/pages-ja.json';
import p78 from '@/public/recovery-motion-pictures/data/pages-ja.json';
import p79 from '@/public/recovery-mystic/data/pages-ja.json';
import p80 from '@/public/ryk-algo/data/pages-ja.json';
import p81 from '@/public/ryk-algo-diy/data/pages-ja.json';
import p82 from '@/public/ryk-envy/data/pages-ja.json';
import p83 from '@/public/ryk-envy-diy/data/pages-ja.json';
import p84 from '@/public/ryk-m185/data/pages-ja.json';
import p85 from '@/public/ryk-m185-diy-bom-main/data/pages-ja.json';
import p86 from '@/public/ryk-m185-diy-bom-panel/data/pages-ja.json';
import p87 from '@/public/ryk-m185-diy-build-main/data/pages-ja.json';
import p88 from '@/public/ryk-m185-diy-build-panel/data/pages-ja.json';
import p89 from '@/public/ryk-night-rider/data/pages-ja.json';
import p90 from '@/public/ryk-night-rider-diy/data/pages-ja.json';
import p91 from '@/public/ryk-time-slice/data/pages-ja.json';
import p92 from '@/public/ryk-vector-wave/data/pages-ja.json';
import p93 from '@/public/ryk-vector-wave-diy/data/pages-ja.json';
import p94 from '@/public/shik-n32b-slim/data/pages-ja.json';
import p95 from '@/public/weston-2v2/data/pages-ja.json';
import p96 from '@/public/weston-h1/data/pages-ja.json';
import p97 from '@/public/weston-hv1/data/pages-ja.json';
import p98 from '@/public/weston-m3s/data/pages-ja.json';
import p99 from '@/public/weston-pa0/data/pages-ja.json';
import p100 from '@/public/weston-se1/data/pages-ja.json';
import p101 from '@/public/weston-sf1/data/pages-ja.json';
import p102 from '@/public/weston-sv1/data/pages-ja.json';
import p103 from '@/public/weston-trivium/data/pages-ja.json';
import p104 from '@/public/weston-tz0/data/pages-ja.json';
import p105 from '@/public/wingie2/data/pages-ja.json';

export const REGISTRY: Record<string, RegistryEntry> = {
  '4ms-buffmult': {
    manifest: m0 as unknown as ManualManifest,
    pagesJa: p0 as unknown as ManualPagesData,
  },
  '4ms-catcon': {
    manifest: m1 as unknown as ManualManifest,
    pagesJa: p1 as unknown as ManualPagesData,
  },
  '4ms-catseq': {
    manifest: m2 as unknown as ManualManifest,
    pagesJa: p2 as unknown as ManualPagesData,
  },
  '4ms-dev': {
    manifest: m3 as unknown as ManualManifest,
    pagesJa: p3 as unknown as ManualPagesData,
  },
  '4ms-dld': {
    manifest: m4 as unknown as ManualManifest,
    pagesJa: p4 as unknown as ManualPagesData,
  },
  '4ms-enosc': {
    manifest: m5 as unknown as ManualManifest,
    pagesJa: p5 as unknown as ManualPagesData,
  },
  '4ms-envvca': {
    manifest: m6 as unknown as ManualManifest,
    pagesJa: p6 as unknown as ManualPagesData,
  },
  '4ms-l4': {
    manifest: m7 as unknown as ManualManifest,
    pagesJa: p7 as unknown as ManualPagesData,
  },
  '4ms-l4q': {
    manifest: m8 as unknown as ManualManifest,
    pagesJa: p8 as unknown as ManualPagesData,
  },
  '4ms-ld': {
    manifest: m9 as unknown as ManualManifest,
    pagesJa: p9 as unknown as ManualPagesData,
  },
  '4ms-leqa': {
    manifest: m10 as unknown as ManualManifest,
    pagesJa: p10 as unknown as ManualPagesData,
  },
  '4ms-lio': {
    manifest: m11 as unknown as ManualManifest,
    pagesJa: p11 as unknown as ManualPagesData,
  },
  '4ms-lup': {
    manifest: m12 as unknown as ManualManifest,
    pagesJa: p12 as unknown as ManualPagesData,
  },
  '4ms-mesa': {
    manifest: m13 as unknown as ManualManifest,
    pagesJa: p13 as unknown as ManualPagesData,
  },
  '4ms-mpeg': {
    manifest: m14 as unknown as ManualManifest,
    pagesJa: p14 as unknown as ManualPagesData,
  },
  '4ms-peg': {
    manifest: m15 as unknown as ManualManifest,
    pagesJa: p15 as unknown as ManualPagesData,
  },
  '4ms-pi': {
    manifest: m16 as unknown as ManualManifest,
    pagesJa: p16 as unknown as ManualPagesData,
  },
  '4ms-qcd': {
    manifest: m17 as unknown as ManualManifest,
    pagesJa: p17 as unknown as ManualPagesData,
  },
  '4ms-qcdexp': {
    manifest: m18 as unknown as ManualManifest,
    pagesJa: p18 as unknown as ManualPagesData,
  },
  '4ms-rcd': {
    manifest: m19 as unknown as ManualManifest,
    pagesJa: p19 as unknown as ManualPagesData,
  },
  '4ms-rcdbo': {
    manifest: m20 as unknown as ManualManifest,
    pagesJa: p20 as unknown as ManualPagesData,
  },
  '4ms-rp25': {
    manifest: m21 as unknown as ManualManifest,
    pagesJa: p21 as unknown as ManualPagesData,
  },
  '4ms-rp35': {
    manifest: m22 as unknown as ManualManifest,
    pagesJa: p22 as unknown as ManualPagesData,
  },
  '4ms-rp45': {
    manifest: m23 as unknown as ManualManifest,
    pagesJa: p23 as unknown as ManualPagesData,
  },
  '4ms-sampler': {
    manifest: m24 as unknown as ManualManifest,
    pagesJa: p24 as unknown as ManualPagesData,
  },
  '4ms-scm': {
    manifest: m25 as unknown as ManualManifest,
    pagesJa: p25 as unknown as ManualPagesData,
  },
  '4ms-scmplus': {
    manifest: m26 as unknown as ManualManifest,
    pagesJa: p26 as unknown as ManualPagesData,
  },
  '4ms-shev': {
    manifest: m27 as unknown as ManualManifest,
    pagesJa: p27 as unknown as ManualPagesData,
  },
  '4ms-sism': {
    manifest: m28 as unknown as ManualManifest,
    pagesJa: p28 as unknown as ManualPagesData,
  },
  '4ms-smr': {
    manifest: m29 as unknown as ManualManifest,
    pagesJa: p29 as unknown as ManualPagesData,
  },
  '4ms-sts': {
    manifest: m30 as unknown as ManualManifest,
    pagesJa: p30 as unknown as ManualPagesData,
  },
  '4ms-swn': {
    manifest: m31 as unknown as ManualManifest,
    pagesJa: p31 as unknown as ManualPagesData,
  },
  '4ms-tapo': {
    manifest: m32 as unknown as ManualManifest,
    pagesJa: p32 as unknown as ManualPagesData,
  },
  '4ms-vcam': {
    manifest: m33 as unknown as ManualManifest,
    pagesJa: p33 as unknown as ManualPagesData,
  },
  '4ms-wav': {
    manifest: m34 as unknown as ManualManifest,
    pagesJa: p34 as unknown as ManualPagesData,
  },
  'addac006-rotary-exciter': {
    manifest: m35 as unknown as ManualManifest,
    pagesJa: p35 as unknown as ManualPagesData,
  },
  'addac007-resonator': {
    manifest: m36 as unknown as ManualManifest,
    pagesJa: p36 as unknown as ManualPagesData,
  },
  'addac104-diy': {
    manifest: m37 as unknown as ManualManifest,
    pagesJa: p37 as unknown as ManualPagesData,
  },
  'addac104-tnetw': {
    manifest: m38 as unknown as ManualManifest,
    pagesJa: p38 as unknown as ManualPagesData,
  },
  'addac106-tnoise': {
    manifest: m39 as unknown as ManualManifest,
    pagesJa: p39 as unknown as ManualPagesData,
  },
  'addac107-acids': {
    manifest: m40 as unknown as ManualManifest,
    pagesJa: p40 as unknown as ManualPagesData,
  },
  'addac112-looper': {
    manifest: m41 as unknown as ManualManifest,
    pagesJa: p41 as unknown as ManualPagesData,
  },
  'addac120s-strings': {
    manifest: m42 as unknown as ManualManifest,
    pagesJa: p42 as unknown as ManualPagesData,
  },
  'addac120s-strings-summer': {
    manifest: m43 as unknown as ManualManifest,
    pagesJa: p43 as unknown as ManualPagesData,
  },
  'addac200pi-pedal-diy': {
    manifest: m44 as unknown as ManualManifest,
    pagesJa: p44 as unknown as ManualPagesData,
  },
  'addac207-quantizer': {
    manifest: m45 as unknown as ManualManifest,
    pagesJa: p45 as unknown as ManualPagesData,
  },
  'addac210-open-heart': {
    manifest: m46 as unknown as ManualManifest,
    pagesJa: p46 as unknown as ManualPagesData,
  },
  'addac215-sh': {
    manifest: m47 as unknown as ManualManifest,
    pagesJa: p47 as unknown as ManualPagesData,
  },
  'addac216-sumdiff': {
    manifest: m48 as unknown as ManualManifest,
    pagesJa: p48 as unknown as ManualPagesData,
  },
  'addac217-gate2trig': {
    manifest: m49 as unknown as ManualManifest,
    pagesJa: p49 as unknown as ManualPagesData,
  },
  'addac218-atten': {
    manifest: m50 as unknown as ManualManifest,
    pagesJa: p50 as unknown as ManualPagesData,
  },
  'addac219in-stereo-diy': {
    manifest: m51 as unknown as ManualManifest,
    pagesJa: p51 as unknown as ManualPagesData,
  },
  'addac219out-stereo-diy': {
    manifest: m52 as unknown as ManualManifest,
    pagesJa: p52 as unknown as ManualPagesData,
  },
  'addac222-cv-to-notes': {
    manifest: m53 as unknown as ManualManifest,
    pagesJa: p53 as unknown as ManualPagesData,
  },
  'addac304-manualgates-diy': {
    manifest: m54 as unknown as ManualManifest,
    pagesJa: p54 as unknown as ManualPagesData,
  },
  'addac305-latches-diy': {
    manifest: m55 as unknown as ManualManifest,
    pagesJa: p55 as unknown as ManualPagesData,
  },
  'addac511-svgen': {
    manifest: m56 as unknown as ManualManifest,
    pagesJa: p56 as unknown as ManualPagesData,
  },
  'addac604-filter': {
    manifest: m57 as unknown as ManualManifest,
    pagesJa: p57 as unknown as ManualPagesData,
  },
  'addac701-calibration': {
    manifest: m58 as unknown as ManualManifest,
    pagesJa: p58 as unknown as ManualPagesData,
  },
  'addac701-diy': {
    manifest: m59 as unknown as ManualManifest,
    pagesJa: p59 as unknown as ManualPagesData,
  },
  'addac712-vintpre': {
    manifest: m60 as unknown as ManualManifest,
    pagesJa: p60 as unknown as ManualPagesData,
  },
  'addac713-stereomix': {
    manifest: m61 as unknown as ManualManifest,
    pagesJa: p61 as unknown as ManualPagesData,
  },
  'addac714-vintclip': {
    manifest: m62 as unknown as ManualManifest,
    pagesJa: p62 as unknown as ManualPagesData,
  },
  'ai008-matrix-mixer': {
    manifest: m63 as unknown as ManualManifest,
    pagesJa: p63 as unknown as ManualPagesData,
  },
  'ai017-low-pass-gate': {
    manifest: m64 as unknown as ManualManifest,
    pagesJa: p64 as unknown as ManualPagesData,
  },
  'ai018-stereo-matrix-mixer': {
    manifest: m65 as unknown as ManualManifest,
    pagesJa: p65 as unknown as ManualPagesData,
  },
  'ai022-harmonic-mixer': {
    manifest: m66 as unknown as ManualManifest,
    pagesJa: p66 as unknown as ManualPagesData,
  },
  'ai026-line-io-interface': {
    manifest: m67 as unknown as ManualManifest,
    pagesJa: p67 as unknown as ManualPagesData,
  },
  'ai106-west-coast-mixer': {
    manifest: m68 as unknown as ManualManifest,
    pagesJa: p68 as unknown as ManualPagesData,
  },
  'mordax-data': {
    manifest: m69 as unknown as ManualManifest,
    pagesJa: p69 as unknown as ManualPagesData,
  },
  'oxi-coral': {
    manifest: m70 as unknown as ManualManifest,
    pagesJa: p70 as unknown as ManualPagesData,
  },
  'oxi-e16-manual': {
    manifest: m71 as unknown as ManualManifest,
    pagesJa: p71 as unknown as ManualPagesData,
  },
  'oxi-e16-quick-start': {
    manifest: m72 as unknown as ManualManifest,
    pagesJa: p72 as unknown as ManualPagesData,
  },
  'oxi-meta': {
    manifest: m73 as unknown as ManualManifest,
    pagesJa: p73 as unknown as ManualPagesData,
  },
  'oxi-one-mk1': {
    manifest: m74 as unknown as ManualManifest,
    pagesJa: p74 as unknown as ManualPagesData,
  },
  'oxi-one-mk1-quick-guide': {
    manifest: m75 as unknown as ManualManifest,
    pagesJa: p75 as unknown as ManualPagesData,
  },
  'oxi-one-mk2': {
    manifest: m76 as unknown as ManualManifest,
    pagesJa: p76 as unknown as ManualPagesData,
  },
  'recovery-cutting-room-floor-v3': {
    manifest: m77 as unknown as ManualManifest,
    pagesJa: p77 as unknown as ManualPagesData,
  },
  'recovery-motion-pictures': {
    manifest: m78 as unknown as ManualManifest,
    pagesJa: p78 as unknown as ManualPagesData,
  },
  'recovery-mystic': {
    manifest: m79 as unknown as ManualManifest,
    pagesJa: p79 as unknown as ManualPagesData,
  },
  'ryk-algo': {
    manifest: m80 as unknown as ManualManifest,
    pagesJa: p80 as unknown as ManualPagesData,
  },
  'ryk-algo-diy': {
    manifest: m81 as unknown as ManualManifest,
    pagesJa: p81 as unknown as ManualPagesData,
  },
  'ryk-envy': {
    manifest: m82 as unknown as ManualManifest,
    pagesJa: p82 as unknown as ManualPagesData,
  },
  'ryk-envy-diy': {
    manifest: m83 as unknown as ManualManifest,
    pagesJa: p83 as unknown as ManualPagesData,
  },
  'ryk-m185': {
    manifest: m84 as unknown as ManualManifest,
    pagesJa: p84 as unknown as ManualPagesData,
  },
  'ryk-m185-diy-bom-main': {
    manifest: m85 as unknown as ManualManifest,
    pagesJa: p85 as unknown as ManualPagesData,
  },
  'ryk-m185-diy-bom-panel': {
    manifest: m86 as unknown as ManualManifest,
    pagesJa: p86 as unknown as ManualPagesData,
  },
  'ryk-m185-diy-build-main': {
    manifest: m87 as unknown as ManualManifest,
    pagesJa: p87 as unknown as ManualPagesData,
  },
  'ryk-m185-diy-build-panel': {
    manifest: m88 as unknown as ManualManifest,
    pagesJa: p88 as unknown as ManualPagesData,
  },
  'ryk-night-rider': {
    manifest: m89 as unknown as ManualManifest,
    pagesJa: p89 as unknown as ManualPagesData,
  },
  'ryk-night-rider-diy': {
    manifest: m90 as unknown as ManualManifest,
    pagesJa: p90 as unknown as ManualPagesData,
  },
  'ryk-time-slice': {
    manifest: m91 as unknown as ManualManifest,
    pagesJa: p91 as unknown as ManualPagesData,
  },
  'ryk-vector-wave': {
    manifest: m92 as unknown as ManualManifest,
    pagesJa: p92 as unknown as ManualPagesData,
  },
  'ryk-vector-wave-diy': {
    manifest: m93 as unknown as ManualManifest,
    pagesJa: p93 as unknown as ManualPagesData,
  },
  'shik-n32b-slim': {
    manifest: m94 as unknown as ManualManifest,
    pagesJa: p94 as unknown as ManualPagesData,
  },
  'weston-2v2': {
    manifest: m95 as unknown as ManualManifest,
    pagesJa: p95 as unknown as ManualPagesData,
  },
  'weston-h1': {
    manifest: m96 as unknown as ManualManifest,
    pagesJa: p96 as unknown as ManualPagesData,
  },
  'weston-hv1': {
    manifest: m97 as unknown as ManualManifest,
    pagesJa: p97 as unknown as ManualPagesData,
  },
  'weston-m3s': {
    manifest: m98 as unknown as ManualManifest,
    pagesJa: p98 as unknown as ManualPagesData,
  },
  'weston-pa0': {
    manifest: m99 as unknown as ManualManifest,
    pagesJa: p99 as unknown as ManualPagesData,
  },
  'weston-se1': {
    manifest: m100 as unknown as ManualManifest,
    pagesJa: p100 as unknown as ManualPagesData,
  },
  'weston-sf1': {
    manifest: m101 as unknown as ManualManifest,
    pagesJa: p101 as unknown as ManualPagesData,
  },
  'weston-sv1': {
    manifest: m102 as unknown as ManualManifest,
    pagesJa: p102 as unknown as ManualPagesData,
  },
  'weston-trivium': {
    manifest: m103 as unknown as ManualManifest,
    pagesJa: p103 as unknown as ManualPagesData,
  },
  'weston-tz0': {
    manifest: m104 as unknown as ManualManifest,
    pagesJa: p104 as unknown as ManualPagesData,
  },
  wingie2: {
    manifest: m105 as unknown as ManualManifest,
    pagesJa: p105 as unknown as ManualPagesData,
  },
};
