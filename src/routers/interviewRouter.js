const InterviewRouter = require('express').Router();
const interviewController = require('../controllers/interviewController');

InterviewRouter.get('/', interviewController.getinterviewPage);
InterviewRouter.post('/inter/:id', interviewController.interviewController);
 module.exports = InterviewRouter;