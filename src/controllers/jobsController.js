const Job = require('../model/model1');

const getJobsPage = async (req, res) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 });
        res.render('jobs', {
            jobs,
            saved: req.query.saved === '1'
        });
    } catch (error) {
        res.status(500).send(`Error loading jobs: ${error.message}`);
    }
};

const jobApplied = async (req, res) => {
    try {
        const job = new Job({
            title: req.body.title,
            location: req.body.location,
            description: req.body.description,
            responsibilities: req.body.responsibilities,
            skills: Array.isArray(req.body.skills)
                ? req.body.skills
                : req.body.skills
                    ?.split(',')
                    .map(skill => skill.trim())
                    .filter(Boolean) || [],
            qualifications: req.body.qualifications,
            experience: req.body.experience,
            employmentType: req.body.employmentType,
            salary: req.body.salary,
            indeedLink: req.body.indeedLink,
            postingStatus: req.body.postingStatus
        });

        const savedJob = await job.save();

        if (req.is('application/json')) {
            return res.status(201).json({
                message: 'Job added successfully',
                job: savedJob
            });
        }

        res.redirect('/job_management?saved=1');
    } catch (error) {
        if (req.is('application/json')) {
            return res.status(400).json({
                message: 'Error adding job',
                error: error.message
            });
        }

        res.status(400).type('text').send(`Error adding job: ${error.message}`);
    }
};

module.exports = { getJobsPage, jobApplied };