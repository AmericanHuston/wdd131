import express from 'express';
const app = express();
const port = 3000;

app.use(express.static('profiles'));
app.listen(port, () => console.log(`Example app listening on port ${port}!`))