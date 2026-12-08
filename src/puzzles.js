// Escape room content: every text, answer and page URL lives in this file.
//
// The pages are played in the order listed. Each page's "Seuraava" button links
// to the next page, and the last puzzle page links to the Connections page.
//
// `answers` has one entry per input field. Each entry lists every accepted
// spelling for that field, and players may fill the fields in any order.
// Checking ignores case, extra spaces and trailing dots, so 'Pulla', ' pulla '
// and 'pulla.' all match 'pulla'.
//
// `text` keeps its line breaks. `heading` and `successText` are optional: leave
// them empty to show no heading, or the plain "Oikein!" when the page is solved.
//
// Every path after the start page is random so nobody can guess their way
// ahead. You can change them, but keep them hard to guess.

export const puzzlePages = [
  // 1. Loru: describes an object; the answer leads to the cat painting.
  {
    path: '/',
    heading: 'TODO: otsikko',
    text: `TODO: loru tähän.
Rivinvaihdot näkyvät sivulla
juuri niin kuin ne kirjoitetaan.`,
    answers: [['vastaus']],
    successText: '',
  },
  // 2. Kissataulu: the cats are named after pastries, one per field.
  {
    path: '/78t2bpww',
    heading: '',
    text: 'TODO: vihje kissatauluun ja ohjeet. Kirjoita kissojen nimet kenttiin.',
    answers: [['kisu1'], ['kisu2'], ['kisu3']],
    successText: '',
  },
  // 3. Rubiikinkuutio: a number code that is a date written as digits only,
  //    e.g. 28.12 → 2812. Only the digits are accepted, not '28.12'.
  {
    path: '/9uaa4vyz',
    heading: '',
    text: 'TODO: vihje värikkäisiin betonikuutioihin ja ohjeet numerokoodiin.',
    answers: [['2812']], // TODO: the real date as digits
    successText: '',
  },
  // 4. Jääkaappikalenteri: the date from the cube is marked on the calendar.
  {
    path: '/bn7nd9sg',
    heading: '',
    text: 'Aikasemman tehtävän luku on päivämäärä',
    answers: [['kalenteri']],
    successText: '',
  },
];

// 5. Connections: solving it gives the clue to the hot tub on the balcony.
export const connectionsPage = {
  path: '/gv8wwrnt',
  winClue: 'TODO: vihje parvekkeen paljuun.',
};
