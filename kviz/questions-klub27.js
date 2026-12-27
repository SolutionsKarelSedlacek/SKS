// Klub 27. Formát otázek: docs/format.md.
const QUIZ = {
  title: 'Klub 27',
  subtitle: 'Silvestr s Karlem Sedláčkem',
  end: 'Dožili jste se konce kvízu.',
  rounds: [
    {
      name: 'Klub 27', lead: 'Slavní hudebníci, jedno číslo a trocha statistiky.', bg: 'orb',
      questions: [
        { q: 'Tým statistiků v roce 2011 zanalyzoval přes tisíc slavných hudebníků. Kolik z nich zemřelo ve věku 27 let?', opts: ['3 hudebníci', '9 hudebníků', '16 hudebníků', '27 hudebníků'], a: 'A: 3 hudebníci',
          say: 'Studii publikoval australský statistik Adrian Barnett s kolegy v časopise BMJ (British Medical Journal). Analyzovali 1 046 sólových umělců i členů kapel (od Beatles po Oasis), kteří měli v letech 1956–2007 album na prvním místě britské hitparády.',
          note: '975 z 1 046 jich na konci studie žilo. Ve 25 a 32 letech byla úmrtnost skoro stejná. Mezi 20 a 40 lety umírají slavní hudebníci 2–3× častěji než běžná populace, skok ve 27 ale neexistuje.', src: 'klub27.md, č. 1; https://en.wikipedia.org/wiki/27_Club#Scientific_studies' },
        { q: 'Jak se odborně nazývá chyba v uvažování, kdy si pamatujeme jen případy potvrzující určitou teorii a přehlížíme ty, které ji vyvracejí?', opts: ['Konfirmační zkreslení (confirmation bias)', 'Zkreslení přeživších (survivorship bias)', 'Iluze shlukování (clustering illusion)', 'Klam základní míry (base rate fallacy)'], a: 'A: Konfirmační zkreslení',
          say: 'Všechny čtyři možnosti jsou reálné pojmy z psychologie a statistiky. Jeden z nich přesně popisuje, proč mýtus o Klubu 27 přetrvává i přes jasná statistická data.',
          note: 'Hendrixe a Cobaina si pamatujeme. Otise Reddinga, Mac Millera (oba 26) a Aviciiho (28) přehlížíme.', src: 'klub27.md, č. 2; https://en.wikipedia.org/wiki/27_Club#Cultural_perception' },
        { q: 'Kdo z těchto hudebníků NEPATŘÍ do původní čtveřice Klubu 27 z let 1969–1971?', opts: ['Brian Jones (The Rolling Stones)', 'Jimi Hendrix (The Jimi Hendrix Experience)', 'Jim Morrison (The Doors)', 'Amy Winehouse'], a: 'D: Amy Winehouse',
          say: 'Základ mýtu položila čtyři úmrtí v rozmezí přesně dvou let, od 3. července 1969 do 3. července 1971.',
          note: 'Zemřela až v roce 2011. Čtvrtou z původní čtveřice byla Janis Joplin.', src: 'klub27.md, č. 3; https://en.wikipedia.org/wiki/27_Club' },
        { q: 'Co v roce 1994 odstartovalo masové používání pojmu „Klub 27“ v médiích?', opts: ['Rozhovor matky Kurta Cobaina pro místní deník', 'Článek v časopise Rolling Stone s koláží pěti 27letých hudebníků', 'Inzerát v novinách Seattle Times, ve kterém fanoušci vypsali 27 jmen', 'Rozhovor manažera Nirvany pro MTV o prokletí rockových hvězd'], a: 'A',
          say: 'Zakládající čtveřice zemřela kolem roku 1970, ale samotný pojem „Klub 27“ se v médiích běžně nepoužíval až do dubna 1994.',
          note: 'Wendy O’Connorová řekla deníku The Daily World: „Teď už odešel a přidal se k tomu hloupému klubu.“ Média to spojila s úmrtími ze 70. let.', src: 'klub27.md, č. 4; https://en.wikipedia.org/wiki/27_Club#History' },
        { q: 'Jaké je pořadí nejčastějších příčin úmrtí populárních hudebníků? Mezi nehody patří i náhodná předávkování.', opts: ['Nehody, přirozené nemoci, sebevraždy, vraždy', 'Přirozené nemoci, nehody, sebevraždy, vraždy', 'Přirozené nemoci, sebevraždy, nehody, vraždy', 'Nehody, sebevraždy, přirozené nemoci, vraždy'], a: 'B: Nemoci před nehodami',
          say: 'Pořadí je od 1. do 4. místa, předávkování alkoholem i drogami. Australská profesorka Dianna Kennyová z Univerzity v Sydney zanalyzovala příčiny úmrtí 12 665 populárních hudebníků ze všech žánrů (od rocku a popu po country a hip-hop), kteří zemřeli v letech 1950–2014.',
          note: 'Přes dvě třetiny přirozené nemoci (hlavně rakovina a srdce), téměř 20 % nehody, 7 % sebevraždy a 6 % vraždy (nejčastěji v hip-hopu).', src: 'klub27.md, č. 5; https://en.wikipedia.org/wiki/List_of_deaths_in_popular_music' },
      ],
    },
  ],
};
