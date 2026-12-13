# Čarodenie – compendium

Sprievodná webová appka ku stolovej hre **Čarodenie** (ALBI):

- **Zápis bodov** po kategóriách záverečného bodovania (elixíry, čarodejnice, rôzne nástroje, ciele, suroviny, zvieratá) s automatickým súčtom a poradím
- **Pomocník prípravy** – počet cieľov podľa počtu hráčov, checklist, vylosovanie prvého hráča
- **Sólo režim** proti Ostare s počítadlom 15 kôl a výberom obtiažnosti
- **Pravidlá** – zhrnutie po sekciách s vyhľadávaním (ignoruje diakritiku)
- **História** odohraných hier a štatistiky hráčov (uložené v prehliadači, export/import JSON)
- Funguje **offline** (PWA) a dá sa pridať na plochu mobilu

Technológie: Vue 3, Vue Router, Pinia, Vite, vite-plugin-pwa, Vitest.

## Spustenie

```bash
npm install
npm run dev      # vývojový server
npm test         # testy bodovacej logiky
npm run build    # produkčný build do dist/
npm run preview  # náhľad buildu
```

## Nasadenie na GitHub Pages

1. Vytvor repozitár na GitHube a pushni vetvu `main`.
2. V repozitári: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` pri každom pushi spustí testy, build a nasadenie.
   Cesta (`base`) sa nastaví podľa názvu repozitára automaticky.

Lokálne sa používa base `/carodenie-compedium-app/`; iný sa dá nastaviť cez premennú `BASE_PATH`.

## Poznámky

- Stupnica bodov za nástroje: 1 / 3 / 6 / 10 / 15 za 1–5 rôznych druhov.
- Body za zvieratá sa zadávajú priamo (max. 25), podľa stupnice na zadnej strane karty klanu.
- Pravidlá v appke sú vlastné zhrnutie, nie kópia oficiálnych pravidiel. Pri nejasnostiach platia oficiálne pravidlá ALBI.

## Inštalácia ako appka (PWA)

- **Android (Chrome):** na obrazovke Nová hra sa ukáže tlačidlo *Nainštalovať*, prípadne menu ⋮ → *Pridať na plochu*.
- **iPhone (Safari):** Zdieľať → *Pridať na plochu*. Appka zobrazí krátky návod.

iOS úvodné obrazovky (`public/splash`) sa generujú skriptom `node scripts/generate-splash.cjs`,
ktorý zároveň zapíše odkazy do `index.html`. Screenshoty pre inštalačný dialóg sú v `public/screenshots`.
