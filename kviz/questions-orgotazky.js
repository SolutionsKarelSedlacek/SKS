// Orgotázky. Formát otázek: docs/format.md.
// Chybí č. 4 (Klátra), v orgoveotazky.txt je zatím TBA.
const QUIZ = {
  title: 'Orgotázky',
  subtitle: 'Silvestr s Karlem Sedláčkem',
  end: 'Dobře jste sloužili orgům.',
  rounds: [
    {
      name: 'Orgotázky', lead: 'Jak dobře znáte svoje orgy?', bg: 'orb',
      questions: [
        { q: 'Který org bydlel na kolejích 17. listopadu 4 měsíce s hromádkou cukru?', a: 'Fak', src: 'orgoveotazky.txt, č. 1' },
        { q: 'Na kolika soustředěních KSP byl Ondra jako kuchař?', a: '6', src: 'orgoveotazky.txt, č. 2' },
        { q: 'Jaký předmět související s hromadnou dopravou sháněl Tadeáš 2 roky na Sbazaru?', a: 'Plech z metra', src: 'orgoveotazky.txt, č. 3' },
        { q: 'Co zabírá nejvíc místa v Evženově sklepě?', a: 'Pivní loď', src: 'orgoveotazky.txt, č. 5' },
        { q: 'Který sport z trojice plavání, cyklistika a badminton Dalibor provozoval na SKS 25?', a: 'Cyklistiku', src: 'orgoveotazky.txt, č. 6' },
        { q: 'Kolik členů orgtýmu jsou leváci? A bod navíc za každého, koho určíte jménem.', pts: 5, a: '4', note: 'Dalibor, Evžen, Tadeáš a Ondra. 1 bod za počet a 1 za každé jméno.', src: 'orgoveotazky.txt, č. 7' },
      ],
    },
  ],
};
