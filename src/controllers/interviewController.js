
const Applicant = require('../model/applicants');
const Interview = require('../model/interviewmodel');

// Display Interview Page
const getinterviewPage = async (req, res) => {
    try {
        const applicants = await Applicant.find();
        const interviews = await Interview.find();

        res.render('interviews', {
            applicants,
            interviews
        });

    } catch (error) {
        console.error('Error fetching interviews:', error);
        res.status(500).send(error.message);
    }
};


// Schedule Interview
const interviewController = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            interviewDate,
            interviewTime,
            interviewMode
        } = req.body;

        const applicant = await Applicant.findById(id);

        if (!applicant) {
            return res.status(404).send('Applicant not found');
        }

        const interview = new Interview({

            applicantId: applicant._id,

            name: applicant.name,

            email: applicant.email,

            phone: applicant.phone,

            interviewDate,

            interviewTime,

            interviewMode,

            interviewStatus: 'Scheduled'
        });

        await interview.save();

        res.redirect('/interviews');

    } catch (error) {
        console.error('Error creating interview:', error);
        res.status(500).send(error.message);
    }
};


module.exports = {
    getinterviewPage,
    interviewController
};
