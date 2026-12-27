// Obsah kvízu. Karlopolis kvíz, ostatní jsou v questions-*.js. Prezentace se poskládá sama.
// q = otázka, a = odpověď, note = dovětek k odpovědi, opts = možnosti A–D,
// img = obrázek u odpovědi, qimg = obrázek už u otázky, pts = body (výchozí 1), src = zdroj pro moderátora.
const QUIZ = {
  title: 'Karlopolis kvíz',
  subtitle: 'Silvestr s Karlem Sedláčkem',
  end: 'Dobře jste sloužili lidem Karlopolis.',
  rounds: [
    {
      name: 'Karlopolis', lead: '„Karlopolis se nezměnilo a nezmění.“', bg: 'ulice',
      questions: [
        { q: 'Jaké počasí je v Karlopolis skoro pořád?', a: 'Prší', note: '„Atmosféra ve městě je tak šedá, že nikdy nepoznám, kdy přestane pršet.“', img: 'dest', src: 'S03E02, web SKS 2024' },
        { q: 'Jak se jmenují místní noviny?', a: 'The Karlopolis Times', img: 'noviny01', src: 'noviny SKS 2025' },
        { q: 'Jakou měnou se v Karlopolis platí?', a: 'Karldolary', img: 'romeo', src: 'S03E02' },
        { q: 'Seřaď od nejstarší události po nejnovější.', opts: ['Zavřela zoo', 'Dopadl meteorit', 'Odešli andělé', 'Otevřela továrna na pokébaly'], pts: 2, a: 'C, A, D, B', note: 'Andělé (před rokem 1943), zoo (1946), továrna (kolem 1963), meteorit (1966).', src: 'noviny č. 1, 4, 5 a 8' },
      ],
    },
    {
      name: 'Karel', lead: 'Detektiv. Knír. Káva.', bg: 'orb',
      questions: [
        { q: 'Jak se jmenoval Karlův policejní parťák a jaký to byl pokémon?', pts: 2, a: 'Echo, houndour', note: 'Zemřel při explozi během vyšetřování pašeráků exotických pokémonů.', img: 'echo', src: 'noviny č. 10 (1973)' },
        { q: 'Romeo si pamatuje Karlův starý tarif: 5 Karldolarů plus výlohy. Za které dvě věci?', pts: 2, a: 'Za kafe a párky v rohlíku', note: 'Karel: „Co je párek v rohlíku???“', img: 'romeo', src: 'S03E02' },
        { q: 'Proč chce Karel od klientů platbu předem?', a: 'Protože občas umřou dřív, než zaplatí', img: 'kancelar', src: 'S03E02' },
        { q: 'Dnes pije Karel kafe černé. Co si do něj nechával dávat zamlada, čerstvě po akademii?', a: 'Mléko a cukr', note: '„Snad ti to vydrží.“', img: 'doleju', src: 'S03E03 a S03E02' },
        { q: 'Karel si u pokladny zoo říká o zlevněnou vstupenku. O jakou a čím ji zdůvodní?', pts: 2, a: 'ZTP, má přece obvazy přes oči', img: 'listky', src: 'S03E05' },
        { q: 'Co Karlovi upadne, když ho ve staré zoo někdo překvapí?', a: 'Knír', img: 'knir', src: 'S03E05' },
      ],
    },
    {
      name: 'SKS 24', lead: 'Rok, kdy to všechno začalo. Noir, mafie a déšť.', bg: 'karel24',
      questions: [
        { q: 'Které dvě mafiánské rodiny si dělily Karlopolis?', pts: 2, a: 'Montekové a Kapuleti', src: 'příběh SKS 2024' },
        { q: 'Kdo unesl Julii?', a: 'MefiKarel', src: 'příběh SKS 2024' },
        { q: 'Kam se pro ni Karel se svým klientem vypravil?', a: 'Do pekla', src: 'příběh SKS 2024' },
        { q: 'Doplň větu z webu SKS 2024: „Rok se žene do neznáma. Neznámo se žene na…“', a: '…Karla', src: 'web SKS 2024' },
      ],
    },
    {
      name: 'SKS 25', lead: 'Korporace, pokémoni a noviny.', bg: 'karlball',
      questions: [
        { q: 'Ve skladu které firmy došlo v červenci 1946 k úniku a výbuchu plynu?', a: 'NextGen Technologies', note: 'Podle firmy bylo samozřejmě vše pod kontrolou.', img: 'noviny03', src: 'noviny č. 3' },
        { q: 'Která firma se v roce 1964 dostala do titulku jako zachránce města díky pokébalům?', a: 'CatchCore', img: 'noviny05', src: 'noviny č. 5' },
        { q: 'Kolik let jsou podle muzea staré fosilie vyhynulých pokémonů?', opts: ['600 let', '6 tisíc let', '600 tisíc let', '6 milionů let'], a: 'B: 6 tisíc let', note: 'Zapůjčeno ze soukromé sbírky. Není se čeho bát.', img: 'noviny07', src: 'noviny č. 7 (1965)' },
        { q: 'Koncert které kapely se po dopadu meteoritu přesunul na neurčito?', a: 'Pink Floyd', img: 'noviny08', src: 'noviny č. 8 (1966)' },
        { q: 'Rakeťáci ukradli pokémony přímo z pokéfotbalového hřiště. Co po nich zbylo v brance?', a: 'Nafukovací Raticate', img: 'noviny09', src: 'noviny č. 9 (1972)' },
        { q: 'Nedostatek které suroviny zastavil v roce 1973 výrobu pokébalů?', a: 'Křemíku', src: 'noviny č. 10' },
      ],
    },
    {
      name: 'Pre-SKS 26', lead: 'Příběhy Karlopolis, epizody S03E01 až S03E07.', bg: 'karlopolis',
      questions: [
        { q: 'S03E01: Kdo Karla po ztrátě paměti postaví na nohy a představí mu ostatní?', a: 'Evžen', img: 'evzen', src: 'S03E01' },
        { q: 'S03E02: Na jakou akci a na který den Romeo zve Karla?', pts: 2, a: 'Na Hod vánoční, 27. prosince', img: 'romeo', src: 'S03E02' },
        { q: 'S03E02: V čem nachází odpovědi vědma?', a: 'V písmenkové polévce', img: 'nudle', src: 'S03E02' },
        { q: 'S03E05: Čí deník si Karel odnáší ze staré zoo?', a: 'Rorschachův', note: '„Neprosil jsem se o ten deník.“', img: 'denik', src: 'S03E05' },
        { q: 'S03E06: Nová servírka nalila Karlovi kávu a on praštil hrnkem o zem. Co bylo s kávou špatně?', a: 'Byla bez kofeinu', note: '„Kafe bez kofeinu je jako pít nicotu. Tohle bude naše zhouba.“', img: 'bez_kofeinu', src: 'S03E06' },
        { q: 'Kdo je známý antihrdina v Karlopolis?', a: 'Rorschach', img: 'rorschach', src: 'S03E05, S03E06' },
        { q: 'S03E07: Romeo ustele postel ženě, kterou našel v poli. Čí fotka u ní visí?', a: 'Julie', img: 'postel', src: 'S03E07' },
      ],
    },
  ],
  tiebreak: { q: 'Kolik tisíc čtenářů si podle The Karlopolis Times koupilo celý výtisk 1. čísla?', a: '333 tisíc', note: 'Nejbližší tip vyhrává.', img: 'noviny01', src: 'noviny č. 1 (1943)' },
};
