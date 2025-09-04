'use client';

// This file contains placeholder functions for database integration
// In a real application, these would connect to Firebase or another database

// Mock data for jobs
const mockJobs = [
  {
    id: '1',
    title: 'Frontend Developer',
    company: 'Tech Solutions Inc.',
    location: 'Olongapo City',
    type: 'Full-time',
    description: 'We are looking for a skilled Frontend Developer proficient in React.js to join our team.',
    requirements: 'React.js, JavaScript, HTML, CSS, 2+ years experience',
    salary: '₱30,000 - ₱45,000',
    postedDate: '2023-06-15',
    deadline: '2023-07-15',
    status: 'active'
  },
  {
    id: '2',
    title: 'Backend Developer',
    company: 'DataSys Philippines',
    location: 'Remote',
    type: 'Full-time',
    description: 'Join our backend team to develop robust APIs and server-side applications.',
    requirements: 'Node.js, Express, MongoDB, 1+ years experience',
    salary: '₱35,000 - ₱50,000',
    postedDate: '2023-06-10',
    deadline: '2023-07-10',
    status: 'active'
  },
  {
    id: '3',
    title: 'UI/UX Designer',
    company: 'Creative Solutions',
    location: 'Olongapo City',
    type: 'Part-time',
    description: 'Design user interfaces for web and mobile applications with focus on user experience.',
    requirements: 'Figma, Adobe XD, UI/UX principles',
    salary: '₱20,000 - ₱30,000',
    postedDate: '2023-06-05',
    deadline: '2023-07-05',
    status: 'active'
  },
];

// Mock data for graduate profiles
const mockGraduateProfiles = [
  {
    id: '1',
    firstName: 'Juan',
    lastName: 'Dela Cruz',
    email: 'juan.delacruz@example.com',
    phone: '09123456789',
    address: 'Olongapo City',
    education: 'BS Computer Science, Gordon College',
    graduationYear: '2023',
    skills: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
    experience: [
      {
        title: 'Web Developer Intern',
        company: 'Local Tech Company',
        duration: 'Jan 2023 - May 2023',
        description: 'Developed and maintained company website using React.js'
      }
    ],
    resumeUrl: '/uploads/resume-juan.pdf',
    portfolioUrl: 'https://juandelacruz.portfolio.com',
    bio: 'Recent CS graduate with a passion for web development and problem-solving.'
  },
  {
    id: '2',
    firstName: 'Maria',
    lastName: 'Santos',
    email: 'maria.santos@example.com',
    phone: '09187654321',
    address: 'Subic Bay',
    education: 'BS Information Technology, Gordon College',
    graduationYear: '2023',
    skills: ['Python', 'Django', 'SQL', 'Data Analysis'],
    experience: [
      {
        title: 'Data Analyst Intern',
        company: 'Data Solutions Corp',
        duration: 'Feb 2023 - May 2023',
        description: 'Analyzed customer data and created reports using Python and SQL'
      }
    ],
    resumeUrl: '/uploads/resume-maria.pdf',
    portfolioUrl: 'https://mariasantos.portfolio.com',
    bio: 'IT graduate with strong analytical skills and interest in data science.'
  },
];

// Mock data for applications
const mockApplications = [
  {
    id: '1',
    jobId: '1',
    graduateId: '1',
    status: 'applied',
    appliedDate: '2023-06-20',
    notes: 'Interested in this position because it aligns with my skills in React development.'
  },
  {
    id: '2',
    jobId: '3',
    graduateId: '1',
    status: 'interview',
    appliedDate: '2023-06-18',
    interviewDate: '2023-06-25',
    notes: 'Have some UI/UX experience from personal projects.'
  },
];

// Mock data for events
const mockEvents = [
  {
    id: '1',
    title: 'Web Development Workshop',
    type: 'training',
    date: '2023-07-15',
    time: '9:00 AM - 4:00 PM',
    location: 'Gordon College Computer Laboratory',
    description: 'Learn modern web development techniques with React and Node.js.',
    speaker: 'John Smith, Senior Developer at Tech Solutions',
    capacity: 30,
    registeredCount: 15
  },
  {
    id: '2',
    title: 'Annual IT Career Fair',
    type: 'career',
    date: '2023-07-20',
    time: '10:00 AM - 3:00 PM',
    location: 'Gordon College Gymnasium',
    description: 'Connect with top IT companies in the region looking to hire fresh graduates.',
    companies: ['Tech Solutions Inc.', 'DataSys Philippines', 'Creative Solutions', 'Global IT Services'],
    capacity: 200,
    registeredCount: 120
  },
  {
    id: '3',
    title: 'On-the-Job Training Program',
    type: 'ojt',
    date: '2023-08-01',
    time: 'Flexible',
    location: 'Various Partner Companies',
    description: 'Three-month OJT program with partner companies for graduating students.',
    coordinator: 'Prof. Maria Garcia, OJT Coordinator',
    capacity: 50,
    registeredCount: 30,
    duration: '3 months'
  },
];

// Get all jobs
export const getJobs = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockJobs;
};

// Get job by ID
export const getJobById = async (id) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockJobs.find(job => job.id === id) || null;
};

// Post a new job
export const postJob = async (jobData) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  // Generate a new ID (in a real app, the database would do this)
  const newId = (mockJobs.length + 1).toString();
  
  // Create the new job with current date
  const newJob = {
    id: newId,
    ...jobData,
    postedDate: new Date().toISOString().split('T')[0],
    status: 'active'
  };
  
  // In a real app, this would be saved to the database
  // For this mock, we'll just return the new job
  return newJob;
};

// Update a job
export const updateJob = async (id, jobData) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 700));
  
  // In a real app, this would update the database
  // For this mock, we'll just return the updated job data
  return {
    id,
    ...jobData
  };
};

// Get all graduate profiles
export const getGraduateProfiles = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 600));
  return mockGraduateProfiles;
};

// Get graduate profile by ID
export const getGraduateProfileById = async (id) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockGraduateProfiles.find(profile => profile.id === id) || null;
};

// Update graduate profile
export const updateGraduateProfile = async (id, profileData) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  // In a real app, this would update the database
  // For this mock, we'll just return the updated profile data
  return {
    id,
    ...profileData
  };
};

// Get applications for a graduate
export const getApplicationsByGraduate = async (graduateId) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Filter applications by graduate ID
  const applications = mockApplications.filter(app => app.graduateId === graduateId);
  
  // Enhance applications with job details
  return applications.map(app => {
    const job = mockJobs.find(job => job.id === app.jobId);
    return {
      ...app,
      job
    };
  });
};

// Get applications for a job
export const getApplicationsByJob = async (jobId) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Filter applications by job ID
  const applications = mockApplications.filter(app => app.jobId === jobId);
  
  // Enhance applications with graduate details
  return applications.map(app => {
    const graduate = mockGraduateProfiles.find(profile => profile.id === app.graduateId);
    return {
      ...app,
      graduate
    };
  });
};

// Submit a job application
export const submitApplication = async (applicationData) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  // Generate a new ID (in a real app, the database would do this)
  const newId = (mockApplications.length + 1).toString();
  
  // Create the new application with current date
  const newApplication = {
    id: newId,
    ...applicationData,
    status: 'applied',
    appliedDate: new Date().toISOString().split('T')[0]
  };
  
  // In a real app, this would be saved to the database
  // For this mock, we'll just return the new application
  return newApplication;
};

// Update application status
export const updateApplicationStatus = async (id, status, notes) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 600));
  
  // In a real app, this would update the database
  // For this mock, we'll just return the updated status
  return {
    id,
    status,
    notes,
    updatedDate: new Date().toISOString().split('T')[0]
  };
};

// Get all events
export const getEvents = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 400));
  return mockEvents;
};

// Get events by type
export const getEventsByType = async (type) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockEvents.filter(event => event.type === type);
};

// Get event by ID
export const getEventById = async (id) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 200));
  return mockEvents.find(event => event.id === id) || null;
};

// Register for an event
export const registerForEvent = async (eventId, graduateId) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 700));
  
  // In a real app, this would update the database
  // For this mock, we'll just return a success message
  return {
    success: true,
    message: 'Successfully registered for the event',
    eventId,
    graduateId,
    registrationDate: new Date().toISOString().split('T')[0]
  };
};