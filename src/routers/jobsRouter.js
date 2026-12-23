const express = require('express');
const jobsRouter=express.Router();
const jobsController=require('../controllers/jobsController');
jobsRouter.get('/', jobsController.getJobsPage);
jobsRouter.post('/', jobsController.jobApplied);
module.exports=jobsRouter;