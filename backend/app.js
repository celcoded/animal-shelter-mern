const express = require('express');
const errorMiddleware = require('./middlewares/errors');
const cookieParser = require('cookie-parser');
const fileUpload = require('express-fileupload');

const app = express();

app.use(express.json({limit: "50mb"}));
app.use(express.urlencoded({limit: "50mb", extended: true}));
app.use(fileUpload());
app.use(cookieParser());

const animals = require('./routes/animal');
const user = require('./routes/user');
const diseaseInjury = require('./routes/diseaseInjury');
const adoption = require('./routes/adoption');
const checkup = require('./routes/checkup');

app.use('/api/v1', animals);
app.use('/api/v1', user);
app.use('/api/v1', diseaseInjury);
app.use('/api/v1', adoption);
app.use('/api/v1', checkup);

app.use(errorMiddleware);

module.exports = app