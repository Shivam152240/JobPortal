require('dotenv').config();
const express = require("express");
const app = express();
const connectDB = require("./config/db");
const jobRoutes = require('./routes/jobRoutes');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const applicationRoutes = require('./routes/applicationRoutes');
const userRoutes = require('./routes/userRoutes');
const path = require('path');

connectDB();
const _dirname = path.resolve();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));


app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/users', userRoutes);



app.use(express.static(path.join(_dirname, "/frontend/dist")))
app.get(/.*/, (_, res)=>{
    res.sendFile(path.resolve(_dirname, "frontend", "dist", "index.html"))
})

 app.listen(5000, ()=>{
    console.log("server is running on port 5000");
 });
  