const { PdfReader } = require('pdfreader');
const pdfFile = './public/Nytech SolaCold Connect Pitch Deck.pdf';
let count = 0;
new PdfReader().parseFileItems(pdfFile, (err, item) => {
  if (err) {
    console.error('ERR', err);
    return;
  }
  if (!item) {
    console.log('done');
    return;
  }
  if (item.text) return;
  count++;
  console.log('ITEM', count, JSON.stringify(item));
});
