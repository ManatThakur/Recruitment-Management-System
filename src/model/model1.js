
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({

    // Job Title
    title: {
        type: String,
        required: true,
        trim: true
    },

    // Job Location
    location: {
        type: String,
        required: true,
        trim: true
    },

    // Job Description
    description: {
        type: String,
        required: true
    },

    // Job Responsibilities
    responsibilities: {
        type: String,
        default: ""
    },

    // Required Skills
    skills: {
        type: [String],
        default: []
    },

    // Qualifications
    qualifications: {
        type: String,
        default: ""
    },

    // Experience
    experience: {
        type: String,
        enum: [
            "Fresher",
            "0-1 Years",
            "1-3 Years",
            "3-5 Years",
            "5+ Years"
        ],
        default: "Fresher"
    },

    // Employment Type
    employmentType: {
        type: String,
        enum: [
            "Internship",
            "Full-time",
            "Part-time",
            "Contract"
        ],
        default: "Internship"
    },

    // Salary or Stipend
    salary: {
        type: String,
        default: ""
    },

    // Indeed Job Link
    indeedLink: {
        type: String,
        default: ""
    },

    // Posting Status
    postingStatus: {
        type: String,
        enum: [
            "Draft",
            "Published",
            "Closed"
        ],
        default: "Draft"
    }

}, {
    timestamps: true
});

const Job = mongoose.model("Job", jobSchema);

module.exports = Job;
