const mongoose = require('mongoose');
const interviewSchema = new mongoose.Schema({
    applicantId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Applicant'
    },
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    interviewDate: {
        type: Date,
        required: true,
        default: null
    },
    interviewTime: {
        type: String,
        required: true,
        default: null
    },
    interviewMode: {
        type: String,
        enum: ['In-Person', 'Video Call', 'Phone Call'],
        required: true,
        default:null
    },
    interviewStatus: {
        type: String,
        enum: ['Scheduled', 'Completed', 'Cancelled'],
        default: 'Scheduled'
    },
});
const Interview = mongoose.model('Interview', interviewSchema);
module.exports = Interview;