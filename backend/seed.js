import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import Project from './models/Project.js';
import Skill from './models/Skill.js';
import Message from './models/Message.js';
import User from './models/User.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/portfolio';
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'adminpassword';

const seedData = async () => {
  try {
    console.log(`Connecting to MongoDB at: ${MONGO_URI}...`);
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB successfully.');

    // 1. Clear existing data
    console.log('Clearing database collections...');
    await Project.deleteMany({});
    await Skill.deleteMany({});
    await Message.deleteMany({});
    await User.deleteMany({});

    // 2. Seed Admin User
    console.log('Creating Admin User...');
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, salt);
    
    const adminUser = new User({
      username: ADMIN_USERNAME,
      password: hashedPassword
    });
    await adminUser.save();
    console.log(`Admin user created: username="${ADMIN_USERNAME}", password="${ADMIN_PASSWORD}"`);

    // 3. Seed Skills
    console.log('Creating Skills...');
    const skills = [
      // Frontend
      { name: 'HTML5', category: 'Frontend', level: 95, icon: 'FileCode' },
      { name: 'CSS3', category: 'Frontend', level: 90, icon: 'Palette' },
      { name: 'JavaScript', category: 'Frontend', level: 92, icon: 'Code2' },
      // Backend
      { name: 'C Language', category: 'Backend', level: 85, icon: 'Terminal' },
      { name: 'Java', category: 'Backend', level: 85, icon: 'Coffee' },
      // Databases
      { name: 'MongoDB', category: 'Database', level: 80, icon: 'Database' }
    ];
    await Skill.insertMany(skills);
    console.log(`Seeded ${skills.length} skills.`);

    // 4. Seed Projects
    console.log('Creating Projects...');
    const projects = [
      {
        title: 'Event Management System',
        description: 'A comprehensive system for organizing, scheduling, and managing events seamlessly.',
        longDescription: 'A robust event management system featuring user registration, booking scheduling, coordinator assignment, and attendee tracking. Designed to streamline administrative operations and provide an all-in-one hub for seamless event execution.',
        tags: ['Java', 'MongoDB', 'HTML', 'CSS', 'JavaScript'],
        githubLink: 'https://github.com/aparna-a/event-management-system',
        liveLink: 'https://aparna-a.github.io/event-management-system',
        image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&auto=format&fit=crop&q=60',
        featured: true,
        category: 'Fullstack',
        order: 1
      },
      {
        title: 'Touch Free Extension',
        description: 'A motion-based web navigation tool to interact with browsers without touching physical inputs.',
        longDescription: 'An innovative browser extension built to enhance web accessibility. Using computer vision and hand movement tracking via a standard webcam, it enables users to scroll, click, and navigate web pages completely touch-free.',
        tags: ['JavaScript', 'HTML', 'CSS'],
        githubLink: 'https://github.com/aparna-a/touch-free-extension',
        liveLink: 'https://aparna-a.github.io/touch-free-extension',
        image: 'https://images.unsplash.com/photo-1531747118685-ca8fa6e08806?w=800&auto=format&fit=crop&q=60',
        featured: true,
        category: 'Frontend',
        order: 2
      },
      {
        title: 'Smart Attend',
        description: 'An automated attendance tracking application using smart features to streamline attendance management.',
        longDescription: 'An automated attendance tracking platform designed to replace manual rosters. Includes quick attendance logging, statistical summaries, attendance reports, and notifications to help monitor academic participation.',
        tags: ['Java', 'HTML', 'CSS', 'JavaScript'],
        githubLink: 'https://github.com/aparna-a/smart-attend',
        liveLink: 'https://aparna-a.github.io/smart-attend',
        image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&auto=format&fit=crop&q=60',
        featured: true,
        category: 'Fullstack',
        order: 3
      },
      {
        title: 'E-Commerce Website',
        description: 'A modern online shopping platform featuring product catalogs, cart management, and checkout.',
        longDescription: 'A fully-functional online storefront supporting browsing inventory, category filters, real-time cart updates, and checkout flows. Built with a responsive and sleek design for desktop and mobile usability.',
        tags: ['JavaScript', 'HTML', 'CSS', 'MongoDB'],
        githubLink: 'https://github.com/aparna-a/ecommerce-website',
        liveLink: 'https://aparna-a.github.io/ecommerce-website',
        image: 'https://images.unsplash.com/photo-1472851294608-062f824d296e?w=800&auto=format&fit=crop&q=60',
        featured: true,
        category: 'Fullstack',
        order: 4
      }
    ];
    await Project.insertMany(projects);
    console.log(`Seeded ${projects.length} projects.`);

    // 5. Seed initial Message
    console.log('Creating initial contact message...');
    const message = new Message({
      name: 'Jane Doe',
      email: 'jane@example.com',
      subject: 'Collaborating on a project',
      message: 'Hello, I loved your portfolio projects! I have an opening for a Fullstack Developer and would love to chat details soon. Let me know when you are available.'
    });
    await message.save();
    console.log('Seeded initial message.');

    console.log('Seeding complete. Closing database connection.');
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
