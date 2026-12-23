const applicantRouter = require('express').Router();

const applicantController = require('../controllers/allapplicantController');
applicantRouter.get('/', applicantController.getAllApplicants);
module.exports = applicantRouter;