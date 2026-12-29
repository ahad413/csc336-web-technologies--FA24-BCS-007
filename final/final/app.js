require('dotenv').config();
const path = require('path');
const express = require('express');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));
app.get('/favicon.ico', (req, res) => res.sendStatus(204));
app.use('/', require('./routes/shop'));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`http://localhost:${port}`));
