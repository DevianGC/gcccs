'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './page.module.css';
import Button from '../components/Button/Button';
import Card from '../components/Card/Card';
import { useAuth } from '../context/AuthContext';
import { getGraduateProfileById, getApplicationsByGraduate } from '../services/database';

export default function GraduateDashboard() {
  const { user, isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    // Fetch graduate profile and applications when component mounts
    const fetchData = async () => {
      if (isAuthenticated && user?.id) {
        try {
          // Fetch graduate profile
          const profileData = await getGraduateProfileById(user.id);
          if (profileData) {
            setProfile(profileData);
          }

          // Fetch applications
          const applicationsData = await getApplicationsByGraduate(user.id);
          if (applicationsData) {
            setApplications(applicationsData);
          }
        } catch (error) {
          console.error('Error fetching data:', error);
        }
      } else {
        // Use mock data for demonstration if not authenticated
        setProfile({
          firstName: 'John',
          lastName: 'Doe',
          education: 'BS Computer Science',
          graduationYear: '2023',
          email: 'john.doe@example.com',
          phone: '+1234567890',
          skills: ['JavaScript', 'React', 'Node.js', 'Python', 'SQL'],
          bio: 'Recent Computer Science graduate with a passion for web development and data science.',
        });

        setApplications([
          {
            id: '1',
            job: {
              company: 'Tech Solutions Inc.',
              title: 'Junior Web Developer',
            },
            appliedDate: '2023-05-15',
            status: 'interview',
          },
          {
            id: '2',
            job: {
              company: 'Data Insights Co.',
              title: 'Data Analyst',
            },
            appliedDate: '2023-05-10',
            status: 'applied',
          },
          {
            id: '3',
            job: {
              company: 'Software Innovations',
              title: 'Software Engineer',
            },
            appliedDate: '2023-05-05',
            status: 'review',
          },
        ]);
      }
      setLoading(false);
    };

    fetchData();
  }, [isAuthenticated, user]);

  // Placeholder for career tips
  const careerTips = [
    {
      id: 1,
      title: 'Optimize Your LinkedIn Profile',
      content: 'Make sure your LinkedIn profile is complete with a professional photo, detailed work experience, and skills.',
    },
    {
      id: 2,
      title: 'Prepare for Technical Interviews',
      content: 'Practice coding challenges on platforms like LeetCode and HackerRank to prepare for technical interviews.',
    },
    {
      id: 3,
      title: 'Build a Portfolio',
      content: 'Create a personal portfolio website to showcase your projects and skills to potential employers.',
    },
  ];

  // Placeholder function for file upload
  const handleFileUpload = (event) => {
    // This would connect to Firebase Storage in a real implementation
    console.log('File uploaded:', event.target.files[0]);
    alert('File uploaded successfully!');
  };

  if (loading) {
    return <div className={styles.loading}>Loading dashboard...</div>;
  }

  return (
    <div className={styles.dashboardPage}>
      <div className={styles.container}>
        <h1 className={styles.pageTitle}>Graduate Dashboard</h1>

        {/* Profile Section */}
        {profile && (
          <section className={styles.profileSection}>
            <div className={styles.profileHeader}>
              <div className={styles.profileImage}>
                <Image 
                  src="/globe.svg" 
                  alt="Profile" 
                  width={100} 
                  height={100}
                  className={styles.avatar}
                />
              </div>
              <div className={styles.profileInfo}>
                <h2>{profile.firstName} {profile.lastName}</h2>
                <p>{profile.education}, {profile.graduationYear}</p>
                <p>{profile.email} | {profile.phone}</p>
              </div>
              <Button variant="secondary" size="small">Edit Profile</Button>
            </div>

            <div className={styles.profileDetails}>
              <div className={styles.bioSection}>
                <h3>About Me</h3>
                <p>{profile.bio}</p>
              </div>

              <div className={styles.skillsSection}>
                <h3>Skills</h3>
                <div className={styles.skillTags}>
                  {profile.skills && profile.skills.map((skill, index) => (
                    <span key={index} className={styles.skillTag}>{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Resume/Portfolio Upload Section */}
        <section className={styles.uploadSection}>
          <h2 className={styles.sectionTitle}>Resume & Portfolio</h2>
          <div className={styles.uploadCards}>
            <Card title="Resume" variant="default">
              <div className={styles.uploadCard}>
                <p>Upload your latest resume to share with potential employers.</p>
                <div className={styles.uploadActions}>
                  <input 
                    type="file" 
                    id="resumeUpload" 
                    className={styles.fileInput} 
                    onChange={handleFileUpload}
                    accept=".pdf,.doc,.docx"
                  />
                  <label htmlFor="resumeUpload" className={styles.uploadButton}>
                    <span>Upload Resume</span>
                  </label>
                </div>
              </div>
            </Card>

            <Card title="Portfolio" variant="default">
              <div className={styles.uploadCard}>
                <p>Share your projects and work samples in your portfolio.</p>
                <div className={styles.uploadActions}>
                  <input 
                    type="file" 
                    id="portfolioUpload" 
                    className={styles.fileInput} 
                    onChange={handleFileUpload}
                    accept=".pdf,.zip,.rar"
                    multiple
                  />
                  <label htmlFor="portfolioUpload" className={styles.uploadButton}>
                    <span>Upload Portfolio</span>
                  </label>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Job Applications Section */}
        <section className={styles.applicationsSection}>
          <h2 className={styles.sectionTitle}>Job Applications</h2>
          <div className={styles.applicationsList}>
            {applications.map((application) => (
              <Card 
                key={application.id} 
                title={application.job?.title}
                subtitle={application.job?.company}
                variant="job"
                footer={
                  <div className={styles.applicationFooter}>
                    <span className={styles.applicationDate}>Applied: {application.appliedDate}</span>
                    <span className={`${styles.applicationStatus} ${styles[application.status]}`}>
                      {application.status === 'applied' && 'Application Submitted'}
                      {application.status === 'review' && 'Under Review'}
                      {application.status === 'interview' && 'Interview Scheduled'}
                      {application.status === 'offered' && 'Job Offered'}
                      {application.status === 'rejected' && 'Not Selected'}
                      {application.status === 'accepted' && 'Offer Accepted'}
                    </span>
                  </div>
                }
              >
                <div className={styles.applicationDetails}>
                  <p>Track your application status and prepare for upcoming interviews.</p>
                  <Button size="small">View Details</Button>
                </div>
              </Card>
            ))}
            {applications.length === 0 && (
              <p className={styles.noApplications}>You haven't applied to any jobs yet.</p>
            )}
          </div>
          <div className={styles.viewMoreContainer}>
            <Button variant="secondary">Browse More Jobs</Button>
          </div>
        </section>

        {/* Career Tips Section */}
        <section className={styles.careerTipsSection}>
          <h2 className={styles.sectionTitle}>Career Tips</h2>
          <div className={styles.careerTipsList}>
            {careerTips.map((tip) => (
              <Card 
                key={tip.id} 
                title={tip.title}
                variant="default"
              >
                <p>{tip.content}</p>
                <Button size="small" variant="tertiary">Read More</Button>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}