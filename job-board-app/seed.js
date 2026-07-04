const mongoose = require('mongoose');
const Job = require('./model/Job'); 

const jobsData = [
    // Global & Premium Jobs
    { title: "Petroleum Engineer", company: "Aramco", location: "Dhahran, Saudi", jobType: "Full-time", salary: "$150k - $200k", description: "Lead drilling operations for Aramco." },
    { title: "Cloud Architect", company: "Etisalat", location: "Dubai, UAE", jobType: "Full-time", salary: "AED 30k - 45k/mo", description: "Design telecom infrastructure." },
    { title: "Energy Analyst", company: "QatarEnergy", location: "Doha, Qatar", jobType: "Full-time", salary: "QAR 25k - 35k/mo", description: "Optimize natural gas production." },
    { title: "AI Research Scientist", company: "OpenAI", location: "San Francisco, USA", jobType: "Full-time", salary: "$250k - $300k", description: "Working on LLMs and future AI models." },
    { title: "Software Engineer", company: "Google", location: "London, UK", jobType: "Full-time", salary: "£90k - £120k", description: "Building search algorithms in London." },
    { title: "Finance Manager", company: "HSBC", location: "London, UK", jobType: "Full-time", salary: "£80k - £100k", description: "Global financial auditing." },
    
    // Core Technical Jobs
    { title: "Frontend Developer", company: "Google", location: "Remote", jobType: "Full-time", salary: "$120k - $140k", description: "Looking for a ReactJS expert." },
    { title: "Backend Developer", company: "Microsoft", location: "Bangalore", jobType: "Full-time", salary: "₹18 LPA - ₹24 LPA", description: "Node.js and MongoDB specialist needed." },
    { title: "UI/UX Designer", company: "Apple", location: "Hyderabad", jobType: "Full-time", salary: "₹15 LPA - ₹20 LPA", description: "Create stunning layouts and prototypes." },
    { title: "Data Analyst", company: "Amazon", location: "Pune", jobType: "Full-time", salary: "₹12 LPA - ₹15 LPA", description: "Translate metrics into dashboards using SQL." },
    { title: "DevOps Engineer", company: "Netflix", location: "Remote", jobType: "Full-time", salary: "$150k - $180k", description: "Automate delivery pipelines on AWS." },
    { title: "Product Manager", company: "Meta", location: "Delhi", jobType: "Full-time", salary: "₹25 LPA - ₹30 LPA", description: "Lead product roadmaps." },
    { title: "HR Manager", company: "TCS", location: "Mumbai", jobType: "Full-time", salary: "₹8 LPA - ₹12 LPA", description: "Manage recruitment." },
    { title: "Digital Marketer", company: "HubSpot", location: "Remote", jobType: "Full-time", salary: "$80k - $95k", description: "Lead SEO and digital strategies." },
    { title: "Graphic Designer", company: "Adobe", location: "Bangalore", jobType: "Full-time", salary: "₹10 LPA - ₹14 LPA", description: "Expert in Illustrator." },
    { title: "Cybersecurity Expert", company: "IBM", location: "Chennai", jobType: "Full-time", salary: "₹20 LPA - ₹28 LPA", description: "Network security testing." },
    { title: "Cloud Architect", company: "Oracle", location: "Remote", jobType: "Full-time", salary: "$130k - $160k", description: "Design cloud infrastructure." },
    { title: "Financial Analyst", company: "JPMorgan", location: "Mumbai", jobType: "Full-time", salary: "₹14 LPA - ₹18 LPA", description: "Analyze investment portfolios." },
    { title: "React Native Dev", company: "Shopify", location: "Remote", jobType: "Full-time", salary: "$100k - $130k", description: "Build cross-platform mobile apps." },
    { title: "Content Writer", company: "Medium", location: "Remote", jobType: "Part-time", salary: "$40k - $60k", description: "Write tech articles." },
    { title: "Sales Executive", company: "Salesforce", location: "Bangalore", jobType: "Full-time", salary: "₹9 LPA - ₹13 LPA", description: "Drive B2B sales." },
    { title: "Java Developer", company: "Infosys", location: "Pune", jobType: "Full-time", salary: "₹7 LPA - ₹11 LPA", description: "Spring Boot development." },
    { title: "Python Developer", company: "Spotify", location: "Remote", jobType: "Full-time", salary: "$110k - $140k", description: "Develop backend algorithms." },
    { title: "System Admin", company: "Cisco", location: "Gurgaon", jobType: "Full-time", salary: "₹10 LPA - ₹15 LPA", description: "Maintain IT infrastructure." },
    { title: "QA Tester", company: "Wipro", location: "Bangalore", jobType: "Contract", salary: "₹6 LPA - ₹9 LPA", description: "Software testing." },
    { title: "Technical Support", company: "Zoho", location: "Remote", jobType: "Full-time", salary: "₹5 LPA - ₹8 LPA", description: "Resolve customer queries." }
];

mongoose.connect('mongodb://127.0.0.1:27017/job-board')
    .then(async () => {
        console.log("Database Connected for Fresh Seeding...");
        await Job.deleteMany({});
        await Job.insertMany(jobsData);
        console.log("All Jobs with REAL SALARIES Added Successfully!");
        mongoose.connection.close();
    })
    .catch(err => console.error("Error seeding data:", err));