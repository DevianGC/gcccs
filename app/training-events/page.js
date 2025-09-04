'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './page.module.css';
import Button from '../components/Button/Button';
import Card from '../components/Card/Card';
import { getEvents } from '../services/database';
import { useAuth } from '../context/AuthContext';

export default function TrainingEvents() {
  const { user } = useAuth();
  const [activeCategory, setActiveCategory] = useState('all');
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch events data from database service
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const eventsData = await getEvents();
        setEvents(eventsData);
      } catch (error) {
        console.error('Error fetching events:', error);
        // Fallback to empty array if fetch fails
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // Fallback placeholder data for events if needed
  const placeholderEvents = [
    {
      id: 1,
      title: 'Web Development Bootcamp',
      type: 'training',
      date: '2023-06-15',
      time: '9:00 AM - 5:00 PM',
      location: 'GCCCS Computer Laboratory',
      description: 'Intensive one-day bootcamp covering modern web development technologies including React, Node.js, and responsive design principles.',
      speaker: 'Prof. Maria Santos',
      image: '/globe.svg',
      registrationLink: '#',
    },
    {
      id: 2,
      title: 'Annual Tech Career Fair',
      type: 'career',
      date: '2023-07-10',
      time: '10:00 AM - 4:00 PM',
      location: 'Gordon College Gymnasium',
      description: 'Connect with over 30 tech companies looking to hire fresh graduates. Bring your resume and portfolio!',
      companies: ['Tech Innovations', 'Data Solutions Inc.', 'WebApp Studios', 'and 27 more'],
      image: '/globe.svg',
      registrationLink: '#',
    },
    {
      id: 3,
      title: 'Data Science Workshop Series',
      type: 'training',
      date: '2023-06-20 - 2023-06-22',
      time: '1:00 PM - 5:00 PM',
      location: 'Online via Zoom',
      description: 'Three-day workshop covering Python for data analysis, visualization techniques, and machine learning basics.',
      speaker: 'Dr. James Rodriguez',
      image: '/globe.svg',
      registrationLink: '#',
    },
    {
      id: 4,
      title: 'OJT Orientation Program',
      type: 'ojt',
      date: '2023-06-05',
      time: '2:00 PM - 4:00 PM',
      location: 'GCCCS Auditorium',
      description: 'Mandatory orientation for all students planning to undergo On-the-Job Training this semester. Learn about requirements, documentation, and partner companies.',
      coordinator: 'Prof. Robert Cruz',
      image: '/globe.svg',
      registrationLink: '#',
    },
    {
      id: 5,
      title: 'UI/UX Design Masterclass',
      type: 'training',
      date: '2023-06-30',
      time: '9:00 AM - 3:00 PM',
      location: 'GCCCS Design Lab',
      description: 'Learn the principles of effective user interface and experience design. Hands-on workshop with industry tools like Figma and Adobe XD.',
      speaker: 'Ms. Angela Torres',
      image: '/globe.svg',
      registrationLink: '#',
    },
    {
      id: 6,
      title: 'OJT Fair: Summer Placements',
      type: 'ojt',
      date: '2023-07-05',
      time: '10:00 AM - 2:00 PM',
      location: 'Gordon College Main Hall',
      description: 'Meet with companies offering summer OJT placements. On-the-spot interviews and placement opportunities available.',
      companies: ['Tech Solutions Inc.', 'WebDev Co.', 'IT Innovations', 'and 12 more'],
      image: '/globe.svg',
      registrationLink: '#',
    },
  ];

  // Filter events based on active category
  const filteredEvents = activeCategory === 'all' 
    ? events 
    : events.filter(event => event.type === activeCategory);

  // Format date for display
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className={styles.eventsPage}>
      <div className={styles.container}>
        <div className={styles.heroSection}>
          <h1 className={styles.pageTitle}>Training & Events</h1>
          <p className={styles.pageDescription}>
            Enhance your skills and expand your network with our training programs, career fairs, and OJT opportunities.
          </p>
        </div>
        
        {loading ? (
          <div className={styles.loadingContainer}>
            <p>Loading events...</p>
          </div>
        ) : (
          <>
            {/* Category Filter */}
            <div className={styles.categoryFilter}>
          <button 
            className={`${styles.categoryButton} ${activeCategory === 'all' ? styles.activeCategory : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            All Events
          </button>
          <button 
            className={`${styles.categoryButton} ${activeCategory === 'training' ? styles.activeCategory : ''}`}
            onClick={() => setActiveCategory('training')}
          >
            Training Programs
          </button>
          <button 
            className={`${styles.categoryButton} ${activeCategory === 'career' ? styles.activeCategory : ''}`}
            onClick={() => setActiveCategory('career')}
          >
            Career Fairs
          </button>
          <button 
            className={`${styles.categoryButton} ${activeCategory === 'ojt' ? styles.activeCategory : ''}`}
            onClick={() => setActiveCategory('ojt')}
          >
            OJT Opportunities
          </button>
        </div>

        {/* Events Grid */}
        <div className={styles.eventsGrid}>
          {filteredEvents.length > 0 ? filteredEvents.map((event) => (
            <Card 
              key={event.id} 
              title={event.title}
              variant="event"
            >
              <div className={styles.eventCard}>
                <div className={styles.eventImageContainer}>
                  <Image 
                    src={event.image || '/globe.svg'} 
                    alt={event.title} 
                    width={80} 
                    height={80}
                    className={styles.eventImage}
                  />
                  <span className={`${styles.eventCategory} ${styles[event.type]}`}>
                    {event.type === 'training' ? 'Training' : 
                     event.type === 'career' ? 'Career Fair' : 'OJT'}
                  </span>
                </div>
                <div className={styles.eventDetails}>
                  <div className={styles.eventMeta}>
                    <div className={styles.eventDate}>
                      <span className={styles.metaLabel}>Date:</span>
                      <span>{typeof event.date === 'string' && event.date.includes(' - ') ? event.date : formatDate(event.date)}</span>
                    </div>
                    <div className={styles.eventTime}>
                      <span className={styles.metaLabel}>Time:</span>
                      <span>{event.time}</span>
                    </div>
                    <div className={styles.eventLocation}>
                      <span className={styles.metaLabel}>Location:</span>
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <p className={styles.eventDescription}>{event.description}</p>
                  
                  {event.speaker && (
                    <div className={styles.eventSpeaker}>
                      <span className={styles.metaLabel}>Speaker:</span>
                      <span>{event.speaker}</span>
                    </div>
                  )}
                  
                  {event.companies && (
                    <div className={styles.eventCompanies}>
                      <span className={styles.metaLabel}>Participating Companies:</span>
                      <span>{Array.isArray(event.companies) ? event.companies.join(', ') : event.companies}</span>
                    </div>
                  )}
                  
                  {event.coordinator && (
                    <div className={styles.eventCoordinator}>
                      <span className={styles.metaLabel}>Coordinator:</span>
                      <span>{event.coordinator}</span>
                    </div>
                  )}
                  
                  <div className={styles.eventActions}>
                    <Button href={event.registrationLink || '#'}>Register Now</Button>
                    <Button variant="secondary">Add to Calendar</Button>
                  </div>
                </div>
              </div>
            </Card>
          )) : (
            <div className={styles.noEventsMessage}>
              <p>No events found for this category. Please check back later.</p>
            </div>
          )}
        </div>
          </>
        )}

        {/* Call to Action */}
        <div className={styles.ctaSection}>
          <h2 className={styles.ctaTitle}>Don't Miss Out on Opportunities!</h2>
          <p className={styles.ctaDescription}>
            Stay updated with the latest training programs, career fairs, and OJT opportunities. 
            Subscribe to our newsletter to receive notifications about upcoming events.
          </p>
          <div className={styles.ctaForm}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className={styles.ctaInput}
            />
            <Button>Subscribe</Button>
          </div>
        </div>
      </div>
    </div>
  );
}