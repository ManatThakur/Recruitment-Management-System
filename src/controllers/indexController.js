const express=require('express');
const Job = require('../model/model1');
const Applicant = require('../model/applicants');
const Interview = require('../model/interviewmodel');
const getIndex=async (req,res)=>{
       try {
            const jobs = await Job.find().sort({ createdAt: -1 });
            const applicants = await Applicant.find().sort({ createdAt: -1 });
            const interviews = await Interview.find().sort({ createdAt: -1 });

            res.render('page1', {
                jobs,
                applicants,
                interviews,
                saved: req.query.saved === '1'
            });
        } catch (error) {
            res.status(500).send(`Error loading jobs: ${error.message}`);
        }
}
module.exports={getIndex};