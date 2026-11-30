/* eslint-disable react-hooks/rules-of-hooks, no-unused-vars */
import React, { useRef, useState, useEffect } from "react";
import profileImg from "../assets/portfolio_welcome_page.jpg";
import profileImg2 from "../assets/formal_pic.jpg";
import OCPJSE17 from "../assets/OCPJSE17.jpg";
import APEX24CDOCP from "../assets/APEX24CDOCP.jpg";
import OCI25GAIOCP from "../assets/OCI25GAIOCP.jpg";
import Oracle_Gen_AI from "../assets/Oracle_Gen_AI.png";
import JAVASE17 from "../assets/JAVASE17.png";
import APEX from "../assets/APEX.png";
import NVIDIA from "../assets/NVIDIA.png";
import intership from "../assets/internship.png";
import KEC_Hackthon from "../assets/KEC_Hackathon.jpg";
import Deloitte from "../assets/Deloitte.png";
import resumePDF from "../assets/shandeep (Resume).pdf";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowDown, FaFacebook, FaTwitter, FaInstagram, FaJava, FaReact, FaNodeJs, FaDocker, FaGit, FaAws, FaLinux, FaHtml5, FaCss3Alt, FaDatabase, FaTools, FaTrophy, FaMedal, FaAward, FaUsers } from "react-icons/fa";
import { SiCplusplus, SiPhp, SiJavascript, SiExpress, SiMongodb, SiMysql, SiFlutter, SiFirebase, SiBootstrap, SiAndroidstudio, SiPython, SiDart, SiVercel, SiRender, SiC } from "react-icons/si";
import Slider from "react-slick";
import ProjectsSection from "../components/ProjectsSection.jsx";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImg, setModalImg] = useState(null);
  const [splineVisible, setSplineVisible] = useState(false);
  const skillsSectionRef = useRef(null);

  // Lazy-load Spline viewer only when skills section is near the viewport
  useEffect(() => {
    const section = skillsSectionRef.current;
    if (!section) return;

    let timeoutId;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          // Load the Spline viewer script
          const existingScript = document.querySelector('script[src*="splinetool/viewer"]');
          if (!existingScript) {
            const script = document.createElement('script');
            script.type = 'module';
            script.src = 'https://unpkg.com/@splinetool/viewer@1.12.94/build/spline-viewer.js';
            document.head.appendChild(script);
          }
          // Small delay to let script register the custom element
          timeoutId = setTimeout(() => {
            setSplineVisible(true);
          }, 500);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );

    observer.observe(section);
    return () => {
      observer.disconnect();
      clearTimeout(timeoutId);
    };
  }, []);

  // Hide "Built with Spline" watermark inside shadow DOM
  useEffect(() => {
    if (!splineVisible) return;

    const hideSplineLogo = () => {
      const viewer = document.querySelector('.spline-viewer-container spline-viewer');
      if (!viewer?.shadowRoot) return false;

      let found = false;

      // Try #logo
      const logo = viewer.shadowRoot.querySelector('#logo');
      if (logo) {
        logo.style.display = 'none';
        found = true;
      }

      // Try any anchor linking to spline
      const links = viewer.shadowRoot.querySelectorAll('a[href*="spline"]');
      links.forEach(link => {
        link.style.display = 'none';
        found = true;
      });

      // Hide any div/element that looks like a watermark overlay
      const allDivs = viewer.shadowRoot.querySelectorAll('div');
      allDivs.forEach(div => {
        if (div.textContent?.includes('Built with Spline') || div.textContent?.includes('Spline')) {
          const style = window.getComputedStyle(div);
          if (style.position === 'absolute' || style.position === 'fixed') {
            div.style.display = 'none';
            found = true;
          }
        }
      });

      // Inject a comprehensive style tag to hide the logo as fallback
      if (!viewer.shadowRoot.querySelector('#hide-logo-style')) {
        const style = document.createElement('style');
        style.id = 'hide-logo-style';
        style.textContent = `
          #logo, a[href*="spline"], [id*="logo"], [class*="logo"],
          [class*="watermark"], [id*="watermark"] {
            display: none !important;
            opacity: 0 !important;
            visibility: hidden !important;
            pointer-events: none !important;
            width: 0 !important;
            height: 0 !important;
            overflow: hidden !important;
          }
        `;
        viewer.shadowRoot.appendChild(style);
      }
      return found;
    };

    // Try immediately and with retries
    const intervalId = setInterval(() => {
      if (hideSplineLogo()) clearInterval(intervalId);
    }, 500);

    // Stop trying after 30 seconds
    const timeoutId = setTimeout(() => clearInterval(intervalId), 30000);

    return () => {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  }, [splineVisible]);

  // Contact form handler for backend email
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const formData = {
      from_name: e.target.from_name.value,
      from_email: e.target.from_email.value,
      subject: e.target.subject.value,
      message: e.target.message.value,
    };
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        alert('Email sent successfully!');
        e.target.reset();
      } else {
        alert('Failed to send email. Please try again later.');
      }
    } catch (error) {
      alert('An error occurred. Please try again later.');
    }
  };

  // Download CV handler
  const handleDownloadCV = (e) => {
    e.preventDefault();
    const link = document.createElement('a');
    link.href = resumePDF;
    link.download = 'shandeep (Resume).pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="home-container full-width">
      {/* Certificate Modal */}
      {modalOpen && (
        <div className="certificate-modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="certificate-modal-content" onClick={e => e.stopPropagation()}>
            <button className="certificate-modal-close" onClick={() => setModalOpen(false)}>&times;</button>
            <img src={modalImg} alt="Certificate" className="certificate-modal-img" loading="lazy" />
          </div>
        </div>
      )}
      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-content-wrapper">
          <div className="hero-left">
            <h1 className="hero-name-main">SHANDEEP</h1>
            <h2 className="hero-title-main">Software Developer</h2>
            <h3 className="hero-subtitle" style={{ color: 'var(--primary-color, #00f0ff)', fontSize: '1.2rem', marginTop: '0.5rem', fontWeight: 500 }}>Cloud & Full Stack Engineer | Aspiring Cloud Research Intern</h3>
            <p className="hero-intro">I create beautiful and interactive websites with modern technologies.<br />Welcome to my portfolio!</p>
            <div className="hero-actions" style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
              <a href="#projects" className="about-btn primary">View Projects</a>
              <a href={resumePDF} onClick={handleDownloadCV} className="about-btn ghost" download="shandeep (Resume).pdf">Download Resume</a>
              <a href="#contact" className="about-btn ghost">Contact Me</a>
            </div>
            <div className="hero-socials" style={{ marginTop: '1.5rem' }}>
              <a href="https://github.com/ShandeepSugumar" target="_blank" rel="noopener noreferrer" className="hero-social-icon facebook"><FaGithub /></a>
              <a href="https://linkedin.com/in/shandeep-sugumar-bb5203220" target="_blank" rel="noopener noreferrer" className="hero-social-icon linkedin"><FaLinkedin /></a>
              <a href="mailto:shandeepgeek@gmail.com" className="hero-social-icon instagram"><FaEnvelope /></a>
            </div>
            <div className="scroll-down-indicator">
              <FaArrowDown />
            </div>
          </div>
          <div className="hero-img-wrapper">
            <div
              className="hero-profile-img-container innovative-profile-card"
              onMouseMove={(e) => {
                const card = e.currentTarget;
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                card.style.setProperty('--mouse-x', `${rotateY}deg`);
                card.style.setProperty('--mouse-y', `${rotateX}deg`);
              }}
              onMouseLeave={(e) => {
                const card = e.currentTarget;
                card.style.setProperty('--mouse-x', '0deg');
                card.style.setProperty('--mouse-y', '0deg');
              }}
            >
              <div className="innovative-profile-glow"></div>
              <img src={profileImg} alt="Profile" className="hero-profile-img" loading="lazy" />
            </div>
          </div>
        </div>
      </section>
      {/* About Section */}
      <section id="about" className="about-section reveal-on-scroll">
        <div
          className="about-card-modern innovative-about-card"
          onMouseMove={(e) => {
            const card = e.currentTarget;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;
            card.style.setProperty('--mouse-x', `${rotateY}deg`);
            card.style.setProperty('--mouse-y', `${rotateX}deg`);
          }}
          onMouseLeave={(e) => {
            const card = e.currentTarget;
            card.style.setProperty('--mouse-x', '0deg');
            card.style.setProperty('--mouse-y', '0deg');
          }}
        >
          <div className="innovative-about-glow"></div>
          <div className="about-img-wrapper">
            <img src={profileImg2} alt="Profile" className="about-profile-img" loading="lazy" />
          </div>
          <div className="about-content">
            <h2 className="about-title">About Me</h2>
            {(() => {
              const tabs = [
                { key: 'bio', label: 'Bio' },
                { key: 'experience', label: 'Experience' },
                { key: 'interests', label: 'Interests' },
              ];
              const [activeAboutTab, setActiveAboutTab] = useState('bio');
              return (
                <div className="about-interactive">
                  <div className="about-tabs" role="tablist" aria-label="About Tabs">
                    {tabs.map(t => (
                      <button
                        key={t.key}
                        role="tab"
                        aria-selected={activeAboutTab === t.key}
                        className={`about-tab${activeAboutTab === t.key ? ' active' : ''}`}
                        onClick={() => setActiveAboutTab(t.key)}
                      >
                        {t.label}
                      </button>
                    ))}
                    <span className="about-tab-ink" data-active={activeAboutTab}></span>
                  </div>

                  <div className="about-panels">
                    {activeAboutTab === 'bio' && (
                      <div className="about-panel">
                        <p className="about-summary">
                          I'm Shandeep , a Software Developer experienced in Java, Node.js, MongoDB, Flutter, and Firebase, with solid DevOps exposure (Docker, Jenkins, Kubernetes). I love building robust apps and polished user experiences.
                        </p>
                        <div className="about-stats">
                          <div className="about-stat"><span className="about-stat-num">10+</span><span className="about-stat-label">Projects</span></div>
                          <div className="about-stat"><span className="about-stat-num">4</span><span className="about-stat-label">Certifications</span></div>
                          <div className="about-stat"><span className="about-stat-num">3</span><span className="about-stat-label">Domains</span></div>
                        </div>
                        <div className="about-actions">
                          <a href="#contact" className="about-btn primary">Contact Me</a>
                          <a href={resumePDF} onClick={handleDownloadCV} className="about-btn ghost" download="shandeep (Resume).pdf">Download CV</a>
                        </div>
                      </div>
                    )}
                    {activeAboutTab === 'experience' && (
                      <div className="about-panel">
                        <div className="about-timeline">
                          <div className="about-timeline-item">
                            <div className="dot"></div>
                            <div className="content">
                              <h4>Education: M.Sc Software Systems</h4>
                              <p>Kongu Engineering College (Aug 2022 - Mar 2027) | CGPA: 7.70</p>
                            </div>
                          </div>
                          <div className="about-timeline-item">
                            <div className="dot"></div>
                            <div className="content">
                              <h4>Web Developer (Intern) @ CoderOne</h4>
                              <p>Remote (Jun 2024 - Sep 2024). Built a full-stack communication platform with JWT auth and RBAC.</p>
                            </div>
                          </div>
                          <div className="about-timeline-item">
                            <div className="dot"></div>
                            <div className="content">
                              <h4>Technology Simulation @ Deloitte</h4>
                              <p>Remote (Jul 2025 - Aug 2025). Completed cloud-oriented tasks and technical documentation.</p>
                            </div>
                          </div>
                          <div className="about-timeline-item">
                            <div className="dot"></div>
                            <div className="content">
                              <h4>Full-Stack Projects</h4>
                              <p>Built MERN web apps, JavaFX desktop apps, and Flutter mobile apps with CI/CD.</p>
                            </div>
                          </div>
                          <div className="about-timeline-item">
                            <div className="dot"></div>
                            <div className="content">
                              <h4>DevOps Practice</h4>
                              <p>Dockerized services, Jenkins pipelines, and K8s manifests for automated deployments.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    {activeAboutTab === 'interests' && (
                      <div className="about-panel">
                        <div className="about-tags">
                          <span className="about-tag">Mobile App Building</span>
                          <span className="about-tag">Web Application Building</span>
                          <span className="about-tag">AI Models (ML & DL)</span>
                          <span className="about-tag">DevOps</span>
                        </div>
                        <p className="about-summary">I'm passionate about building mobile applications with Flutter, creating robust web applications using modern frameworks, developing AI models using Machine Learning and Deep Learning techniques, and implementing DevOps practices for efficient deployment and scaling.</p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </section>
      {/* Skills Section - Split Layout */}
      <section id="skills" className="skills-section skills-spline-section reveal-on-scroll" ref={skillsSectionRef}>
        <h2 className="skills-title">Skills & Technologies</h2>
        <div className="skills-split-layout">
          {/* Left Side - Skill Content */}
          <div className="skills-content-left">
            <div className="skills-category">
              <h3 className="skills-category-title">
                <FaReact className="skills-category-icon" /> Frontend & Mobile
              </h3>
              <div className="skills-badges">
                <span className="skill-badge"><FaReact /> React.js</span>
                <span className="skill-badge"><SiJavascript /> JavaScript</span>
                <span className="skill-badge"><SiFlutter /> Flutter</span>
                <span className="skill-badge"><SiDart /> Dart</span>
                <span className="skill-badge"><FaHtml5 /> HTML</span>
                <span className="skill-badge"><FaCss3Alt /> CSS</span>
                <span className="skill-badge"><SiBootstrap /> Bootstrap</span>
              </div>
            </div>
            <div className="skills-category">
              <h3 className="skills-category-title">
                <FaNodeJs className="skills-category-icon" /> Backend & OOP
              </h3>
              <div className="skills-badges">
                <span className="skill-badge"><SiC /> C</span>
                <span className="skill-badge"><FaJava /> Java</span>
                <span className="skill-badge"><SiPython /> Python</span>
                <span className="skill-badge"><FaNodeJs /> Node.js</span>
                <span className="skill-badge"><SiExpress /> Express.js</span>
                <span className="skill-badge">REST APIs</span>
                <span className="skill-badge">JWT Auth</span>
              </div>
            </div>
            <div className="skills-category">
              <h3 className="skills-category-title">
                <FaDatabase className="skills-category-icon" /> Databases
              </h3>
              <div className="skills-badges">
                <span className="skill-badge">PostgreSQL</span>
                <span className="skill-badge">SQL</span>
                <span className="skill-badge"><SiMongodb /> MongoDB</span>
                <span className="skill-badge"><SiFirebase /> Firebase</span>
              </div>
            </div>
            <div className="skills-category">
              <h3 className="skills-category-title">
                <FaTools className="skills-category-icon" /> Cloud & DevOps
              </h3>
              <div className="skills-badges">
                <span className="skill-badge"><FaAws /> AWS</span>
                <span className="skill-badge"><FaDocker /> Docker</span>
                <span className="skill-badge">Kubernetes</span>
                <span className="skill-badge">Jenkins</span>
                <span className="skill-badge">CI/CD</span>
                <span className="skill-badge"><FaLinux /> Linux</span>
                <span className="skill-badge"><FaGit /> Git</span>
                <span className="skill-badge"><FaGithub /> GitHub</span>
              </div>
            </div>
            <div className="skills-category">
              <h3 className="skills-category-title">
                <FaReact className="skills-category-icon" /> AI / ML
              </h3>
              <div className="skills-badges">
                <span className="skill-badge">TensorFlow Lite</span>
                <span className="skill-badge">Hugging Face</span>
                <span className="skill-badge">Groq LLM</span>
                <span className="skill-badge">CNN / LSTM</span>
              </div>
            </div>
          </div>
          {/* Right Side - 3D Spline Viewer */}
          <div className="skills-3d-right">
            <div className="spline-viewer-container">
              {splineVisible ? (
                <spline-viewer
                  url="https://prod.spline.design/cDW-eTFHIyP6iUfW/scene.splinecode"
                  background="transparent"
                ></spline-viewer>
              ) : (
                <div className="spline-loading-placeholder">
                  <div className="spline-loading-spinner"></div>
                  <p>Loading 3D Scene...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      {/* Projects Section */}
      <ProjectsSection />

      {/* Certificates Section */}
      <section id="certificates" className="certificates-section reveal-on-scroll">
        <h2 className="certificates-title">Certificates & Credentials</h2>
        {(() => {
          const certCategories = [
            { key: 'all', label: 'All Certificates' },
            { key: 'oracle', label: 'Oracle' },
            { key: 'nvidia', label: 'NVIDIA' },
            { key: 'deloitte', label: 'Deloitte' },
            { key: 'other', label: 'Other' },
          ];

          const allCertificates = [
            {
              id: 'c_aws',
              title: 'AWS Cloud Practitioner Essentials',
              issuer: 'AWS',
              category: 'other',
              thumbnail: 'https://via.placeholder.com/150?text=AWS',
              fullImage: 'https://via.placeholder.com/800x600?text=AWS',
              type: 'In Progress',
              year: '2026',
            },
            {
              id: 'c_java',
              title: 'Core Java',
              issuer: 'ETS Academy',
              category: 'other',
              thumbnail: 'https://via.placeholder.com/150?text=Core+Java',
              fullImage: 'https://via.placeholder.com/800x600?text=Core+Java',
              type: 'Course Completion',
              year: '2025',
            },
            {
              id: 'c_sql',
              title: 'Database and SQL',
              issuer: 'Infosys SpringBoard',
              category: 'other',
              thumbnail: 'https://via.placeholder.com/150?text=SQL',
              fullImage: 'https://via.placeholder.com/800x600?text=SQL',
              type: 'Course Completion',
              year: '2025',
            },

            {
              id: 'c1',
              title: 'Oracle Certified Java SE 17 Developer',
              issuer: 'Oracle',
              category: 'oracle',
              thumbnail: OCPJSE17,
              fullImage: JAVASE17,
              type: 'Professional Certification',
              year: '2024',
            },
            {
              id: 'c2',
              title: 'Oracle Certified APEX Cloud Developer',
              issuer: 'Oracle',
              category: 'oracle',
              thumbnail: APEX24CDOCP,
              fullImage: APEX,
              type: 'Professional Certification',
              year: '2024',
            },
            {
              id: 'c6',
              title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
              issuer: 'Oracle',
              category: 'oracle',
              thumbnail: OCI25GAIOCP,
              fullImage: Oracle_Gen_AI,
              type: 'Professional Certification',
              year: '2025',
            },
            {
              id: 'c3',
              title: 'Fundamentals of Deep Learning',
              issuer: 'NVIDIA',
              category: 'nvidia',
              thumbnail: NVIDIA,
              fullImage: NVIDIA,
              type: 'Course Completion',
              year: '2024',
            },
            {
              id: 'c4',
              title: 'Technology Job Simulation',
              issuer: 'Deloitte',
              category: 'deloitte',
              thumbnail: Deloitte,
              fullImage: Deloitte,
              type: 'Job Simulation',
              year: '2024',
            },
            {
              id: 'c5',
              title: 'Web Development Internship',
              issuer: 'CoderOne',
              category: 'other',
              thumbnail: intership,
              fullImage: intership,
              type: 'Internship',
              year: '2023',
            },
          ];

          const [activeCertCategory, setActiveCertCategory] = useState('all');
          const [certSearchQuery, setCertSearchQuery] = useState('');
          const certificatesGridRef = useRef(null);
          const [currentCertScrollIndex, setCurrentCertScrollIndex] = useState(0);

          const filteredCerts = allCertificates.filter(c => {
            const matchesCategory = activeCertCategory === 'all' || c.category === activeCertCategory;
            const matchesSearch = c.title.toLowerCase().includes(certSearchQuery.toLowerCase()) ||
              c.issuer.toLowerCase().includes(certSearchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
          });

          const showCertNavigation = filteredCerts.length >= 3;

          const handleCertPrev = () => {
            const grid = certificatesGridRef.current;
            if (!grid) return;

            const firstCard = grid.querySelector('.certificate-card-modern');
            if (!firstCard) return;

            const cardWidth = firstCard.offsetWidth;
            const gap = 24; // 1.5rem = 24px
            const scrollAmount = cardWidth + gap;

            const maxScroll = grid.scrollWidth - grid.clientWidth;
            const currentScroll = grid.scrollLeft;
            const newScroll = Math.max(0, currentScroll - scrollAmount);
            grid.scrollTo({ left: newScroll, behavior: 'smooth' });

            const newIndex = Math.round(newScroll / scrollAmount);
            setCurrentCertScrollIndex(newIndex);
          };

          const handleCertNext = () => {
            const grid = certificatesGridRef.current;
            if (!grid) return;

            const firstCard = grid.querySelector('.certificate-card-modern');
            if (!firstCard) return;

            const cardWidth = firstCard.offsetWidth;
            const gap = 24; // 1.5rem = 24px
            const scrollAmount = cardWidth + gap;

            const maxScroll = grid.scrollWidth - grid.clientWidth;
            const currentScroll = grid.scrollLeft;
            const newScroll = Math.min(maxScroll, currentScroll + scrollAmount);
            grid.scrollTo({ left: newScroll, behavior: 'smooth' });

            const newIndex = Math.round(newScroll / scrollAmount);
            setCurrentCertScrollIndex(newIndex);
          };

          // Reset scroll when category or search changes
          useEffect(() => {
            if (certificatesGridRef.current) {
              certificatesGridRef.current.scrollLeft = 0;
              setCurrentCertScrollIndex(0);
            }
          }, [activeCertCategory, certSearchQuery, filteredCerts.length]);

          return (
            <div className="certificates-interactive">
              <div className="certificates-tabs" role="tablist" aria-label="Certificate Categories">
                {certCategories.map((cat) => (
                  <button
                    key={cat.key}
                    role="tab"
                    aria-selected={activeCertCategory === cat.key}
                    className={`certificates-tab${activeCertCategory === cat.key ? ' active' : ''}`}
                    onClick={() => setActiveCertCategory(cat.key)}
                  >
                    {cat.label}
                  </button>
                ))}
                <span className="certificates-tab-ink" data-active={activeCertCategory}></span>
              </div>

              <div className="certificates-search-wrapper">
                <input
                  type="text"
                  placeholder="Search certificates..."
                  className="certificates-search"
                  value={certSearchQuery}
                  onChange={(e) => setCertSearchQuery(e.target.value)}
                />
                <span className="certificates-count">{filteredCerts.length} certificate{filteredCerts.length !== 1 ? 's' : ''}</span>
              </div>

              <div className="certificates-grid-wrapper">
                {showCertNavigation && (
                  <button
                    className="certificates-nav-btn certificates-nav-prev"
                    onClick={handleCertPrev}
                    aria-label="Previous certificates"
                  >
                    ‹
                  </button>
                )}
                <div
                  className={`certificates-grid${filteredCerts.length >= 3 ? ' certificates-grid-scroll' : ''} innovative-certificates-grid`}
                  ref={certificatesGridRef}
                >
                  {filteredCerts.map((cert, index) => {
                    const handleMouseMove = (e) => {
                      const card = e.currentTarget;
                      const rect = card.getBoundingClientRect();
                      const x = e.clientX - rect.left;
                      const y = e.clientY - rect.top;
                      const centerX = rect.width / 2;
                      const centerY = rect.height / 2;
                      const rotateX = (y - centerY) / 10;
                      const rotateY = (centerX - x) / 10;
                      card.style.setProperty('--mouse-x', `${rotateY}deg`);
                      card.style.setProperty('--mouse-y', `${rotateX}deg`);
                    };

                    const handleMouseLeave = (e) => {
                      const card = e.currentTarget;
                      card.style.setProperty('--mouse-x', '0deg');
                      card.style.setProperty('--mouse-y', '0deg');
                    };

                    return (
                      <div
                        className="certificate-card-modern innovative-certificate-card"
                        key={cert.id}
                        style={{ '--card-index': index }}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                      >
                        <div className="innovative-certificate-glow"></div>
                        <div className="certificate-card-image-wrapper">
                          <img src={cert.thumbnail} alt={cert.title} className="certificate-card-img" loading="lazy" />
                          <div className="certificate-card-overlay">
                            <button
                              className="certificate-view-btn"
                              onClick={() => { setModalImg(cert.fullImage); setModalOpen(true); }}
                            >
                              <span>👁️</span> View Full
                            </button>
                          </div>
                        </div>
                        <div className="certificate-card-content">
                          <div className="certificate-card-badges">
                            <span className="certificate-badge-type">{cert.type}</span>
                            <span className="certificate-badge-year">{cert.year}</span>
                          </div>
                          <h3 className="certificate-card-title">{cert.title}</h3>
                          <p className="certificate-card-issuer">Issued by <strong>{cert.issuer}</strong></p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {showCertNavigation && (
                  <button
                    className="certificates-nav-btn certificates-nav-next"
                    onClick={handleCertNext}
                    aria-label="Next certificates"
                  >
                    ›
                  </button>
                )}
              </div>
            </div>
          );
        })()}
      </section>

      {/* Achievements & Activities Section */}
      <section id="achievements" className="achievements-section reveal-on-scroll">
        <h2 className="achievements-title">Achievements & Activities</h2>
        {(() => {
          const achievementTypes = [
            { key: 'all', label: 'All Achievements' },
            { key: 'hackathon', label: 'Hackathons' },
            { key: 'competition', label: 'Competitions' },
            { key: 'award', label: 'Awards' },
            { key: 'activity', label: 'Activities' },
          ];

          const allAchievements = [
            {
              id: 'a2',
              title: 'Solved 200+ DSA problems on LeetCode',
              description: 'Earned the 50 Days Badge in 2025 and 2026 for consistent problem-solving and algorithmic thinking.',
              type: 'activity',
              category: 'activity',
              image: 'https://via.placeholder.com/400x300?text=LeetCode',
              year: '2025-26',
              position: 'Badge Winner',
              icon: '💻',
            },
            {
              id: 'a3',
              title: '1st Place, Ideathon 2025',
              description: 'Secured 1st place in the university Ideathon by pitching a novel AI-driven solution.',
              type: 'competition',
              category: 'competition',
              image: 'https://via.placeholder.com/400x300?text=Ideathon',
              year: '2025',
              position: '1st Place',
              icon: '🥇',
            },
            {
              id: 'a4',
              title: '1st Place, Proof of Concept 2025',
              description: 'Won 1st place for delivering a highly functional and scalable proof of concept.',
              type: 'competition',
              category: 'competition',
              image: 'https://via.placeholder.com/400x300?text=POC',
              year: '2025',
              position: '1st Place',
              icon: '🏅',
            },

            {
              id: 'a1',
              title: 'KEC Hackathon Winner',
              description: 'Secured 2nd place at the KEC Hackathon for delivering a high-impact solution with strong problem solving, teamwork, and end to end implementation.',
              type: 'hackathon',
              category: 'hackathon',
              image: KEC_Hackthon,
              year: '2024',
              position: '2nd Place',
              icon: '🏆',
            },
          ];

          const [activeAchievementType, setActiveAchievementType] = useState('all');
          const [achievementSearchQuery, setAchievementSearchQuery] = useState('');
          const achievementsGridRef = useRef(null);
          const [currentAchievementScrollIndex, setCurrentAchievementScrollIndex] = useState(0);

          const filteredAchievements = allAchievements.filter(a => {
            const matchesType = activeAchievementType === 'all' || a.category === activeAchievementType;
            const matchesSearch = a.title.toLowerCase().includes(achievementSearchQuery.toLowerCase()) ||
              a.description.toLowerCase().includes(achievementSearchQuery.toLowerCase());
            return matchesType && matchesSearch;
          });

          const showAchievementNavigation = filteredAchievements.length >= 3;

          const handleAchievementPrev = () => {
            const grid = achievementsGridRef.current;
            if (!grid) return;

            const firstCard = grid.querySelector('.achievement-card-modern');
            if (!firstCard) return;

            const cardWidth = firstCard.offsetWidth;
            const gap = 24; // 1.5rem = 24px
            const scrollAmount = cardWidth + gap;

            const maxScroll = grid.scrollWidth - grid.clientWidth;
            const currentScroll = grid.scrollLeft;
            const newScroll = Math.max(0, currentScroll - scrollAmount);
            grid.scrollTo({ left: newScroll, behavior: 'smooth' });

            const newIndex = Math.round(newScroll / scrollAmount);
            setCurrentAchievementScrollIndex(newIndex);
          };

          const handleAchievementNext = () => {
            const grid = achievementsGridRef.current;
            if (!grid) return;

            const firstCard = grid.querySelector('.achievement-card-modern');
            if (!firstCard) return;

            const cardWidth = firstCard.offsetWidth;
            const gap = 24; // 1.5rem = 24px
            const scrollAmount = cardWidth + gap;

            const maxScroll = grid.scrollWidth - grid.clientWidth;
            const currentScroll = grid.scrollLeft;
            const newScroll = Math.min(maxScroll, currentScroll + scrollAmount);
            grid.scrollTo({ left: newScroll, behavior: 'smooth' });

            const newIndex = Math.round(newScroll / scrollAmount);
            setCurrentAchievementScrollIndex(newIndex);
          };

          // Reset scroll when category or search changes
          useEffect(() => {
            if (achievementsGridRef.current) {
              achievementsGridRef.current.scrollLeft = 0;
              setCurrentAchievementScrollIndex(0);
            }
          }, [activeAchievementType, achievementSearchQuery, filteredAchievements.length]);

          return (
            <div className="achievements-interactive">
              <div className="achievements-tabs" role="tablist" aria-label="Achievement Types">
                {achievementTypes.map((type) => (
                  <button
                    key={type.key}
                    role="tab"
                    aria-selected={activeAchievementType === type.key}
                    className={`achievements-tab${activeAchievementType === type.key ? ' active' : ''}`}
                    onClick={() => setActiveAchievementType(type.key)}
                  >
                    {type.label}
                  </button>
                ))}
                <span className="achievements-tab-ink" data-active={activeAchievementType}></span>
              </div>

              <div className="achievements-search-wrapper">
                <input
                  type="text"
                  placeholder="Search achievements..."
                  className="achievements-search"
                  value={achievementSearchQuery}
                  onChange={(e) => setAchievementSearchQuery(e.target.value)}
                />
                <span className="achievements-count">{filteredAchievements.length} achievement{filteredAchievements.length !== 1 ? 's' : ''}</span>
              </div>

              <div className="achievements-grid-wrapper">
                {showAchievementNavigation && (
                  <button
                    className="achievements-nav-btn achievements-nav-prev"
                    onClick={handleAchievementPrev}
                    aria-label="Previous achievements"
                  >
                    ‹
                  </button>
                )}
                <div
                  className={`achievements-grid${filteredAchievements.length >= 3 ? ' achievements-grid-scroll' : ''} innovative-achievements-grid`}
                  ref={achievementsGridRef}
                >
                  {filteredAchievements.length === 0 ? (
                    <div className="achievement-empty">No achievements found in this category.</div>
                  ) : (
                    filteredAchievements.map((achievement, index) => {
                      const handleMouseMove = (e) => {
                        const card = e.currentTarget;
                        const rect = card.getBoundingClientRect();
                        const x = e.clientX - rect.left;
                        const y = e.clientY - rect.top;
                        const centerX = rect.width / 2;
                        const centerY = rect.height / 2;
                        const rotateX = (y - centerY) / 10;
                        const rotateY = (centerX - x) / 10;
                        card.style.setProperty('--mouse-x', `${rotateY}deg`);
                        card.style.setProperty('--mouse-y', `${rotateX}deg`);
                      };

                      const handleMouseLeave = (e) => {
                        const card = e.currentTarget;
                        card.style.setProperty('--mouse-x', '0deg');
                        card.style.setProperty('--mouse-y', '0deg');
                      };

                      return (
                        <div
                          className="achievement-card-modern innovative-achievement-card"
                          key={achievement.id}
                          style={{ '--card-index': index }}
                          onMouseMove={handleMouseMove}
                          onMouseLeave={handleMouseLeave}
                        >
                          <div className="innovative-achievement-glow"></div>
                          <div className="achievement-card-header">
                            <div className="achievement-icon-large">{achievement.icon}</div>
                            <div className="achievement-card-badges">
                              <span className="achievement-badge-position">{achievement.position}</span>
                              <span className="achievement-badge-year">{achievement.year}</span>
                            </div>
                          </div>
                          <div className="achievement-card-image-wrapper">
                            <img src={achievement.image} alt={achievement.title} className="achievement-card-img" loading="lazy" />
                            <div className="achievement-card-overlay">
                              <button
                                className="achievement-view-btn"
                                onClick={() => { setModalImg(achievement.image); setModalOpen(true); }}
                              >
                                <span>👁️</span> View
                              </button>
                            </div>
                          </div>
                          <div className="achievement-card-content">
                            <h3 className="achievement-card-title">{achievement.title}</h3>
                            <p className="achievement-card-description">{achievement.description}</p>
                            <div className="achievement-card-footer">
                              <span className="achievement-type-badge">{achievement.type}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
                {showAchievementNavigation && (
                  <button
                    className="achievements-nav-btn achievements-nav-next"
                    onClick={handleAchievementNext}
                    aria-label="Next achievements"
                  >
                    ›
                  </button>
                )}
              </div>
            </div>
          );
        })()}
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section contact-modern reveal-on-scroll">
        <div className="contact-card innovative-contact-card">
          <div className="innovative-contact-glow"></div>
          <div className="contact-modern-container">
            {/* Left Side: Info */}
            <div className="contact-modern-left">
              <h2 className="contact-modern-title">Contact <span style={{ color: '#ff4081' }}>Me</span></h2>
              <h3 className="contact-modern-subtitle">Let's Work Together</h3>
              <p className="contact-modern-desc">
                Have a project in mind, hiring for a role, or just want to say hello? I'm always open to connecting with fellow developers, recruiters, and tech enthusiasts.<br />
                I'm currently open to work actively seeking full-time roles, internships, and freelance opportunities in software development, full-stack engineering, or DevOps. If you're looking for someone who's passionate about building clean, scalable applications and contributing to real-world solutions, let's connect!<br />
                Whether it's about job openings, collaborations, or tech discussions, feel free to reach out. I'll get back to you as soon as possible!
              </p>
              <div className="contact-modern-details">
                <div className="contact-modern-detail"><span className="contact-modern-icon">➤</span> <span style={{ color: '#ff8a00' }}>shandeepgeek@gmail.com</span></div>
                <div className="contact-modern-detail"><span className="contact-modern-icon">📞</span> <span style={{ color: '#ff8a00' }}>+91 7010161033</span></div>
              </div>
              <div className="contact-modern-socials">
                <a href="https://www.facebook.com/sugushandeep.sugushandeep/" className="contact-modern-social facebook"><span><FaFacebook /></span></a>
                <a href="https://x.com/shandeepgeek?t=JIwUbx-gpZ5b18sZxKKZng&s=09" className="contact-modern-social twitter"><span><FaTwitter /></span></a>
                <a href="https://www.instagram.com/shandeep._/?next=%2F&hl=en" className="contact-modern-social instagram"><span><FaInstagram /></span></a>
                <a href="https://www.linkedin.com/in/shandeep-sugumar-bb5203220/" className="contact-modern-social linkedin"><span><FaLinkedin /></span></a>
              </div>
            </div>
            {/* Right Side: Form */}
            <form className="contact-modern-form" onSubmit={handleContactSubmit}>
              <input type="text" name="from_name" placeholder="Enter Your Name" className="contact-modern-input" required />
              <input type="email" name="from_email" placeholder="Enter Your Email" className="contact-modern-input" required />
              <input type="text" name="subject" placeholder="Enter Your Subject" className="contact-modern-input" required />
              <textarea name="message" placeholder="Enter Your Message" className="contact-modern-textarea" required></textarea>
              <button type="submit" className="contact-modern-btn">Submit</button>
            </form>
          </div>
        </div>
      </section>
      <footer className="footer">© 2025 Shandeep Sugumar | Portfolio. All rights reserved.</footer>
    </div>
  );
}

export default Home;
