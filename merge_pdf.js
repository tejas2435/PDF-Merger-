const PDFMerger = require('pdf-merger-js').default;


var merger = new PDFMerger();
const merge_pdfs = async (p1,p2) => {
  await merger.add(p1);  
  await merger.add(p2); // merge 
  let name = new Date().getTime();
  await merger.save(`public/${name}.pdf`); //save under given name and reset the internal document
  return name;
};


module.exports = { merge_pdfs };


