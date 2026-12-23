const callRouter = require('express').Router();
const callController = require('../controllers/callmanageController');

callRouter.get('/', callController.callsPage);
callRouter.post('/calls/:id', callController.updateCallStatus);
module.exports = callRouter;