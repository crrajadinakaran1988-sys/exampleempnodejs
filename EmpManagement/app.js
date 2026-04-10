const express =require('express');
const path = require('path');
const app = express();

const routes = require('./Routes/Employee.routes');

app.use(express.json());
app.use(express.static('public'))

app.set('view engine', 'pug');
app.set('Views', path.join(__dirname, './Views'));

app.use('/', routes);

module.exports = app;
