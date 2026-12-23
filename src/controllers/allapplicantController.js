const Applicant = require('../model/applicants');

const getAllApplicants = async (req, res) => {
    try {
        const applicants = await Applicant.find();
        res.render('allaplicants', { applicants });
    } catch (error) {
        console.error('Error fetching applicants:', error);
        res.status(500).send('Internal Server Error');
    }
};

module.exports = {
    getAllApplicants
};