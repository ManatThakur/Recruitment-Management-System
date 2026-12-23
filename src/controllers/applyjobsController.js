const express=require('express');
const Job = require('../model/model1');
const Applicant = require('../model/applicants');
const getallJobs=async (req,res)=>{
       try {
            const jobs = await Job.find({ postingStatus: 'Published' }).sort({ createdAt: -1 });
            res.render('applyjobs', {
                jobs,
                saved: req.query.saved === '1'
            });
        } catch (error) {
            res.status(500).send(`Error loading jobs: ${error.message}`);
        }
}
const showApplicantForm = async (req, res) => {
    try {
        const job = await Job.findById(req.params.jobId);

        if (!job || job.postingStatus !== 'Published') {
            return res.status(404).send('Job not available');
        }

          res.render('applicantform', { job });

    } catch (error) {
        res.status(500).send('Error loading applicant form');
    }
};
async function applyJob(req, res) {
    try {
        
        const job = await Job.findById(req.params.jobId);

        if (!job || job.postingStatus !== 'Published') {
            return res.status(404).send('Job not available');
        }

        const applicant = new Applicant({

            name: req.body.name,
            email: req.body.email,
            phone: req.body.phone,
            qualification: req.body.qualification,
            skills: req.body.skills,
            experience: req.body.experience,
            resume: req.body.resume,

            // Link applicant to selected job
            jobId: job._id,
            jobTitle: job.title

        });

        await applicant.save();

        res.redirect('/applyjobs?saved=1');

    } catch (error) {
        console.log(error);
        res.status(500).send('Application submission failed');
    }
}

module.exports={getallJobs, applyJob,showApplicantForm};