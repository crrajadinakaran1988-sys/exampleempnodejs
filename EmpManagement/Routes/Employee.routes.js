const express = require('express');

const router = express.Router();

const controller = require('../Controllers/Employee.controller.js');
//const { router } = require('../app.js');

router.get('/', controller.showForm);

module.exports = router;

