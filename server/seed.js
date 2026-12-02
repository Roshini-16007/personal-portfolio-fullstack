import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Project from './src/models/Project.js';

dotenv.config();
const projects = [
  {
    title: 'Expense Tracker',
    description: 'A web application to record, update and organize expenses, and view spending totals by category.',
    tech: ['Python', 'Django', 'Django REST Framework', 'HTML', 'CSS', 'JavaScript'],
    github: '',
    live: '',
    featured: true
  },
  {
    title: 'AgriLink AI',
    description: 'A farmer-focused concept that compares market prices, estimates travel-adjusted profit and supports better market decisions.',
    tech: ['AI Concept', 'Python', 'Data Analysis', 'Agriculture'],
    github: '',
    live: '',
    featured: true
  },
  {
    title: 'Electricity Consumption Analyser',
    description: 'A planned web application to record electricity meter readings, analyse usage patterns and present consumption insights.',
    tech: ['Python', 'Flask', 'SQLite', 'Pandas', 'Chart.js'],
    github: '',
    live: '',
    featured: false
  }
];

try {
  await mongoose.connect(process.env.MONGODB_URI);
  await Project.deleteMany({});
  await Project.insertMany(projects);
  console.log('Sample projects added to MongoDB.');
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
