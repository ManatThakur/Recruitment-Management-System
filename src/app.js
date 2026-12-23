const express=require('express');
const path=require('path');
const indexRouter=require('./routers/indexRouter');
const jobsRouter=require('./routers/jobsRouter');
const alljobsRouter=require('./routers/alljobsRouter');
const allapplicantRouter=require('./routers/allapplicantRouter');
const callRouter=require('./routers/callmanagerouter');
const interviewRouter=require('./routers/interviewRouter');
const reportRouter=require('./routers/reportRouter');
const connectDB=require('./database/db');
const app=express();
app.set('view engine', 'ejs');
app.set("views", path.join(__dirname, 'public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error('Error connecting to the database:', error);
        res.status(503).send('Database temporarily unavailable');
    }
});
app.use('/job_management', jobsRouter);
app.use('/report', reportRouter);
app.use('/interviews', interviewRouter);
app.use('/applyjobs', alljobsRouter);
app.use('/calling', callRouter);
app.use('/applicants', allapplicantRouter);
app.use(express.static(path.join(__dirname, 'public')));
app.use('/',indexRouter);
module.exports=app;
