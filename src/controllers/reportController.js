const Applicant = require('../model/applicants');
 const Interview = require('../model/interviewmodel');
 
 const getReportPage = async (req, res) => {
     try {
         const applicants = await Applicant.find().sort({ createdAt: -1 });
         const interviews = await Interview.find().sort({ createdAt: -1 });
 
         res.render('report', {
             applicants,
             interviews
         });
     } catch (error) {
         console.error('Error fetching data:', error);
         res.status(500).send('Internal Server Error');
     }
 };
 
 module.exports = {
     getReportPage
 };