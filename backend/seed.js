const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Job = require('./models/job');
const User = require('./models/User');

dotenv.config();

const jobs = [
    {
        title: "Frontend Developer",
        company: "TechNova Solutions",
        location: "Mumbai",
        salary: 800000,
        jobType: "Full-time",
        experience: "1-2 years",
        description: "We are looking for a skilled Frontend Developer proficient in React.js and modern CSS frameworks. You will be responsible for building responsive and interactive user interfaces."
    },
    {
        title: "Backend Engineer",
        company: "CloudScale Systems",
        location: "Bangalore",
        salary: 1200000,
        jobType: "Full-time",
        experience: "3-5 years",
        description: "Join our backend team to build scalable APIs using Node.js and MongoDB. Experience with system design and microservices is a plus."
    },
    {
        title: "UI/UX Designer",
        company: "Creative Pulse",
        location: "Remote",
        salary: 600000,
        jobType: "Part-time",
        experience: "Fresher",
        description: "Looking for a creative UI/UX designer to craft beautiful user experiences. Proficiency in Figma and Adobe XD required."
    },
    {
        title: "Full Stack Intern",
        company: "StartUp Hub",
        location: "Pune",
        salary: 20000,
        jobType: "Internship",
        experience: "Fresher",
        description: "Great opportunity for students to learn the full MERN stack. Work on real-world projects and gain hands-on experience."
    },
    {
        title: "Senior DevOps Engineer",
        company: "Global Securi-IT",
        location: "Hyderabad",
        salary: 2500000,
        jobType: "Full-time",
        experience: "5+ years",
        description: "Expert in AWS, Docker, and Kubernetes. Manage our production infrastructure and automate CI/CD pipelines."
    }
];

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB for seeding...");

        // Create a dummy recruiter if none exists
        let recruiter = await User.findOne({ role: 'employer' });
        if (!recruiter) {
            recruiter = await User.create({
                name: "John Recruiter",
                email: "recruiter@example.com",
                password: "password123", // In a real app, this should be hashed
                role: 'employer'
            });
            console.log("Dummy recruiter created.");
        }

        // Clear existing jobs
        await Job.deleteMany();
        console.log("Existing jobs cleared.");

        // Add recruiter ID to each job
        const jobsWithRecruiter = jobs.map(job => ({
            ...job,
            recruiter: recruiter._id
        }));

        await Job.insertMany(jobsWithRecruiter);
        console.log("Sample jobs seeded successfully!");

        process.exit();
    } catch (error) {
        console.error("Error seeding data:", error);
        process.exit(1);
    }
};

seedData();
