const express = require('express')
const multer = require('multer')
const { merge_pdfs } = require('./merge_pdf');
const upload = multer({ dest: 'uploads/' })
const path = require('path')
const send = require('send')
const app = express()
const port = 4000
app.use('/static', express.static(path.join(__dirname, 'public')));


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, "template/index.html"))
})


app.post('/merge', upload.array('pdfs', 2), async (req, res, next) => {
  // Check if files are uploaded
  if (!req.files || req.files.length < 2) {
    return res.status(400).send(`<script>alert('Please upload 2 PDF files.  Uploaded files:${req.files.length}'); window.history.back();</script>`);
  }
  if ( req.files.length > 2) {
    return res.status(400).send(`<script>alert('Please upload Only 2 PDF files.  Uploaded files:${req.files.length}'); window.history.back();</script>`);
  }

  //  merging the PDFs
  let name = await merge_pdfs(
    path.join(__dirname, req.files[0].path),
    path.join(__dirname, req.files[1].path)
  );

  res.redirect(`/static/${name}.pdf`);
});


app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})