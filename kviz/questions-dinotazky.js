// Dinotázky. Formát otázek: docs/format.md.
const QUIZ = {
  title: 'Dinotázky',
  subtitle: 'Silvestr s Karlem Sedláčkem',
  end: 'Dobře jste sloužili lidem z pravěku.',
  rounds: [
    {
      name: 'Dinotázky', lead: 'Dinosaurus, pokémon, nebo něco úplně jiného?', bg: 'orb',
      questions: [
        { q: '„Irritator“ je:', opts: ['Pokémon', 'Skutečný dinosaurus', 'Mobilní aplikace'], a: 'B: Skutečný dinosaurus', src: 'dinotazky.txt, č. 1' },
        { q: 'Co se skrývá pod jménem Kabutops?', opts: ['Pokémon', 'Německý rapper', 'Skutečný pravěký tvor'], a: 'A: Pokémon', src: 'dinotazky.txt, č. 2' },
        { q: 'V roce 2017 vědci popsali obrněného dinosaura s velkou palicí na ocase a pojmenovali ho Zuul crurivastator. Proč dostal jméno Zuul?', opts: ['Podle legendárního pokémona, kterého měl rád syn jednoho z paleontologů', 'Podle příšery z filmu Krotitelé duchů', 'Podle starověkého sumerského boha podsvětí'], a: 'B: Podle příšery z filmu Krotitelé duchů', src: 'dinotazky.txt, č. 3' },
        { q: 'Je Cooksonia pravěká rostlina, nebo travní pokémon?', opts: ['Pravěká rostlina', 'Travní pokémon', 'Značka výrobků běžných v amerických kuchyních'], a: 'A: Pravěká rostlina', src: 'dinotazky.txt, č. 4' },
        { q: 'Co je Bambiraptor?', opts: ['Něco, co vymyslel Fak při orgování ve 2 ráno', 'Dinosaurus pojmenovaný podle kolouška z filmu od Disneyho', 'Fosilní pokémon připomínající malého jelínka'], a: 'B: Dinosaurus pojmenovaný podle kolouška z filmu od Disneyho', src: 'dinotazky.txt, č. 5' },
        { q: '„Ferrothorn“ zní jako těžce obrněný býložravý dinosaurus z období křídy. Co je ve skutečnosti?', opts: ['Přesně to, jak to zní, akorát mnohem míň obrněný', 'Pokémon, který vypadá jako kovová bodláková koule', 'Pravěká houba připomínající kovovou hroudu'], a: 'B: Pokémon, který vypadá jako kovová bodláková koule', src: 'dinotazky.txt, č. 6' },
        { q: 'Je Relicanth pokémon, nebo pravěká ryba?', opts: ['Pokémon', 'Norská metalová kapela', 'Pravěká ryba'], a: 'A: Pokémon', src: 'dinotazky.txt, č. 7' },
        { q: 'Jméno „Dracorex hogwartsia“ znamená v překladu „dračí král z Bradavic“. O co jde?', opts: ['Speciální varianta pokémona z mobilní hry Pokémon GO při vydání Hogwarts Legacy (s kostýmem z Bradavic)', 'Skutečný dinosaurus s lebkou plnou rohů a hrbolů', 'Pravěký mořský plaz z období jury'], a: 'B', src: 'dinotazky.txt, č. 8' },
        { q: 'Kam zařadit něco se jménem Eelektross?', opts: ['Skutečný pravěký mořský plaz (plesiosaurus)', 'Pokémon připomínající elektrického úhoře', 'Sekačka na trávu'], a: 'B: Pokémon připomínající elektrického úhoře', src: 'dinotazky.txt, č. 9' },
        { q: 'Gasosaurus je:', opts: ['Skutečný masožravý dinosaurus objevený při stavbě plynovodu', 'Pokémon s kombinací fosilního a jedového typu', 'Společnost těžící zemní plyn'], a: 'A: Skutečný masožravý dinosaurus objevený při stavbě plynovodu', src: 'dinotazky.txt, č. 10' },
      ],
    },
  ],
};
