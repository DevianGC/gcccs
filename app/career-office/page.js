'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './page.module.css';
import Button from '../components/Button/Button';
import Card from '../components/Card/Card';
import Input from '../components/Form/Input';
import TextArea from '../components/Form/TextArea';
import Select from '../components/Form/Select';
import { useAuth } from '../context/AuthContext';
import { getJobs, postJob, getGraduateProfiles, getApplicationsByJob } from '../services/database';

export default function CareerOfficeDashboard() {
  const { user, isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('postJob');
  
  // State for job posting form
  const [jobForm, setJobForm] = useState({
    title: '',
    company: '',
    location: '',
    type: 'Full-time',
    description: '',
    requirements: '',
    salary: '',
    deadline: '',
  });

  // State for job listings
  const [jobListings, setJobListings] = useState([]);
  
  // State for graduate profiles
  const [graduateProfiles, setGraduateProfiles] = useState([]);
  
  // State for applications
  const [applications, setApplications] = useState({});

  useEffect(() => {
    // Fetch data when component mounts
    const fetchData = async () => {
      try {
        // Fetch jobs
        const jobsData = await getJobs();
        if (jobsData) {
          setJobListings(jobsData);
          
          // Fetch applications for each job
          const applicationsMap = {};
          for (const job of jobsData) {
            const jobApplications = await getApplicationsByJob(job.id);
            if (jobApplications) {
              applicationsMap[job.id] = jobApplications;
            }
          }
          setApplications(applicationsMap);
        }
        
        // Fetch graduate profiles
        const profilesData = await getGraduateProfiles();
        if (profilesData) {
          setGraduateProfiles(profilesData);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // State for scheduled interviews
  const [interviews, setInterviews] = useState([
    {
      id: 1,
      graduate: 'John Doe',
      company: 'Tech Innovations',
      position: 'Frontend Developer',
      date: '2023-05-20',
      time: '10:00 AM',
      mode: 'Online',
      status: 'Scheduled',
    },
    {
      id: 2,
      graduate: 'Jane Smith',
      company: 'Analytics Co.',
      position: 'Data Analyst',
      date: '2023-05-22',
      time: '2:00 PM',
      mode: 'In-person',
      status: 'Scheduled',
    },
  ]);

  // Handle job form input changes
  const handleJobFormChange = (e) => {
    const { name, value } = e.target;
    setJobForm({
      ...jobForm,
      [name]: value,
    });
  };

  // Handle job form submission
  const handleJobSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const newJob = await postJob(jobForm);
      if (newJob) {
        setJobListings([newJob, ...jobListings]);
        setJobForm({
          title: '',
          company: '',
          location: '',
          type: 'Full-time',
          description: '',
          requirements: '',
          salary: '',
          deadline: '',
        });
        setActiveTab('manageListings');
      }
    } catch (error) {
      console.error('Error posting job:', error);
      alert('Failed to post job. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle interview scheduling
  const handleScheduleInterview = (graduateId, jobId) => {
    // This would connect to Firebase Firestore in a real implementation
    console.log(`Scheduling interview for graduate ${graduateId} for job ${jobId}`);
    alert('Interview scheduled successfully!');
  };

  if (loading) {
    return (
      <div className={styles.dashboardPage}>
        <div className={styles.container}>
          <div className={styles.loading}>Loading dashboard data...</div>
        </div>
      </div>
    );
  }

  // Check if user is authorized to access this page
  if (isAuthenticated && user?.role !== 'admin' && user?.role !== 'employer') {
    return (
      <div className={styles.dashboardPage}>
        <div className={styles.container}>
          <div className={styles.unauthorized}>
            <h2>Unauthorized Access</h2>
            <p>You do not have permission to view this page.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.dashboardPage}>
      <div className={styles.container}>
        <h1 className={styles.pageTitle}>Career Office Dashboard</h1>

        {/* Dashboard Tabs */}
        <div className={styles.tabs}>
          <button 
            className={`${styles.tabButton} ${activeTab === 'postJob' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('postJob')}
          >
            Post Job
          </button>
          <button 
            className={`${styles.tabButton} ${activeTab === 'manageListings' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('manageListings')}
          >
            Manage Listings ({jobListings.length})
          </button>
          <button 
            className={`${styles.tabButton} ${activeTab === 'graduateProfiles' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('graduateProfiles')}
          >
            Graduate Profiles ({graduateProfiles.length})
          </button>
          <button 
            className={`${styles.tabButton} ${activeTab === 'interviews' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('interviews')}
          >
            Interviews
          </button>
        </div>

        {/* Post Job Tab */}
        {activeTab === 'postJob' && (
          <section className={styles.tabContent}>
            <h2 className={styles.sectionTitle}>Post a New Job</h2>
            <form className={styles.jobForm} onSubmit={handleJobSubmit}>
              <div className={styles.formGrid}>
                <Input
                  label="Job Title"
                  name="title"
                  value={jobForm.title}
                  onChange={handleJobFormChange}
                  required
                />
                <Input
                  label="Company"
                  name="company"
                  value={jobForm.company}
                  onChange={handleJobFormChange}
                  required
                />
                <Input
                  label="Location"
                  name="location"
                  value={jobForm.location}
                  onChange={handleJobFormChange}
                  required
                />
                <Select
                  label="Job Type"
                  name="type"
                  value={jobForm.type}
                  onChange={handleJobFormChange}
                  options={[
                    { value: 'Full-time', label: 'Full-time' },
                    { value: 'Part-time', label: 'Part-time' },
                    { value: 'Contract', label: 'Contract' },
                    { value: 'Internship', label: 'Internship' },
                  ]}
                  required
                />
                <TextArea
                  label="Job Description"
                  name="description"
                  value={jobForm.description}
                  onChange={handleJobFormChange}
                  required
                  className={styles.fullWidth}
                />
                <TextArea
                  label="Requirements"
                  name="requirements"
                  value={jobForm.requirements}
                  onChange={handleJobFormChange}
                  required
                  className={styles.fullWidth}
                />
                <Input
                  label="Salary Range"
                  name="salary"
                  value={jobForm.salary}
                  onChange={handleJobFormChange}
                  placeholder="e.g. ₱25,000 - ₱35,000"
                />
                <Input
                  label="Application Deadline"
                  name="deadline"
                  type="date"
                  value={jobForm.deadline}
                  onChange={handleJobFormChange}
                  required
                />
              </div>
              <div className={styles.formActions}>
                <Button type="submit">Post Job</Button>
                <Button type="button" variant="secondary" onClick={() => setJobForm({
                  title: '',
                  company: '',
                  location: '',
                  type: 'Full-time',
                  description: '',
                  requirements: '',
                  salary: '',
                  deadline: '',
                })}>Clear Form</Button>
              </div>
            </form>
          </section>
        )}

        {/* Manage Listings Tab */}
        {activeTab === 'manageListings' && (
          <section className={styles.tabContent}>
            <h2 className={styles.sectionTitle}>Manage Job Listings</h2>
            <div className={styles.jobListingsHeader}>
              <div className={styles.jobListingsSearch}>
                <Input
                  placeholder="Search job listings..."
                  name="searchJobs"
                />
              </div>
              <div className={styles.jobListingsFilter}>
                <Select
                  name="filterStatus"
                  options={[
                    { value: 'all', label: 'All Status' },
                    { value: 'active', label: 'Active' },
                    { value: 'closed', label: 'Closed' },
                  ]}
                  defaultValue="all"
                />
              </div>
            </div>
            <div className={styles.jobListingsTable}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Job Title</th>
                    <th>Company</th>
                    <th>Location</th>
                    <th>Type</th>
                    <th>Posted</th>
                    <th>Applicants</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {jobListings.length > 0 ? (
                    jobListings.map((job) => (
                      <tr key={job.id}>
                        <td>{job.title}</td>
                        <td>{job.company}</td>
                        <td>{job.location}</td>
                        <td>{job.type}</td>
                        <td>{job.postedDate}</td>
                        <td>{applications[job.id]?.length || 0}</td>
                        <td>
                          <span className={`${styles.statusBadge} ${styles[job.status.toLowerCase()]}`}>
                            {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                          </span>
                        </td>
                        <td>
                          <div className={styles.tableActions}>
                            <Button variant="tertiary" size="small">Edit</Button>
                            <Button variant="tertiary" size="small">View</Button>
                            <Button 
                              variant="tertiary" 
                              size="small" 
                              className={styles.deleteButton}
                            >
                              {job.status === 'active' ? 'Close' : 'Reopen'}
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className={styles.noData}>No job listings found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Graduate Profiles Tab */}
        {activeTab === 'graduateProfiles' && (
          <section className={styles.tabContent}>
            <h2 className={styles.sectionTitle}>Graduate Profiles</h2>
            <div className={styles.graduateSearch}>
              <Input
                placeholder="Search graduates by name, skills, or course..."
                name="searchGraduates"
              />
            </div>
            <div className={styles.graduateProfiles}>
              {graduateProfiles.length > 0 ? (
                graduateProfiles.map((graduate) => (
                  <Card 
                    key={graduate.id} 
                    title={`${graduate.firstName} ${graduate.lastName}`}
                    subtitle={`${graduate.education}, ${graduate.graduationYear}`}
                    variant="portfolio"
                  >
                    <div className={styles.graduateProfile}>
                      <div className={styles.graduateSkills}>
                        {graduate.skills && graduate.skills.map((skill, index) => (
                          <span key={index} className={styles.skillTag}>{skill}</span>
                        ))}
                      </div>
                      <div className={styles.graduateDocuments}>
                        {graduate.resumeUrl && (
                          <span className={styles.documentBadge}>Resume</span>
                        )}
                        {graduate.portfolioUrl && (
                          <span className={styles.documentBadge}>Portfolio</span>
                        )}
                      </div>
                    <div className={styles.graduateActions}>
                      <Button size="small">View Profile</Button>
                      <Button 
                        size="small" 
                        variant="secondary"
                        onClick={() => handleScheduleInterview(graduate.id, null)}
                      >
                        Schedule Interview
                      </Button>
                    </div>
                  </div>
                </Card>
                ))
              ) : (
                <div className={styles.noData}>No graduate profiles found</div>
              )}
            </div>
          </section>
        )}

        {/* Interviews Tab */}
        {activeTab === 'interviews' && (
          <section className={styles.tabContent}>
            <h2 className={styles.sectionTitle}>Scheduled Interviews</h2>
            <div className={styles.interviewsHeader}>
              <Button>Schedule New Interview</Button>
            </div>
            <div className={styles.interviewsTable}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Graduate</th>
                    <th>Company</th>
                    <th>Position</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Mode</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {interviews.map((interview) => (
                    <tr key={interview.id}>
                      <td>{interview.graduate}</td>
                      <td>{interview.company}</td>
                      <td>{interview.position}</td>
                      <td>{interview.date}</td>
                      <td>{interview.time}</td>
                      <td>{interview.mode}</td>
                      <td>
                        <span className={`${styles.statusBadge} ${styles[interview.status.toLowerCase()]}`}>
                          {interview.status}
                        </span>
                      </td>
                      <td>
                        <div className={styles.tableActions}>
                          <button className={styles.actionButton} title="Edit">
                            Edit
                          </button>
                          <button className={styles.actionButton} title="Cancel">
                            Cancel
                          </button>
                          <button className={styles.actionButton} title="Complete">
                            Complete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}