import React, { useState, useEffect } from 'react';

// --- IMPORTANT: ADD YOUR IMAGE IMPORTS HERE ---
 import pythonCert from './assets/python-cert.jpg';
 import sqlCert from './assets/sql-cert.jpg';
import javaCert from './assets/java-cert.jpg';
 import cloudCert from './assets/cloud-cert.jpg';
 import googleCert from './assets/google-cert.jpg'; 
 import MyprofilePic from './assets/passphoto.jpg'; 

// --- ICONS (SVG components for easy styling) ---
const createIcon = (path) => () => ( <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '12px', verticalAlign: 'middle' }}>{path}</svg> );
const UserIcon = createIcon(<><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></>);
const EducationIcon = createIcon(<><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c0 5 6 5 6 5s6 0 6-5v-5"></path></>);
const ProjectIcon = createIcon(<><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></>);
const InternshipIcon = createIcon(<><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect></>);
const SkillsIcon = createIcon(<><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></>);
const CertificateIcon = createIcon(<><path d="M12 21l-8-4.5v-9l8 4.5 8-4.5v9L12 21z"></path><path d="M12 11l8-4.5"></path><path d="M12 11L4 6.5"></path><path d="M12 2v4.5"></path></>);
const ExternalLinkIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '8px', verticalAlign: 'middle' }}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg> );

// --- PORTFOLIO DATA ---
const portfolioData = {
    name: "Segu Sai Deepika",
    profilePicture: MyprofilePic, // Replace with MyprofilePic after importing
    contact: { phone: "9390976790", email: "saideepika899@gmail.com", address: "Guntur, Andhra Pradesh, India", linkedin: "https://www.linkedin.com/in/segu-sai-deepika-978100266", github: "https://github.com/saideepika899", },
    summary: "Aspiring Engineering graduate seeking an entry-level position to leverage my technical skills and passion for software development. Eager to contribute to a dynamic organization and gain professional experience.",
    education: [ { degree: "Bachelor of Technology - Information Technology", institution: "Vasireddy Venkatadri Institute of Technology", period: "Nov 2021 - April 2025", grade: "CGPA: 8.72" }, { degree: "Class XII - MPC", institution: "Narayana Junior College", period: "June 2019 - Mar 2021", grade: "Score: 963" }, { degree: "Class X - SSC", institution: "Bhashyam High School", period: "June 2018 - Mar 2019", grade: "GPA: 9.8" } ],
    projects: [ { title: "Graph Attention Network for Classifying Images", description: "Developed a Zero-shot Image Classification model using a Graph Attention Network (GAT) in Python to classify images as real or machine-generated. Implemented denoising, grayscale conversion, feature extraction, and matching for effective classification.", links: {} }, { title: "College Transport Management System", description: "Developed a web-based system using Apache Tomcat Server to automate student registration, bus allocation, and route optimization. Implemented a feedback system with HTML, CSS, & JavaScript, enhancing overall transport services.", links: {} } ],
    internships: [ { role: "Data Analytics Virtual Internship", company: "AWS", details: [ "Gained foundational knowledge of EC2, S3, and Amazon DynamoDB.", "Implemented automated data loading using AWS Data Pipeline to optimize workflow efficiency.", "Processed and analyzed streaming data with Amazon Kinesis, Elasticsearch, and Kibana to extract valuable insights.", ] } ],
    skills: { "Programming Languages": ["Python", "Java"], "Database": ["SQL"], "Web Technologies": ["HTML", "CSS", "JavaScript"], "Developer Tools": ["Git", "GitHub"], "Soft Skills": ["Adaptability", "Articulate", "Collaborative", "Leadership"], },
    certifications: [
        { title: "Python - GeeksforGeeks", image: pythonCert },
        { title: "SQL - HackerRank", image: sqlCert },
        { title: "Programming in Java - NPTEL", image: javaCert },
        { title: "Cloud Computing - NPTEL", image: cloudCert },
        { title: "Associate Cloud Engineer - Google Cloud", image: googleCert },
    ]
};

// --- STYLES ---
const colors = { background: '#1a1a1a', surface: '#2c2c2c', primary: '#ff9800', text: '#e0e0e0', textSecondary: '#a0a0a0', border: '#444444', };
const styles = {
    portfolio: { fontFamily: "'Roboto', 'Segoe UI', sans-serif", color: colors.text, backgroundColor: colors.background, },
    header: { backgroundColor: colors.surface, display: 'flex', alignItems: 'center', borderBottom: `1px solid ${colors.border}`, zIndex: 1000, justifyContent: 'space-between' },
    headerBrand: { display: 'flex', alignItems: 'center' },
    profilePic: { borderRadius: '50%', objectFit: 'cover', border: `3px solid ${colors.primary}`, },
    headerName: { fontWeight: '700', color: '#ffffff', margin: 0, },
    mainContent: { display: 'flex', },
    sideNav: { backgroundColor: colors.surface, borderRight: `1px solid ${colors.border}`, overflowY: 'auto', transition: 'transform 0.3s ease-in-out', zIndex: 900 },
    contentArea: { flex: '1', overflowY: 'auto', },
    navList: { listStyle: 'none', padding: '0', margin: '0' },
    navItem: { padding: '15px 25px', cursor: 'pointer', borderRadius: '8px', marginBottom: '8px', fontWeight: '500', color: colors.textSecondary, transition: 'all 0.3s ease', display: 'flex', alignItems: 'center', },
    section: { marginBottom: '40px', opacity: 0, animation: 'fadeInUp 0.6s forwards', },
    sectionTitle: { color: colors.primary, borderBottom: `4px solid ${colors.primary}`, paddingBottom: '15px', marginBottom: '30px', },
    card: { backgroundColor: colors.surface, borderRadius: '8px', padding: '25px', marginBottom: '20px', borderLeft: `5px solid ${colors.primary}`, transition: 'transform 0.3s ease, box-shadow 0.3s ease', },
    itemTitle: { fontSize: '1.25rem', fontWeight: '600', color: '#ffffff', margin: '0 0 5px 0', },
    itemSubtitle: { fontSize: '1rem', fontStyle: 'italic', color: colors.textSecondary, margin: '0 0 15px 0', },
    skillBadge: { display: 'inline-block', backgroundColor: '#444', color: colors.text, padding: '8px 18px', borderRadius: '20px', margin: '5px', fontSize: '0.9rem', fontWeight: '500', },
    contactLink: { color: colors.primary, textDecoration: 'none', margin: '0 10px', display: 'inline-flex', alignItems: 'center', transition: 'color 0.3s ease' },
    hamburger: { width: '30px', height: '22px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', cursor: 'pointer', zIndex: 1001, },
    hamburgerLine: { width: '100%', height: '3px', backgroundColor: colors.primary, borderRadius: '3px', },
    overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 899 },
   certGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' },
    certCard: { backgroundColor: colors.surface, borderRadius: '8px', display: 'flex', flexDirection: 'column', overflow: 'hidden', transition: 'box-shadow 0.3s ease', boxShadow: '0 4px 6px rgba(0,0,0,0.3)', },
    certImageContainer: { width: '100%', aspectRatio: '4 / 3', overflow: 'hidden', backgroundColor: '#111' },
    certImage: { width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.3s ease', },
    certTitle: { padding: '15px', fontWeight: '600', textAlign: 'center', color: '#ffffff', minHeight: '70px', display: 'flex', alignItems: 'center', justifyContent: 'center', },
};
const keyframes = `@keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }`;



const ResponsiveStyles = () => (
    <style>{`
        /* --- Base Mobile Styles (Mobile First) --- */
        .portfolio-layout { display: flex; flex-direction: column; height: 100vh; }
        .portfolio-header { padding: 15px 20px; flex-shrink: 0; }
        .portfolio-profile-pic { width: 55px; height: 55px; margin-right: 15px; }
        .portfolio-header-name { font-size: 1.1rem; }
        .main-content { flex-grow: 1; display: flex; overflow: hidden; }
        .side-nav { position: fixed; top: 0; left: 0; height: 100vh; width: 260px; transform: translateX(-100%); padding-top: 80px; }
        .side-nav.open { transform: translateX(0); }
        .content-area { padding: 20px; }
        .section-title { font-size: 1.5rem; }
        .hamburger-button { display: flex; }
        /* --- Tablet and Desktop Styles --- */
        @media (min-width: 768px) {
            .portfolio-header { padding: 20px 40px; }
            .portfolio-profile-pic { width: 80px; height: 80px; margin-right: 25px; }
            .portfolio-header-name { font-size: 1.8rem; }
            .side-nav { position: static; transform: translateX(0); width: 260px; height: auto; padding-top: 30px; flex-shrink: 0; }
            .content-area { padding: 40px; }
            .section-title { font-size: 2.2rem; }
            .cert-grid { grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); }
            .hamburger-button { display: none; }
        }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    `}</style>
);


// --- REACT COMPONENTS ---
const InfoCard = ({ title, details }) => ( <div style={styles.card} onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.02)'; e.currentTarget.style.boxShadow = `0 8px 25px rgba(0,0,0,0.3)`}} onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none' }}> <h3 style={styles.itemTitle}>{title}</h3> {details} </div> );
const HamburgerButton = ({ onClick }) => ( <div className="hamburger-button" style={styles.hamburger} onClick={onClick}> <div style={styles.hamburgerLine}></div> <div style={styles.hamburgerLine}></div> <div style={styles.hamburgerLine}></div> </div> );
const CertificateCard = ({ title, image }) => ( <div style={styles.certCard} onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 10px 30px rgba(0,0,0,0.5)`; const img = e.currentTarget.querySelector('img'); if (img) img.style.transform = 'scale(1.05)'; }} onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.3)'; const img = e.currentTarget.querySelector('img'); if (img) img.style.transform = 'scale(1)'; }} > <div style={styles.certImageContainer}> <img src={image} alt={title} style={styles.certImage} /> </div> <div style={styles.certTitle}> <span>{title}</span> </div> </div> );

function App() {
    const [activeSection, setActiveSection] = useState('summary');
    const [isNavOpen, setIsNavOpen] = useState(false);

    const handleNavClick = (id) => {
        setActiveSection(id);
        setIsNavOpen(false); // Close nav on selection
    };

    const navItems = [ { id: 'summary', label: 'About Me', Icon: UserIcon }, { id: 'education', label: 'Education', Icon: EducationIcon }, { id: 'projects', label: 'Projects', Icon: ProjectIcon }, { id: 'internships', label: 'Internships', Icon: InternshipIcon }, { id: 'skills', label: 'Skills', Icon: SkillsIcon }, { id: 'certifications', label: 'Certifications', Icon: CertificateIcon }, ];
    
    // --- UPDATED SUMMARY SECTION ---
    const sectionComponents = {
        summary: (
            <>
                <InfoCard title="Objective" details={<p>{portfolioData.summary}</p>} />
                <InfoCard title="Contact & Links" details={
                    <div>
                        <p><strong>Address:</strong> {portfolioData.contact.address}</p>
                        <p><strong>Phone:</strong> {portfolioData.contact.phone}</p>
                        <p><strong>Email:</strong> {portfolioData.contact.email}</p>
                        <hr style={{borderColor: colors.border, margin: '20px 0'}} />
                        <div style={{textAlign: 'center'}}>
                           <a href={portfolioData.contact.linkedin} style={styles.contactLink} target="_blank" rel="noopener noreferrer">LinkedIn <ExternalLinkIcon /></a>
                           <span style={{margin: '0 10px', color: colors.textSecondary}}>|</span>
                           <a href={portfolioData.contact.github} style={styles.contactLink} target="_blank" rel="noopener noreferrer">GitHub <ExternalLinkIcon /></a>
                        </div>
                    </div>
                } />
            </>
        ),
        education: portfolioData.education.map((edu, i) => <InfoCard key={i} title={edu.degree} details={<><p style={styles.itemSubtitle}>{edu.institution} | {edu.period}</p><p>{edu.grade}</p></>} />),
        projects: portfolioData.projects.map((p, i) => <InfoCard key={i} title={p.title} details={<p>{p.description}</p>} />),
        internships: portfolioData.internships.map((int, i) => <InfoCard key={i} title={int.role} details={<><p style={styles.itemSubtitle}>{int.company}</p><ul>{int.details.map((d, idx) => <li key={idx}>{d}</li>)}</ul></>} />),
        skills: <div style={styles.card}>{Object.entries(portfolioData.skills).map(([category, list]) => (<div key={category} style={{margin: '15px 0'}}><h4 style={{color: '#ffffff'}}>{category}</h4><div>{list.map((skill, i) => <span key={i} style={styles.skillBadge}>{skill}</span>)}</div></div>))}</div>,
        certifications: ( <div className="cert-grid" style={styles.certGrid}> {portfolioData.certifications.map((cert, i) => ( <CertificateCard key={i} title={cert.title} image={cert.image} /> ))} </div> ),
    };
    
    return (
        <div className="portfolio-layout" style={styles.portfolio}>
            <ResponsiveStyles />
            <header className="portfolio-header" style={styles.header}>
                <div style={styles.headerBrand}>
                    <img src={portfolioData.profilePicture} alt="Profile" className="portfolio-profile-pic" style={styles.profilePic} />
                    <h1 className="portfolio-header-name" style={styles.headerName}>{portfolioData.name}</h1>
                </div>
                <HamburgerButton onClick={() => setIsNavOpen(!isNavOpen)} />
            </header>
            
            <main className="main-content" style={styles.mainContent}>
                {isNavOpen && <div style={styles.overlay} onClick={() => setIsNavOpen(false)}></div>}
                <nav className={`side-nav ${isNavOpen ? 'open' : ''}`} style={styles.sideNav}>
                    <ul style={styles.navList}>
                        {navItems.map(({ id, label, Icon }) => (
                            <li key={id} style={{ ...styles.navItem, backgroundColor: activeSection === id ? colors.primary : 'transparent', color: activeSection === id ? '#000000' : colors.textSecondary, }} onClick={() => handleNavClick(id)} onMouseEnter={(e) => { if(activeSection !== id) e.currentTarget.style.backgroundColor = '#444'; }} onMouseLeave={(e) => { if(activeSection !== id) e.currentTarget.style.backgroundColor = 'transparent'; }} >
                                <Icon /> {label}
                            </li>
                        ))}
                    </ul>
                </nav>
                <div className="content-area" style={styles.contentArea}>
                    <section style={styles.section} key={activeSection}>
                        <h2 className="section-title" style={styles.sectionTitle}>{navItems.find(item => item.id === activeSection)?.label}</h2>
                        {sectionComponents[activeSection]}
                    </section>
                </div>
            </main>
        </div>
    );
}

export default App;

