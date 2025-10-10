import React, { useState, useEffect, useRef } from 'react';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import { QRCode } from 'react-qrcode-logo';
import './App.css';








// Import your images (update paths as needed)
import qrcode from "./qrcode.jpg";
import akhil from "./photos/akhil.png";
import nikhilesh from "./photos/nikhilesh.jpeg";
import hari from "./photos/Hari Krish.jpg";
import radhika from "./photos/radhika.jpg";
import sarayu from "./photos/sarayu.jpg";
// import suchitha from "./photos/suchitha.jpg";
import fathima from "./photos/fathima.jpg";
import durga from "./photos/durga.jpg";
import pranavi from "./photos/pranavi.jpg";
import snigdha from "./photos/snigdha.png";
import pranathi from "./photos/pranathi.jpg";
import bala from "./photos/bala.jpg";
// import durganaresh from "./photos/durga naresh.jpg";
import bindu from "./photos/bindhu.png";
import teja from "./photos/tejavenkat.jpg";
// import navadeep from "./photos/navadeep.jpg";
import pooja from "./photos/pooja.jpeg";
import vasantha from "./photos/vasantha.jpg";
import surendra from "./photos/surendra.png";
import boy from "./photos/boy.png";
import vidhya from "./photos/vidhya.jpg";
import deepika from "./photos/deepika.png";
// import manogna from "./photos/manogna.jpg";
import amarendra from "./photos/amarendra.png";
import kowsar from "./photos/kowsar.png";
import girl from "./photos/girl.jpg";
// Add imports for other images as needed

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showGallery, setShowGallery] = useState(false);
  
  // Create refs for each section
  const homeRef = useRef(null);
  const recruitmentRef = useRef(null);
  const verticalsRef = useRef(null);
  const eventsRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
      
      // Determine which section is in view
      const sections = [
        { id: 'home', ref: homeRef },
        { id: 'recruitment', ref: recruitmentRef },
        { id: 'verticals', ref: verticalsRef },
        { id: 'events', ref: eventsRef }
      ];
      
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = section.ref.current;
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionRef) => {
    window.scrollTo({
      top: sectionRef.current.offsetTop - 80,
      behavior: 'smooth'
    });
  };

  const openGallery = (event) => {
    setSelectedEvent(event);
    setShowGallery(true);
  };

  const closeGallery = () => {
    setShowGallery(false);
    setSelectedEvent(null);
  };

  // Team representatives data
  const teamRepresentatives = {
    teamRep: { name: "Akhil", image: akhil, role: "Team Representative", phone: "63026 27565" },
    viceReps: [
      { name: "Nikhilesh", image: nikhilesh, role: "Vice Team Representative", phone: "7207336271" },
      { name: "Hari Krishna", image: hari, role: "Vice Team Representative", phone: "7671873341" }
    ]
  };

  // Updated data for verticals (leads and secretaries) - no phone fields
  const verticalsData = [
    {
      name: "MEDIA RELATION",
      description: "Post and Pre-event media coverages are handled along with the Pre-event permissions. The reports and presentations generated here are sent to R&C and Media Centre for social and In-campus magazines and websites.",
      lead: { name: "Radhika", image: radhika },
      secretaries: [{ name: "Sarayu", image: sarayu }]
    },
    {
      name: "CREATIVE DESIGN",
      description: "Designing and implementing posters and brochures for events to publicise them. Technical work is managed through app development and website building.",
      lead: { name: "Suchitha", image: girl },
      secretaries: [{ name: "Fathima", image: fathima }]
    },
    {
      name: "CORPORATE COMMUNICATION",
      description: "The vertical takes up the guests and corporate tie-ups by proposing multiple guest profiles to the team for confirming the event guest. Concurrently, start-up idea mentors, E-Cell tie ups, and internships are worked in the background.",
      lead: { name: "Durga Manikanta", image: durga },
      secretaries: [{ name: "Pranavi", image: pranavi }]
    },
    {
      name: "MARKETING",
      description: "The vertical links with the trade commerce and comes up with various strategies and schemes targeting diverse sectors of the market and binds up to manage fund raisers and Start-Ups.",
      lead: { name: "Snigdha", image: snigdha },
      secretaries: [{ name: "Pranathi", image: pranathi }]
    },
    {
      name: "FINANCE & LOGISTICS",
      description: "The vertical monitors budget expenditure and handles pre-event budget planning by monetary values and funds. Gathering substance from the fund raising agencies is the key function of this vertical.",
      lead: { name: "Bala", image: bala },
      secretaries: [
        { name: "Durga Naresh", image: boy },
        { name: "Bindu", image: bindu }
      ]
    },
    {
      name: "PUBLIC RELATION",
      description: "The vertical reaches the masses to publicise the event and promotes it through various platforms. It plays a major role in implementing awareness and publicity campaigns to gather the respected audience.",
      lead: { name: "Teja", image: teja },
      secretaries: [{ name: "Navadeep", image: boy }]
    },
    {
      name: "RESOURCE & COUNSELLING",
      description: "It signifies the HR Team, majorly counsels the group and freshers regarding the work. Smooth work-coordination, dispute-free enterprise and communication among verticals is implemented by this vertical. Especially data management and handling.",
      lead: { name: "Pooja", image: pooja },
      secretaries: [
        { name: "Vasantha Lakshmi", image: vasantha },
        { name: "Surendra", image: surendra }
      ]
    }
  ];

  // Coordinators (added separately for display)
  const coordinators = [
    { name: "Vidhya", role: "IPR Coordinator", image: vidhya },
    { name: "Deepika", role: "Start-up Coordinator", image: deepika },
    { name: "Manogna", role: "Start-up Coordinator", image: girl },
    { name: "Amarendra", role: "Internship Coordinator", image: amarendra },
    { name: "Kowsar", role: "Social Media Coordinator", image: kowsar }
  ];

  // Sample events data with gallery images
  const eventsData = {
    past: [
      { 
        name: "B-Quiz 2024", 
        date: "02 April 2025", 
        description: "A gathering of industry experts and aspiring entrepreneurs",
        gallery: [
          "/events/bquiz.jpg",
          "/events/bquiz1.jpg",
          "/events/bquiz2.jpg"
        
        ]
      }
    ],
    upcoming: [
      { name: "Case Study", date: "Not yet decided", description: "Present a company’s journey — its success or failure — and highlight the key reasons behind it." }
     
    ]
  };

  // Gallery modal component
  const GalleryModal = () => {
    if (!showGallery || !selectedEvent) return null;
    
    return (
      <div className="gallery-modal" onClick={closeGallery}>
        <div className="gallery-content" onClick={e => e.stopPropagation()}>
          <button className="close-gallery" onClick={closeGallery}>×</button>
          <h3>{selectedEvent.name} - Gallery</h3>
          <div className="gallery-grid">
            {selectedEvent.gallery.map((imgSrc, index) => (
              <LazyLoadImage
                key={index}
                src={imgSrc}
                alt={`${selectedEvent.name} - Image ${index + 1}`}
                effect="blur"
                className="gallery-image"
              />
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="App">
      {/* Navigation Bar */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-logo">
            Vignan's E-Cell
          </div>
          <ul className="nav-menu">
            <li className="nav-item">
              <button 
                className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
                onClick={() => scrollToSection(homeRef)}
              >
                Home
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${activeSection === 'recruitment' ? 'active' : ''}`}
                onClick={() => scrollToSection(recruitmentRef)}
              >
                Recruitment
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${activeSection === 'verticals' ? 'active' : ''}`}
                onClick={() => scrollToSection(verticalsRef)}
              >
                Verticals
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${activeSection === 'events' ? 'active' : ''}`}
                onClick={() => scrollToSection(eventsRef)}
              >
                Events
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {/* Home Section */}
        <section ref={homeRef} className="section home-section">
          <div className="hero-banner">
            <div className="hero-content">
              <h1 data-aos="fade-up">Vignan's Entrepreneurship Cell</h1>
              <p data-aos="fade-up" data-aos-delay="200">Fostering Innovation and Entrepreneurship</p>
              <button 
                className="cta-button" 
                data-aos="fade-up" 
                data-aos-delay="400"
                onClick={() => scrollToSection(recruitmentRef)}
              >
                Join Us Now
              </button>
            </div>
          </div>
          <div className="container">
            <h2 data-aos="fade-right">Welcome to Vignan's E-Cell</h2>
            <p data-aos="fade-right" data-aos-delay="200">We are a student-run organization dedicated to promoting entrepreneurship and innovation among students. Our mission is to create a ecosystem where ideas flourish and transform into successful ventures.</p>
            
            <div className="features">
              <div className="feature-card" data-aos="flip-left" data-aos-delay="300">
                <div className="feature-icon">💼</div>
                <h3>Workshops</h3>
                <p>Regular workshops on various aspects of entrepreneurship</p>
              </div>
              <div className="feature-card" data-aos="flip-left" data-aos-delay="400">
                <div className="feature-icon">👥</div>
                <h3>Mentorship</h3>
                <p>Guidance from industry experts and successful entrepreneurs</p>
              </div>
              <div className="feature-card" data-aos="flip-left" data-aos-delay="500">
                <div className="feature-icon">🌐</div>
                <h3>Networking</h3>
                <p>Connect with like-minded individuals and potential collaborators</p>
              </div>
            </div>
          </div>
        </section>

        {/* Recruitment Section */}
        <section ref={recruitmentRef} className="section recruitment-section">
          <div className="container">
            <h2 data-aos="fade-right">Vignan's Entrepreneurship Cell Recruitment 2K25</h2>
            <div className="recruitment-content">
              <div className="recruitment-text" data-aos="fade-right">
                <p>If you aspire to stand out from the crowd and drive innovation, 
this is your moment to unleash your creativity and showcase your unique ideas. 
We believe that every individual has the power to inspire change and make a real impact. 
Join us in this journey of learning, collaboration, and growth as we celebrate 
innovative thoughts, bold initiatives, and fresh perspectives that shape the future.
</p>
<br></br>
          <p> For more details contact: </p>      <p className="contact-info">Akhil - 63026 27565</p>
                
                
              
              </div>
              <div className="qr-code" data-aos="zoom-in" data-aos-delay="300">
                <div className="qr-container">
                  <QRCode 
                    value="https://vignan-ecell-join.com" 
                    size={200}
                    logoImage={qrcode}
                    logoWidth={50}
                    logoHeight={50}
                    logoOpacity={0.9}
                    removeQrCodeBehindLogo={true}
                    ecLevel="M"
                    quietZone={10}
                  />
                  <p>Scan to join</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Verticals Section */}
        <section ref={verticalsRef} className="section verticals-section">
          <div className="container">
            <h2 data-aos="fade-right">Our Team</h2>
            
            {/* Team Representatives */}
            <div className="team-representatives" data-aos="fade-up">
              <h3>Leadership</h3>
              <div className="reps-container">
                <div className="team-rep-card" data-aos="zoom-in" data-aos-delay="100">
                  <div className="member-image">
                    <LazyLoadImage
                      src={teamRepresentatives.teamRep.image}
                      alt={teamRepresentatives.teamRep.name}
                      effect="blur"
                    />
                  </div>
                  <div className="member-info">
                    <h4>{teamRepresentatives.teamRep.role}</h4>
                    <p>{teamRepresentatives.teamRep.name}</p>
                    <p>{teamRepresentatives.teamRep.phone}</p>
                  </div>
                </div>
                
                <div className="vice-reps">
                  {teamRepresentatives.viceReps.map((viceRep, index) => (
                    <div key={index} className="team-rep-card" data-aos="zoom-in" data-aos-delay={200 + index * 100}>
                      <div className="member-image">
                        <LazyLoadImage
                          src={viceRep.image}
                          alt={viceRep.name}
                          effect="blur"
                        />
                      </div>
                      <div className="member-info">
                        <h4>{viceRep.role}</h4>
                        <p>{viceRep.name}</p>
                        <p>{viceRep.phone}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <h2 data-aos="fade-right" style={{marginTop: '4rem'}}>Our Verticals</h2>
            <div className="verticals-list">
              {verticalsData.map((vertical, index) => (
                <div 
                  key={index} 
                  className="vertical-card"
                  data-aos="fade-up" 
                  data-aos-delay={index * 100}
                >
                  <h3>{vertical.name}</h3>
                  <p>{vertical.description}</p>
                  
                  <div className="team-members">
                    <div className="team-member lead">
                      <div className="member-image">
                        <LazyLoadImage
                          src={vertical.lead.image}
                          alt={vertical.lead.name}
                          effect="blur"
                        />
                      </div>
                      <div className="member-info">
                        <h4>Lead</h4>
                        <p>{vertical.lead.name}</p>
                      </div>
                    </div>
                    
                    <div className="secretaries">
                      <h4>Secretaries</h4>
                      <div className="secretaries-list">
                        {vertical.secretaries.map((secretary, sIndex) => (
                          <div key={sIndex} className="team-member secretary">
                            <div className="member-image">
                              <LazyLoadImage
                                src={secretary.image}
                                alt={secretary.name}
                                effect="blur"
                              />
                            </div>
                            <div className="member-info">
                              <p>{secretary.name}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Coordinators Section */}
            <h2 data-aos="fade-right" style={{marginTop: '4rem'}}>Coordinators</h2>
            <div className="coordinators-grid">
              {coordinators.map((coordinator, index) => (
                <div key={index} className="coordinator-card" data-aos="zoom-in" data-aos-delay={index * 100}>
                  <div className="member-image">
                    <LazyLoadImage
                      src={coordinator.image}
                      alt={coordinator.name}
                      effect="blur"
                    />
                  </div>
                  <div className="member-info">
                    <h4>{coordinator.role}</h4>
                    <p>{coordinator.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Events Section */}
        <section ref={eventsRef} className="section events-section">
          <div className="container">
            <h2 data-aos="fade-right">Events</h2>
            
            <div className="events-container">
              <div className="upcoming-events" data-aos="fade-right">
                <h3>Upcoming Events</h3>
                {eventsData.upcoming.map((event, index) => (
                  <div key={index} className="event-card" data-aos="zoom-in" data-aos-delay={index * 100}>
                    <h4>{event.name}</h4>
                    <p className="event-date">{event.date}</p>
                    <p>{event.description}</p>
                    
                  </div>
                ))}
              </div>
              
              <div className="past-events" data-aos="fade-left">
                <h3>Past Events</h3>
                {eventsData.past.map((event, index) => (
                  <div key={index} className="event-card" data-aos="zoom-in" data-aos-delay={index * 100}>
                    <h4>{event.name}</h4>
                    <p className="event-date">{event.date}</p>
                    <p>{event.description}</p>
                    <button 
                      className="event-button"
                      onClick={() => openGallery(event)}
                    >
                      View Gallery
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Gallery Modal */}
      <GalleryModal />

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Vignan's E-Cell</h3>
              <p>Fostering the spirit of entrepreneurship among students</p>
            </div>
            
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><button onClick={() => scrollToSection(homeRef)}>Home</button></li>
                <li><button onClick={() => scrollToSection(recruitmentRef)}>Recruitment</button></li>
                <li><button onClick={() => scrollToSection(verticalsRef)}>Verticals</button></li>
                <li><button onClick={() => scrollToSection(eventsRef)}>Events</button></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h4>Contact Us</h4>
              <p>Email: stu.ecell@gmail.com</p>
              <p>Phone: +91 63026 27565</p>
            </div>
            
            <div className="footer-section">
              <h4>Follow Us</h4>
              <div className="social-links">
                <a href="https://www.instagram.com/vignan_ecell/p/DBxpym5zKUK/">Instagram</a>
                <a href="https://www.linkedin.com/school/vignan-ecell/?originalSubdomain=in">LinkedIn</a>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2025 Vignan's Entrepreneurship Cell. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;