/*
  Crosta – termékadatok (HELYKITÖLTŐ, fiktív termékek és árak)
  Ezt a fájlt szerkesztve cserélhető a kínálat. Mezők:
  id, nev, leiras, ar (Ft), kategoria (kenyer | pekaru | edes),
  ikon (assets/img/ikon/<ikon>.png), szin (csempe háttere: vaj | karamell | barack | oliva | pisztacia | rozs),
  elorendelheto (true = kosárba tehető; false = csak helyben, pl. brunch), cimke (opcionális)
*/
window.CROSTA_PRODUCTS = [
  { id: "kovaszos-feher", nev: "Crosta kovászos fehér", leiras: "48 órán át érlelt kovászos kenyér, vastag, ropogós héjjal. 750 g", ar: 1290, kategoria: "kenyer", ikon: "kenyer", szin: "karamell", elorendelheto: true },
  { id: "rozsos-komenyes", nev: "Rozsos-köményes", leiras: "Fele rozs, fele búza, egy csipet köménnyel. 700 g", ar: 1490, kategoria: "kenyer", ikon: "kenyerszelet", szin: "vaj", elorendelheto: true },
  { id: "magvas-teljes", nev: "Magvas teljes kiőrlésű", leiras: "Napraforgó, len, tökmag és szezám a héjon és a bélben is. 700 g", ar: 1590, kategoria: "kenyer", ikon: "buzakalasz", szin: "vaj", elorendelheto: true },
  { id: "bagett", nev: "Klasszikus bagett", leiras: "Vékony, roppanós héj, lyukacsos bél. Minden reggel frissen.", ar: 590, kategoria: "kenyer", ikon: "bagett", szin: "barack", elorendelheto: true },
  { id: "vajas-croissant", nev: "Vajas croissant", leiras: "Francia vajjal, háromnapos hajtogatással.", ar: 690, kategoria: "pekaru", ikon: "croissant", szin: "vaj", elorendelheto: true },
  { id: "kakaos-csiga", nev: "Kakaós csiga", leiras: "Sok kakaó, kevés liszt – ahogy kell.", ar: 590, kategoria: "pekaru", ikon: "fank", szin: "karamell", elorendelheto: true },
  { id: "tokmagos-pogacsa", nev: "Sajtos-tökmagos pogácsa", leiras: "Leveles pogácsa érlelt sajttal és pirított tökmaggal. 10 dkg", ar: 490, kategoria: "pekaru", ikon: "keksz", szin: "vaj", elorendelheto: true },
  { id: "sos-perec", nev: "Sós perec", leiras: "Lúgos perec, nagy szemű sóval.", ar: 390, kategoria: "pekaru", ikon: "perec", szin: "barack", elorendelheto: true },
  { id: "pisztacias-croissant", nev: "Pisztáciás croissant", leiras: "Vajas croissant pisztáciakrémmel töltve, pörkölt pisztáciával.", ar: 990, kategoria: "edes", ikon: "croissant", szin: "vaj", elorendelheto: true, cimke: "Újdonság" },
  { id: "fahejas-csiga", nev: "Fahéjas csiga", leiras: "Puha kelt tészta, barna cukor, sok fahéj, vaníliás máz.", ar: 690, kategoria: "edes", ikon: "muffin", szin: "vaj", elorendelheto: true },
  { id: "csokis-keksz", nev: "Csokis keksz", leiras: "Kívül roppanós, belül puha, étcsokoládé-darabokkal.", ar: 450, kategoria: "edes", ikon: "cookie2", szin: "karamell", elorendelheto: true },
  { id: "vanilias-fank", nev: "Vaníliás fánk", leiras: "Kelt fánk, valódi vaníliás krémmel töltve.", ar: 590, kategoria: "edes", ikon: "fank2", szin: "barack", elorendelheto: true },
];

/* Gluténmentes kínálat – bérgyártásban készül, Hétfőn érkezik, előre fizetendő (HELYKITÖLTŐ) */
window.CROSTA_GM_PRODUCTS = [
  { id: "gm-kenyer", nev: "Magvas kenyér", leiras: "Egész cipó, 500 g", ar: 2190, ikon: "kenyerszelet" },
  { id: "gm-zsemle", nev: "Zsemle", leiras: "4 db / csomag", ar: 1690, ikon: "kenyer" },
  { id: "gm-kifli", nev: "Kifli", leiras: "4 db / csomag", ar: 1590, ikon: "croissant" }
];

/* Események (HELYKITÖLTŐ) */
window.CROSTA_EVENTS = [
  { datum: "2026-12-06", ido: "10:00 — 13:00", cim: "Kovászos kenyér workshop", leiras: "Kovászetetéstől a hajtogatáson át a sütésig. A saját kenyeredet hazaviheted.", tipus: "Workshop", ar: "14 900 Ft", ikon: "sodrofa", szin: "karamell", kep: "assets/img/esemeny/e1.jpg" },
  { datum: "2026-12-14", ido: "9:00 — 14:00", cim: "Karácsonyi pop-up brunch", leiras: "Ünnepi menü, forralt almalé és élő zene a pékségben.", tipus: "Pop-up", ar: "Szabad belépés", ikon: "kavebabok", szin: "barack", kep: "assets/img/esemeny/e2.jpg" },
  { datum: "2027-01-18", ido: "17:00 — 20:00", cim: "Croissant-hajtogatás kezdőknek", leiras: "Vajas tészta lépésről lépésre, kis csoportban (max. 8 fő).", tipus: "Workshop", ar: "16 900 Ft", ikon: "croissant", szin: "vaj", kep: "assets/img/esemeny/e3.jpg" }
];

/* Galéria (MI-vel generált HELYKITÖLTŐ képek – valódi fotókra cserélendők). meret: n = normál, w = széles, t = magas, b = nagy */
window.CROSTA_GALLERY = [
  { kep: "assets/img/galeria/g1.jpg", alt: "Frissen sült kovászos kenyerek a hűtőrácson", meret: "b" },
  { kep: "assets/img/galeria/g2.jpg", alt: "Kovászos cipó formázása lisztes asztalon", meret: "t" },
  { kep: "assets/img/galeria/01.jpg", alt: "Frissen sült kovászos kenyerek a polcon", meret: "n" },
  { kep: "assets/img/galeria/g4.jpg", alt: "Pisztáciás kávé croissant-nal", meret: "n" },
  { kep: "assets/img/galeria/g5.jpg", alt: "Latte art a pultnál", meret: "w" },
  { kep: "assets/img/galeria/g6.jpg", alt: "Frissen sült kakaós csigák", meret: "w" }
];
