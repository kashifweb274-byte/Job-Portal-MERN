const express = require('express');
const router = express.Router();
const Job = require('../model/Job'); 
const authMiddleware = require('../middleware/authMiddleware'); 

// 1. GET: All Jobs & Search Logic (Home Page ke liye)
router.get('/', async (req, res) => {
    try {
        const { search } = req.query;
        let query = {};

        if (search) {
            query = {
                $or: [
                    { title: { $regex: search, $options: 'i' } },
                    { company: { $regex: search, $options: 'i' } }
                ]
            };
        }

        const jobs = await Job.find(query);
        res.json(jobs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 2. GET: Specific single job by ID (Apply Now button ke liye NAYA ROUTE)
router.get('/:id', async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        
        if (!job) {
            return res.status(404).json({ message: "Job not found" });
        }
        
        res.json(job);
    } catch (err) {
        res.status(500).json({ message: "Error fetching job details" });
    }
});

// 3. POST: Naya Job Create karne ka logic (Sirf Admin kar sakta hai)
router.post('/', authMiddleware, async (req, res) => {
    try {
        const newJob = new Job(req.body);
        const savedJob = await newJob.save();
        res.status(201).json({ message: "Job created successfully", job: savedJob });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 4. DELETE: Specific Job delete karne ka logic (Sirf Admin kar sakta hai)
router.delete('/:id', authMiddleware, async (req, res) => {
    try {
        const deletedJob = await Job.findByIdAndDelete(req.params.id);
        
        if (!deletedJob) {
            return res.status(404).json({ message: "Job not found" });
        }
        
        res.json({ message: "Job deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;