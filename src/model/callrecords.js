const mongoose = require('mongoose');

const callRecordSchema = new mongoose.Schema({
    applicantId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Applicant'
    },
    callStatus: {
        type: String,
        enum: ['Not Called', 'Answered', 'No Answer', 'Busy', 'Rejected']
    },
    callRemarks: {
        type: String
    },
    followUpDate: {
        type: Date
    }
});

module.exports = mongoose.model('CallRecord', callRecordSchema);