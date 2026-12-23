const mongoose=require('mongoose');
const applicantSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:true
    },
    qualification:{
        type:String,
        required:true
    },
    skills:{
        type:String,
        required:true
    },
    jobId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Job',
        required: true
    },
    jobTitle:{
        type:String,
        required:true
    },
    callStatus:{
        type:String,
        default:'Not Contacted'
    },
    callRemarks:{
        type:String,
        default:null
    },
    followUpDate:{
        type:Date
,        default:null
    }
})
const Applicant=mongoose.model('Applicant',applicantSchema);
module.exports=Applicant;