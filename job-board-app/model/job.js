const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    title: { type: String, required: true },
    company: { type: String, required: true },
    location: { type: String, required: true },
    jobType: { type: String, default: 'Full-time' }, // 'type' ko 'jobType' kar diya
    salary: { type: String, default: 'Competitive' }, // Naya salary field add ho gaya
    description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);