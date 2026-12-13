// Rules summary of Čarodenie, written in our own words from the official
// Slovak rules (ALBI). Bodies are trusted static HTML.

export const RULES_PDF_URL =
  'https://eshop.albi.sk/data/files/products/89564/1742567430-albi-carodeni-pravidla-sk.pdf'
export const RULES_VIDEO_URL = 'https://www.youtube.com/watch?v=3cU7AqgUpxs'

export const RULES = [
  {
    id: 'o-hre',
    title: 'O hre',
    body: `
      <p>Vediete klan čarodejníc a prijímate doň nové učnice. Posielate ich po suroviny a nástroje
      a z nich varíte elixíry. Čarodejnica sa stane členkou klanu až vtedy, keď uvarí elixír.</p>
      <p><strong>1–5 hráčov</strong>, od 10 rokov, hra trvá 30 minút a viac.</p>
      <h4>Obsah</h4>
      <ul>
        <li>50 kariet čarodejníc, 50 kariet elixírov</li>
        <li>5 štartovacích elixírov, 10 noviciek (5 párov)</li>
        <li>6 kariet klanu (jedna pre sólo hru)</li>
        <li>herný plán, vrecko, 65 žetónov surovín</li>
        <li>15 obojstranných žetónov cieľov, 9 žetónov pre sólo hru</li>
      </ul>`,
  },
  {
    id: 'priprava',
    title: 'Príprava hry',
    body: `
      <ol>
        <li>Začína ten, kto naposledy videl čiernu mačku.</li>
        <li>Každý dostane kartu klanu a napravo od nej štartovací elixír (písmeno S) podľa poradia
        v ťahu – číslo v trojuholníku.</li>
        <li>Každý si vezme do ruky dve novicky s rovnakým symbolom.</li>
        <li>Herný plán dajte doprostred, nad neho vrecko so surovinami.</li>
        <li>Plán má tri lokácie – <strong>hory, les a jazero</strong>. Na každú vytiahnite 3 náhodné suroviny.</li>
        <li>Naľavo od surovín položte balíček elixírov, ku každej lokácii jeden elixír lícom hore.</li>
        <li>Napravo položte balíček čarodejníc, ku každej lokácii jednu čarodejnicu lícom hore.</li>
        <li>Pri 3 a viac hráčoch vráťte do škatule 5 náhodných elixírov a 5 náhodných čarodejníc.</li>
        <li>Pod plán vyložte žetóny cieľov s náhodnou stranou – svetlá strana je jednoduchá, tmavá ťažká:
          <ul>
            <li>5 hráčov: 8 cieľov (4 ťažké, 4 jednoduché)</li>
            <li>4 hráči: 7 cieľov (4 ťažké, 3 jednoduché)*</li>
            <li>3 hráči: 6 cieľov (4 ťažké, 2 jednoduché)</li>
            <li>2 hráči: 5 cieľov (3 ťažké, 2 jednoduché)</li>
          </ul>
          <p class="rule-note">* Slovenské pravidlá tu uvádzajú „5 ťažkých a 3 jednoduché“, čo nedáva
          súčet 7. Hodnota je podľa pôvodných českých pravidiel.</p>
        </li>
      </ol>
      <p>Ak hráte prvýkrát, strany žetónov so zvieratami úplne vynechajte – patria k
      <a href="#zvierata">variantu so zvieratami</a>. Na dlhšiu hru sa odporúča pridať jeden
      ťažký cieľ navyše; s počtami cieľov môžete aj experimentovať.</p>`,
  },
  {
    id: 'priebeh',
    title: 'Priebeh a cieľ hry',
    body: `
      <p>Hráči sa striedajú v smere hodinových ručičiek, kým niekto nesplní predposledný cieľ
      alebo sa neminie balíček čarodejníc či elixírov – vtedy sa spustí
      <a href="#ciele">koniec hry</a>.</p>
      <p>Cieľom je mať na konci čo najviac víťazných bodov za čarodejnice v klane, uvarené elixíry
      a magické nástroje. Keď čarodejnica uvarí elixír, ona aj elixír sa stanú súčasťou vášho klanu.</p>
      <p>Na svojom ťahu vykonáte <strong>jednu</strong> z dvoch akcií: <a href="#zber">Zber</a>
      alebo <a href="#odpocinok">Odpočinok</a>. Po Zbere môžete navyše uvariť jeden elixír.</p>`,
  },
  {
    id: 'karty',
    title: 'Karty elixírov a čarodejníc',
    body: `
      <h4>Elixír</h4>
      <ul>
        <li><strong>farba</strong> elixíru (vlajka),</li>
        <li><strong>body</strong> za uvarený elixír,</li>
        <li><strong>suroviny</strong> a prípadne <strong>nástroje</strong>, ktoré treba na uvarenie,</li>
        <li>na zadnej strane je <strong>nástroj</strong> – kartu môžete získať aj ako nástroj (5 druhov).</li>
      </ul>
      <h4>Čarodejnica</h4>
      <ul>
        <li><strong>farby elixírov</strong>, ktoré dokáže uvariť – hlavná a vedľajšia vlajka,</li>
        <li><strong>body</strong> za čarodejnicu v klane,</li>
        <li><strong>akčné body</strong> pre jednotlivé lokácie (hory, les, jazero),</li>
        <li>na zadnej strane je <strong>zviera</strong> (5 druhov, len pre variant).</li>
      </ul>
      <p>Každá čarodejnica zaobstará toľko predmetov, koľko má akčných bodov. Elixír môže uvariť
      len taká, ktorej vlajka zodpovedá farbe elixíru.</p>`,
  },
  {
    id: 'zber',
    title: 'Akcia Zber',
    body: `
      <p>Zahrajte čarodejnicu z ruky pred seba. Ak tam už ležia čarodejnice z predchádzajúcich kôl,
      položte ju navrch – je to vaša <strong>aktívna čarodejnica</strong>.</p>
      <p>Na ľavej strane karty sú symboly lokácií v rovnakom poradí ako na pláne (hory, les, jazero)
      a pri nich čísla – akčné body. Musíte využiť všetky. Postupujte zhora nadol. Za každý akčný
      bod si v danej lokácii vezmete jedno z:</p>
      <ul>
        <li><strong>Surovina</strong> – jeden z troch žetónov surovín v lokácii.</li>
        <li><strong>Elixír</strong> – kartu elixíru, ktorú položíte pred seba (vpravo od karty klanu).</li>
        <li><strong>Nástroj</strong> – kartu elixíru otočenú na stranu s nástrojom.</li>
        <li><strong>Čarodejnica</strong> – kartu čarodejnice, ktorú si vezmete do ruky.</li>
        <li><strong>Zviera</strong> – kartu čarodejnice otočenú na stranu so zvieraťom (len variant).</li>
      </ul>
      <p>Každý vzatý predmet hneď doplňte z balíčka alebo z vrecka – v tom istom ťahu si môžete vziať
      aj doplnenú vec.</p>
      <h4>Obnova ponuky</h4>
      <p>Niektoré čarodejnice majú nad akčnými bodmi symbol obnovy. Pred Zberom môžete obnoviť ponuku
      buď všetkých čarodejníc, alebo všetkých elixírov, alebo surovín na jednej lokácii. Karty vráťte
      dospodu balíčka a vyložte nové, suroviny vráťte do vrecka a vytiahnite nové.</p>`,
  },
  {
    id: 'varenie',
    title: 'Varenie elixíru',
    body: `
      <p>Ak máte na konci Zberu <strong>všetky</strong> suroviny a nástroje potrebné na niektorý z vašich
      elixírov a vaša aktívna čarodejnica vie uvariť elixír tejto farby, môžete ho uvariť.
      <strong>Na konci ťahu najviac jeden elixír.</strong></p>
      <ul>
        <li>Použité suroviny vráťte do vrecka.</li>
        <li>Elixír aj čarodejnica, ktorá ho uvarila, sa presunú do klanu – <strong>vľavo</strong> od karty
        klanu. Vpravo ostávajú elixíry, ktoré ešte len čakajú na uvarenie.</li>
        <li>Ak elixír potreboval nástroj, presuňte do klanu aj tento nástroj.</li>
        <li>Po uvarení skontrolujte, či ste nesplnili niektorý cieľ.</li>
        <li>Čarodejnica v klane už nemôže ísť na Zber – v klane zostáva do konca hry.</li>
        <li><strong>Novicky elixíry nevaria</strong> – najprv musia dorásť.</li>
      </ul>`,
  },
  {
    id: 'nastroje',
    title: 'Nástroje',
    body: `
      <p>Keď nástroj použijete na uvarenie elixíru, stane sa súčasťou klanu a odvtedy ho môžete
      používať na varenie ďalších elixírov – je to taká trvalá zľava.</p>
      <p>Na konci hry dostanete body za <strong>rôzne</strong> nástroje v klane:</p>
      <table class="mini-table">
        <tr><th>Rôznych nástrojov</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr>
        <tr><th>Body</th><td>1</td><td>3</td><td>6</td><td>10</td><td>15</td></tr>
      </table>
      <p>Symbol <strong>?</strong> na elixíre znamená ľubovoľný nástroj – môžete použiť nástroj z klanu
      alebo nový, ktorý tým presuniete do klanu kvôli bodom.</p>
      <p>Štartovacie elixíry a niektoré ďalšie majú svetlú vlajku s otáznikom – uvarí ich ktorákoľvek
      čarodejnica, ale dávajú menej bodov.</p>`,
  },
  {
    id: 'platba',
    title: 'Platba surovín a nástrojov',
    body: `
      <p>Ak nezoženiete konkrétnu surovinu alebo nástroj, môžete ich pri varení nahradiť
      <strong>dvojicou rovnakých surovín</strong>. Žetóny sa nevymieňajú, len zaplatíte viac.
      Použité suroviny vráťte do vrecka.</p>`,
  },
  {
    id: 'odpocinok',
    title: 'Akcia Odpočinok',
    body: `
      <p>Odpočinok zvolíte, keď už nechcete hrať ďalšiu čarodejnicu z ruky a aspoň jednu máte
      zahranú. Ak v ruke žiadnu čarodejnicu nemáte, odpočívať musíte.</p>
      <ol>
        <li>Vezmite si do ruky všetky zahrané čarodejnice, ktoré nie sú v klane.</li>
        <li>Z plánu si vezmite <strong>dve</strong> ľubovoľné suroviny.</li>
      </ol>
      <p>Novicky sa pri Odpočinku vždy vracajú do ruky, lebo sa nemôžu stať súčasťou klanu.</p>`,
  },
  {
    id: 'ciele',
    title: 'Žetóny cieľov a koniec hry',
    body: `
      <p>V hre je 15 žetónov cieľov a v každej partii sa použije iná kombinácia. Určujú, čo treba
      získať do klanu – konkrétne nástroje alebo elixíry a čarodejnice určitej farby (pomôže
      farebná vlajka). Každý žetón má svetlú jednoduchú a tmavú ťažkú stranu. Kto ako prvý splní podmienku,
      ihneď si žetón vezme a na konci hry ho započíta. Nikto iný už body z neho nezíska.</p>
      <h4>Koniec hry</h4>
      <ul>
        <li>Keď niekto získa <strong>predposledný</strong> cieľ, spustí sa koniec hry. Dohrajte
        aktuálne kolo <strong>a potom ešte jedno ďalšie</strong>. Potom spočítajte body.
        Posledný cieľ sa dá stále splniť.</li>
        <li>Ak sa balíček čarodejníc alebo elixírov minie skôr, než niekto splní predposledný cieľ,
        hra sa končí rovnako: dohrajte aktuálne kolo a ešte jedno ďalšie. Na zvyšok hry použite
        karty odložené na začiatku do škatule.</li>
      </ul>`,
  },
  {
    id: 'bodovanie',
    title: 'Záverečné bodovanie',
    body: `
      <ol>
        <li>Uvarené elixíry v klane</li>
        <li>Čarodejnice v klane</li>
        <li>Rôzne nástroje v klane – max. 15 bodov za 5 druhov</li>
        <li>Získané žetóny cieľov</li>
        <li>1 bod za každú rôznu surovinu, ktorá vám zostala – max. 5 bodov</li>
        <li>Rôzne zvieratá v klane (len variant) – 3 / 7 / 12 / 18 / 25 bodov za 1–5 druhov</li>
      </ol>
      <p>Tip: rovnaké typy kariet si ukladajte do stĺpikov, ľahšie sa to spočíta.
      Body zapíšete v appke v záložke <strong>Hra</strong>.</p>`,
  },
  {
    id: 'zvierata',
    title: 'Variant so zvieratami',
    body: `
      <p>Vyskúšajte ho, keď už hru dobre poznáte. Každá čarodejnica má na zadnej strane zviera.
      Pri Zbere môžete kartu čarodejnice vziať ako zviera a položiť ju pred seba rubom hore.</p>
      <p>Ak na konci ťahu nevaríte elixír, máte aktívnu čarodejnicu a potrebnú surovinu, môžete
      získať jedno zviera do klanu – každé zviera stojí jednu konkrétnu surovinu.</p>
      <ul>
        <li>V klane nesmiete mať dve rovnaké zvieratá.</li>
        <li>Body za rôzne zvieratá v klane (súhrn je na zadnej strane karty klanu):
          <table class="mini-table">
            <tr><th>Rôznych zvierat</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr>
            <tr><th>Body</th><td>3</td><td>7</td><td>12</td><td>18</td><td>25</td></tr>
          </table>
        </li>
        <li>Novicky zvieratá krotiť nedokážu – to vedia len čarodejnice, ktoré sa môžu stať súčasťou klanu.</li>
        <li>K variantu patria aj ciele so zvieratami – môžete ich pridať kedykoľvek. Zvieratá sa
        získavajú pomerne ľahko, preto sa odporúča pridať jeden alebo dva ciele so zvieratami
        nad bežný počet cieľov.</li>
      </ul>`,
  },
  {
    id: 'solo',
    title: 'Sólo hra',
    body: `
      <p>Hráte proti mocnej čarodejnici Ostare a striedate sa s ňou ako pri hre dvoch hráčov.
      Hra trvá presne <strong>15 kôl</strong> v troch etapách po 5 kolách. Ostara hrá prvá. V jej ťahu otočte vrchný žetón z jej stĺpika a vyhodnoťte ho. Ostara vždy
      robí Zber a keď má všetko potrebné, uvarí elixír. Nástroje nepotrebuje, chýbajúcu surovinu
      môže zaplatiť dvoma rovnakými.</p>
      <p>Po piatich kolách zamiešajte všetky Ostarine žetóny a vytvorte nový stĺpik na ďalšiu
      etapu. Ostarine čarodejnice kladte vedľa seba – <strong>všetky sú aktívne</strong>.</p>
      <h4>Príprava</h4>
      <p>Ostarina karta klanu, pod ňou stĺpik jej žetónov, jeden náhodný štartovací elixír.
      Ciele zoraďte od jednoduchých po ťažké zľava doprava. Bez zvierat vráťte dva Ostarine
      žetóny so zvieratami do škatule.</p>
      <h4>Čo Ostara získa (prvý riadok žetónu)</h4>
      <ul>
        <li>čarodejnicu alebo elixír – to, čoho má menej (pri rovnosti to, čo je v riadku prvé),</li>
        <li>čarodejnicu aj elixír,</li>
        <li>zviera (len variant) – vždy prvé zviera zhora, ktoré dá priamo do klanu; ak už má
        všetky zvieratá z ponuky, vezme namiesto neho suroviny,</li>
        <li>jednu alebo dve suroviny – samostatne alebo spolu s kartami.</li>
      </ul>
      <h4>Ako vyberá (ďalšie riadky v poradí priority)</h4>
      <ol>
        <li>kartu, ktorá jej pomôže splniť cieľ,</li>
        <li>kartu, ktorej vlajka sedí s kartou opačného typu, ktorú už má,</li>
        <li>kartu s najvyššími bodmi,</li>
        <li>keď kritériá nestačia, vezme prvú vec zhora (pri surovinách prvú v riadku).</li>
      </ol>
      <p>Ciele plní vždy zľava doprava, od jednoduchých po ťažké.</p>
      <h4>Suroviny zbiera pre elixír</h4>
      <ol>
        <li>ku ktorému má čarodejnicu s rovnakou vlajkou,</li>
        <li>s najnižším počtom surovín na splnenie,</li>
        <li>s najvyššími bodmi,</li>
        <li>najviac vľavo (najskôr získaný).</li>
      </ol>
      <h4>Obtiažnosť</h4>
      <ul>
        <li><strong>Nová učnica</strong> – Ostara vôbec neplní ciele.</li>
        <li><strong>Skúsená čarodejnica</strong> – hrá sa s piatimi ťažkými cieľmi.</li>
        <li><strong>Veľmajsterka klanu</strong> – hrá sa s piatimi ťažkými cieľmi.</li>
      </ul>
      <p class="rule-note">Oficiálne pravidlá (slovenské aj české) uvádzajú pri oboch vyšších
      obtiažnostiach rovnako päť ťažkých cieľov.</p>
      <p>Ciele nesplnené do konca hry získa Ostara.</p>
      <h4>Koniec a bodovanie</h4>
      <p>Po 15 kolách spočítajte body ako obvykle. Ostara boduje čarodejnice, elixíry a zvyšné
      suroviny, <strong>nikdy nie nástroje</strong>. Za ciele boduje len na ťažšej obtiažnosti,
      za zvieratá len vo variante so zvieratami.</p>`,
  },
]

/** Plain text of a rule body, for searching. */
export function plainText(html) {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Lowercase and strip diacritics so "carodejnica" finds "čarodejnica". */
export function normalize(text) {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
}
