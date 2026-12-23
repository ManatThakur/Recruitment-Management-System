const ReportRouter = require('express').Router();
const reportController = require('../controllers/reportController');

ReportRouter.get('/', reportController.getReportPage);
module.exports = ReportRouter;