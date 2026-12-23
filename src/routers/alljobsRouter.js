const applyRouter = require('express').Router();

const applyController = require('../controllers/applyjobsController');
applyRouter.get('/',applyController.getallJobs);
applyRouter.get('/apply/:jobId',applyController.showApplicantForm);
applyRouter.post('/apply/:jobId', applyController.applyJob);
module.exports = applyRouter;