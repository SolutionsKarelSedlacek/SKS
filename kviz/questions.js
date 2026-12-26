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
        { q: 'V kavárně Svatý filtr visí na stěně nápis: „Káva je dar boží. Účet je od…“', a: '…ďábla', img: 'filtr', src: 'S03E02' },
        { q: 'Který starosta Karlopolis proslul půlnočními telefonáty?', a: 'Starosta Ford', note: 'Po něm telefonoval i Ford II., uznáváme oba.', src: 'noviny č. 1, 2, 5 a 7' },
        { q: 'Radnice přejmenovávala ulice. Který z těchto názvů je pravý?', opts: ['Alej Akcionářů', 'Třída Synergie', 'Náměstí Transparentnosti', 'Nábřeží Spokojeného Zákazníka'], a: 'B: Třída Synergie', note: 'K ní ještě Náměstí Konsolidace a Bulvár Předvídatelné Budoucnosti.', img: 'noviny06', src: 'noviny č. 6 (1964)' },
        { q: 'Dnes se tam prodává pikador. Co na tom místě stálo, než tam spadl meteorit?', a: 'Observatoř', note: '„Bylo to jediné místo v Karlopolis, kde se dalo mluvit s hvězdami.“', img: 'pomnik', src: 'S03E04, noviny č. 8 (1966)' },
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
        { q: 'Od jaké životní události chodí Karel do Svatého filtru?', a: 'Od doby, co mu narostl první knír', img: 'par_zivotu', src: 'S03E02' },
        { q: 'Karel si u pokladny zoo říká o zlevněnou vstupenku. O jakou a čím ji zdůvodní?', pts: 2, a: 'ZTP, má přece obvazy přes oči', img: 'listky', src: 'S03E05' },
        { q: 'V roce 1973 byl Karel suspendován a vyšetřován. Pro co?', opts: ['Pro předpojatost', 'Pro úplatkářství', 'Pro opilost ve službě', 'Pro týrání pokémonů'], a: 'A: Pro předpojatost', img: 'echo', src: 'noviny č. 10 (1973)' },
        { q: 'Co Karlovi upadne, když ho ve staré zoo někdo překvapí?', a: 'Knír', img: 'knir', src: 'S03E05' },
      ],
    },
    {
      name: 'SKS 24', lead: 'Rok, kdy to všechno začalo. Noir, mafie a déšť.', bg: 'karel24',
      questions: [
        { q: 'Které dvě mafiánské rodiny si dělily Karlopolis?', pts: 2, a: 'Montekové a Kapuleti', src: 'příběh SKS 2024' },
        { q: 'Kdo přemluvil unaveného Karla, aby vzal ještě jeden případ?', a: 'Romeo', note: 'Hledal Julii.', src: 'příběh SKS 2024' },
        { q: 'Kdo unesl Julii?', a: 'MefiKarel', src: 'příběh SKS 2024' },
        { q: 'Kam se pro ni Karel se svým klientem vypravil?', a: 'Do pekla', src: 'příběh SKS 2024' },
        { q: 'Proti komu Karlopolis bojovalo, když se ti dva vrátili?', a: 'Proti andělům', note: 'Noviny tomu později říkaly „krvavá nebeská bitva“.', src: 'příběh SKS 2024, noviny č. 1' },
        { q: 'Doplň větu z webu SKS 2024: „Rok se žene do neznáma. Neznámo se žene na…“', a: '…Karla', src: 'web SKS 2024' },
        { q: 'Dr. Karelus upsal ďáblovi duši. Co se za ni naučil?', a: 'Krájet cibuli', note: 'A nebrečet u toho.', src: 'Mythos von Karl Kleinbauer, Magická cibule' },
        { q: 'Kdo je podepsaný jako autor sbírky „der Mythos von Karl Kleinbauer“?', opts: ['Karl Kleinbauer', 'Lexity Perp', 'Dante Caprisonet', 'Geoff Chad'], a: 'C: Dante Caprisonet', note: 'A Kleinbauer? Německy „malý sedlák“.', src: 'Mythos von Karl Kleinbauer, titulní strana' },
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
        { q: 'Tenhle kárlmon se jmenuje Akvožu. Jak ke jménu přišel?', a: 'Je to „užovka“ pozpátku', qimg: 'akvozu', src: 'Kárldex č. 25' },
        { q: 'Koho Kárldex popisuje slovy: „Zrozena z genetických experimentů, má v sobě víc energie, než zvládneš. Uteč.“', a: 'Klátru', note: 'V Kárldexu má číslo 151.', img: 'klatra', src: 'Kárldex č. 151 (překlad z angličtiny)' },
      ],
    },
    {
      name: 'Pre-SKS 26', lead: 'Příběhy Karlopolis, epizody S03E01 až S03E05.', bg: 'karlopolis',
      questions: [
        { q: 'S03E01: Kdo Karla po ztrátě paměti postaví na nohy a představí mu ostatní?', a: 'Evžen', img: 'evzen', src: 'S03E01' },
        { q: 'S03E01: Karel slyší dunění těžkých psacích strojů. „Ty máš…?“ Koho?', a: 'Umpalumpy', note: '„Ne, to jsou jen svobodní lidé Karlopolis.“', src: 'S03E01' },
        { q: 'S03E02: Na jakou akci a na který den Romeo zve Karla?', pts: 2, a: 'Na Hod vánoční, 27. prosince', img: 'romeo', src: 'S03E02' },
        { q: 'S03E02: V podniku Naděje na talíři naservírovali kmotrovi pikador. Z čeho byl?', a: 'Z Rattat', note: 'Chytali je v kanálech. Kmotrovi chutnal.', img: 'restaurace', src: 'S03E02' },
        { q: 'S03E02: V čem nachází odpovědi vědma?', a: 'V písmenkové polévce', img: 'nudle', src: 'S03E02' },
        { q: 'S03E02: Sofie míří v mrazáku na Karla pistolí. Čím ji Karel přepere?', a: 'Rybou', note: '„Ten mafián měl pistoli. Já měl rybu. Oba jsme měli své argumenty.“ Uznáváme i Magikarpa.', img: 'ryba', src: 'S03E02' },
        { q: 'S03E03: Kdo se v roce 1972 stal pokémoní mistryní světa?', a: 'Zuzka zvaná Šošana', img: 'vitez', src: 'S03E03' },
        { q: 'S03E04: Z čeho měl kluk, co chtěl být astronaut, helmu?', a: 'Z akvárka', img: 'helma', src: 'S03E04' },
        { q: 'S03E05: Karel si je jistý, že kouká na žirafy. Jak se tihle pokémoni jmenují doopravdy?', qimg: 'girafarig', a: 'Girafarig', note: '„To je to nejbližší k žirafám, co kdy bylo.“', src: 'S03E05' },
        { q: 'S03E05: Čí deník si Karel odnáší ze staré zoo?', a: 'Rorschachův', note: '„Neprosil jsem se o ten deník.“', img: 'denik', src: 'S03E05' },
      ],
    },
  ],
  tiebreak: { q: 'Kolik tisíc čtenářů si podle The Karlopolis Times koupilo celý výtisk 1. čísla?', a: '333 tisíc', note: 'Nejbližší tip vyhrává.', img: 'noviny01', src: 'noviny č. 1 (1943)' },
};
