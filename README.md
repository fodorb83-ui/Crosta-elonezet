# Crosta Bakery & Brunch – weboldal minta (v1)

Kattintható, egyoldalas minta az ügyfélnek. Megnyitás: dupla kattintás az `index.html`-re, és böngészőben fut. Szerver nem kell hozzá.

## Mi működik (szimulálva)
- **Kínálat:** csak az elvitelre, előre rendelhető termékek, kategóriaszűrővel (kenyér, péksütemény, édes).
- **Galéria:** egyszerű fotórács.
- **Előrendelés:** kosár, átvételi nap (az átvétel előtti nap 18:00-ig rendelhető, vasárnap zárva) és idősáv, adatok, lemondási feltétel elfogadása, visszaigazolás rendelésszámmal. Fizetés a boltban.
- **Gluténmentes:** átvétel hétfőn, határidő az előző hét szerda 18:00, visszaszámlálóval. Előre fizetés, szimulált kártyás fizetési lépéssel.
- **Események, hírlevél-feliratkozás, Instagram- és Facebook-linkek.**

Adat nem kerül elküldésre, és fizetés sem történik.

## Szerkesztés
- Termékek, árak, események: `data/products.js`. Minden mező helykitöltő.
- Színek és betűk: `css/style.css` eleje (`:root`), a kézikönyv v2 szerint. Sötét olíva: #334423 (a kézikönyv szövegében elírás van).
- Szövegek: `index.html`.
- Arculati ikonok: `assets/img/ikon/` (forrás). A `js/icons.js` ezek beágyazott változata, hogy helyi megnyitáskor is működjenek.
- Fotók: `assets/img/termek/<termék-id>.jpg` (termékkártyák) és `assets/img/galeria/` (galéria, `data/products.js` → CROSTA_GALLERY). Ezek Geminivel, a kézikönyv fotóstílusa alapján generált helykitöltők; élesítés előtt valódi fotókra cserélendők. Ha egy termékhez nincs kép, az arculati ikon jelenik meg.

## Betűtípusok
Ebben a változatban csak ingyenes, nyílt licencű (SIL Open Font License) betűk vannak, a fájlok az `assets/fonts` mappában:
- **Unbounded:** címek, terméknevek, árak.
- **Montserrat:** minden más szöveg. Folyószöveg 500, kiemelés és gomb 700, kis feliratok 600-700.

Ez a mappa licencgond nélkül feltölthető nyilvános tárhelyre (GitHub Pages, Netlify).

## Élesítés előtt
Rendelésfogadás, online fizetés (pl. Barion, SimplePay vagy Stripe), hírlevélküldő és Wallet-törzskártya bekötése; ÁSZF, adatkezelési tájékoztató és sütikezelés; valódi szövegek, termékek és fotók.
