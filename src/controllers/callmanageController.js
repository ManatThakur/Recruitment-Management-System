const Applicant=require('../model/applicants');
const CallRecord=require('../model/callrecords');
const callsPage=async (req,res)=>{
    const applicants = await Applicant.find();
    res.render('callmanage',{
        applicants
    });
}
const updateCallStatus = async (req, res) => {
    try {
        const applicantId = req.params.id;

        const {
            callStatus,
            callRemarks,
            followUpDate
        } = req.body;

        // Save call history
        await CallRecord.create({
            applicantId,
            callStatus,
            callRemarks,
            followUpDate: followUpDate || null
        });

        // Update latest applicant details
        await Applicant.findByIdAndUpdate(applicantId, {
            callStatus,
            callRemarks,
            followUpDate: followUpDate || null
        });

        res.redirect('/calling');

    } catch (error) {
        console.error('Error updating call status:', error);
        res.status(500).send('Internal Server Error');
    }
};
module.exports={callsPage, updateCallStatus};