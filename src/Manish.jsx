import React, { useState, useEffect } from 'react';
import { Sun, Moon, Briefcase, User, Code, Mail, Menu, X, ArrowRight } from 'lucide-react';

// --- Custom Colors based on the provided palette ---
const ACCENT_COLOR = '#5C8374'; // Sage Green - Primary highlight
const DARK_BG_MAIN = '#040D12'; // Deep Black/Navy - Main dark background
const DARK_BG_SECONDARY = '#183D3D'; // Dark Teal - Card/Secondary background
const LIGHT_ACCENT = '#93B1A6'; // Light Blue-Gray - Text/Light mode elements

/**
 * * Helper function for smooth scrolling
 */
const scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

/**
 * Theme Toggle Component
 */
const ThemeToggle = ({ theme, toggleTheme }) => (
  <button
    onClick={toggleTheme}
    className="p-3 rounded-full transition-colors duration-300 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2"
    style={{
      backgroundColor: theme === 'dark' ? DARK_BG_SECONDARY : LIGHT_ACCENT,
      color: theme === 'dark' ? LIGHT_ACCENT : DARK_BG_MAIN,
      '--tw-ring-color': ACCENT_COLOR, // Using custom CSS variable for ring
    }}
    aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
  >
    {theme === 'dark' ? (
      <Sun className="w-6 h-6" style={{ color: LIGHT_ACCENT }} />
    ) : (
      <Moon className="w-6 h-6" style={{ color: DARK_BG_MAIN }} />
    )}
  </button>
);

/**
 * Navigation Bar Component
 */
const Navbar = ({ theme, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const navItems = [
    { id: 'hero', name: 'Home' },
    { id: 'about', name: 'About' },
    { id: 'projects', name: 'Projects' },
    { id: 'contact', name: 'Contact' },
  ];

  return (
    <header 
      className="sticky top-0 z-50 backdrop-blur-md shadow-lg transition-colors duration-300"
      style={{ 
        backgroundColor: theme === 'dark' ? `${DARK_BG_MAIN}E6` : `rgba(255, 255, 255, 0.9)`,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a 
            href="#hero" 
            className="text-2xl font-extrabold tracking-wider transition-colors duration-300 transform hover:scale-105"
            style={{ color: ACCENT_COLOR }}
            onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}
          >
            Manish Choudhary
          </a>

          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
                className="font-medium text-lg relative group transition duration-300"
                style={{ color: theme === 'dark' ? LIGHT_ACCENT : DARK_BG_MAIN }}
              >
                {item.name}
                <span 
                  className="absolute bottom-0 left-0 w-full h-0.5 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  style={{ backgroundColor: ACCENT_COLOR }}
                ></span>
              </a>
            ))}
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg transition"
              style={{ color: theme === 'dark' ? LIGHT_ACCENT : DARK_BG_MAIN, backgroundColor: theme === 'dark' ? DARK_BG_SECONDARY : LIGHT_ACCENT }}
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div 
          className="md:hidden border-t"
          style={{ backgroundColor: theme === 'dark' ? DARK_BG_MAIN : 'white', borderColor: theme === 'dark' ? DARK_BG_SECONDARY : LIGHT_ACCENT }}
        >
          <nav className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => { e.preventDefault(); scrollToSection(item.id); setIsOpen(false); }}
                className="block px-3 py-2 rounded-md text-base font-medium hover:scale-[1.02] transition"
                style={{ 
                  color: theme === 'dark' ? LIGHT_ACCENT : DARK_BG_MAIN, 
                  backgroundColor: theme === 'dark' ? DARK_BG_SECONDARY : 'white',
                  '--tw-bg-opacity': theme === 'dark' ? 0.5 : 1,
                }}
              >
                {item.name}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

/**
 * Hero Section Component
 */
const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section 
      id="hero" 
      className="py-20 md:py-32 flex items-center min-h-[90vh] transition-colors duration-500"
      style={{ backgroundColor: DARK_BG_MAIN }} // Fixed dark background for the Hero section for impact
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div 
          className={`transition-all duration-1000 ease-out ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <p className="text-xl font-medium mb-2" style={{ color: ACCENT_COLOR }}>Hello, I am</p>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
            Manish Choudhary
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold mb-8" style={{ color: LIGHT_ACCENT }}>
            A <span style={{ color: ACCENT_COLOR }}>Full Stack Developer</span>
          </h2>
          <p className="text-lg mb-10 max-w-lg text-gray-300">
            Passionate about building **modern web applications**. Expert in delivering end-to-end solutions using React, Node.js, and database technologies.
          </p>
          <div className="flex space-x-4">
            <button
              onClick={() => scrollToSection('projects')}
              className="flex items-center px-6 py-3 text-white font-semibold rounded-xl shadow-xl hover:shadow-2xl transition duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-offset-2"
              style={{ backgroundColor: ACCENT_COLOR, '--tw-ring-color': ACCENT_COLOR, '--tw-ring-offset-color': DARK_BG_MAIN }}
            >
              View Projects
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
            {/* CV Download (Placeholder) */}
            <a
              href="/manish_choudhary_cv.pdf"
              download
              className="flex items-center px-6 py-3 border-2 font-semibold rounded-xl hover:scale-105 transition duration-300"
              style={{ borderColor: ACCENT_COLOR, color: ACCENT_COLOR, '--tw-ring-color': ACCENT_COLOR }}
            >
              Download CV
            </a>
          </div>
        </div>
        
        {/* Image Placeholder with Motion */}
        <div 
          className={`hidden md:flex justify-center transition-all duration-1000 ease-out ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
        >
          <div 
            className="w-80 h-80 rounded-full flex items-center justify-center shadow-2xl relative overflow-hidden animate-pulse-slow"
            style={{ 
              backgroundColor: DARK_BG_SECONDARY, 
              boxShadow: `0 0 40px 10px ${ACCENT_COLOR}55`
            }}
          >
            {/* Simple geometric pattern for modern look */}
            <div 
              className="absolute w-40 h-40 rounded-xl transform rotate-45"
              style={{ backgroundColor: `${ACCENT_COLOR}30` }}
            ></div>
            <User className="w-32 h-32 z-10" style={{ color: ACCENT_COLOR }} strokeWidth={1} />
            <span className="absolute bottom-10 right-10 text-xl font-bold text-white z-20">FSD</span>
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * Section Title Helper Component
 */
const SectionTitle = ({ icon: Icon, title, subtitle }) => (
  <div className="text-center mb-12">
    <Icon className="w-10 h-10 mx-auto mb-3" style={{ color: ACCENT_COLOR }} />
    <h3 className="text-4xl font-bold mb-2 text-gray-900 dark:text-white">{title}</h3>
    <p className="text-lg text-gray-500 dark:text-gray-400">{subtitle}</p>
  </div>
);

/**
 * About Section Component
 */
const About = () => {
  const skills = [
    { name: 'React & Redux', level: '95%' },
    { name: 'Node.js & Express', level: '90%' },
    { name: 'TypeScript & JavaScript', level: '95%' },
    { name: 'MongoDB & PostgreSQL', level: '85%' },
    { name: 'Tailwind CSS & SCSS', level: '92%' },
    { name: 'AWS/Docker/CI/CD', level: '80%' },
  ];

  const SkillBar = ({ name, level }) => (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-base font-medium text-gray-900 dark:text-white">{name}</span>
        <span className="text-sm font-medium" style={{ color: ACCENT_COLOR }}>{level}</span>
      </div>
      <div className="w-full rounded-full h-2.5" style={{ backgroundColor: LIGHT_ACCENT }}>
        <div
          className="h-2.5 rounded-full transition-all duration-1000 ease-out"
          style={{ width: level, backgroundColor: ACCENT_COLOR }}
        ></div>
      </div>
    </div>
  );

  return (
    <section id="about" className="py-20 transition-colors duration-300" style={{ backgroundColor: LIGHT_ACCENT, color: DARK_BG_MAIN }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          icon={User} 
          title="About Me" 
          subtitle="Discover my journey, skills, and passion." 
        />
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Detailed Description */}
          <div className="text-gray-800 dark:text-gray-300 transition-colors duration-300">
            <p className="text-xl mb-6 leading-relaxed">
              Working as a Full Stack Developer for the past **5 years**. I have built scalable and high-performance web applications for various startups and large companies.
            </p>
            <p className="mb-6 leading-relaxed">
              My main focus is on creating **user-centric frontend** using React and modern JavaScript frameworks, while designing robust and secure APIs using Node.js/Express for the backend. I am comfortable working with both MongoDB and SQL databases.
            </p>
            <p className="leading-relaxed">
              I am keen on solving complex problems and always eager to learn new technologies. Maintaining code quality and best practices is my priority.
            </p>
          </div>

          {/* Skills/Progress Bars */}
          <div>
            <h4 className="text-2xl font-semibold mb-6 border-b pb-2" style={{ borderColor: ACCENT_COLOR }}>
              Technical Skills
            </h4>
            <div className="space-y-4">
              {skills.map((skill) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * Projects Section Component
 */
const Projects = () => {
  const projectList = [
    {
      title: 'E-commerce Dashboard',
      description: 'A fully-featured admin dashboard built using modern React/Redux and Node.js API. Features real-time data visualization and inventory management.',
      tech: ['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
      link: '#',
    },
    {
      title: 'Real-Time Chat Application',
      description: 'Built with Socket.IO, this application allows users to send and receive instant messages. Scalable backend with MongoDB and integrated push notifications.',
      tech: ['React', 'Socket.IO', 'Express', 'MongoDB'],
      link: '#',
    },
    {
      title: 'Toolkit API Service',
      description: 'A micro-service architecture handling various utilities for multiple clients. Utilized AWS Lambda, DynamoDB, and Serverless Framework for high availability.',
      tech: ['TypeScript', 'AWS Lambda', 'DynamoDB', 'Serverless'],
      link: '#',
    },
  ];

  const ProjectCard = ({ title, description, tech, link }) => (
    <div 
      className="p-6 rounded-xl shadow-lg transition duration-500 transform hover:scale-[1.03] hover:shadow-2xl group"
      style={{ backgroundColor: LIGHT_ACCENT, borderTop: `4px solid ${ACCENT_COLOR}` }} // Light Card BG for contrast
    >
      <h4 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-gray-700 transition">{title}</h4>
      <p className="text-gray-600 mb-4">{description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {tech.map((t) => (
          <span 
            key={t} 
            className="px-3 py-1 text-sm font-medium rounded-full transition"
            style={{ 
              backgroundColor: ACCENT_COLOR, 
              color: DARK_BG_MAIN, 
              opacity: 0.8,
            }}
          >
            {t}
          </span>
        ))}
      </div>
      <a 
        href={link} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="flex items-center font-semibold hover:underline transition"
        style={{ color: ACCENT_COLOR }}
      >
        View Live / GitHub
        <ArrowRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
      </a>
    </div>
  );

  return (
    <section id="projects" className="py-20 transition-colors duration-300" style={{ backgroundColor: DARK_BG_MAIN }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          icon={Briefcase} 
          title="Projects" 
          subtitle="My best Full Stack works that I have built." 
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectList.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a
            href="#" // Placeholder for a 'View All' link
            className="inline-flex items-center px-8 py-3 text-lg font-semibold border-2 text-white rounded-xl hover:bg-opacity-90 transition duration-300"
            style={{ 
              borderColor: ACCENT_COLOR, 
              backgroundColor: ACCENT_COLOR, 
              color: DARK_BG_MAIN, // Text color should contrast with ACCENT_COLOR
            }}
          >
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
};

/**
 * Contact Section Component
 */
const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Sending message...');
    
    // Simulate API call delay
    setTimeout(() => {
      console.log('Form data submitted:', formData);
      setStatus('Thank you! Your message has been sent successfully.');
      setFormData({ name: '', email: '', message: '' });
    }, 2000);
  };

  const cardStyle = { 
    backgroundColor: DARK_BG_SECONDARY, 
    color: LIGHT_ACCENT,
    boxShadow: `0 4px 6px -1px ${ACCENT_COLOR}20, 0 2px 4px -2px ${ACCENT_COLOR}20`
  };
  const inputStyle = {
    backgroundColor: DARK_BG_MAIN,
    borderColor: ACCENT_COLOR,
    color: 'white',
    '--tw-ring-color': ACCENT_COLOR,
  };

  return (
    <section id="contact" className="py-20 transition-colors duration-300" style={{ backgroundColor: DARK_BG_MAIN }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          icon={Mail} 
          title="Contact Me" 
          subtitle="Let's build something amazing. I'm available to discuss your projects." 
        />
        
        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Contact Details */}
          <div className="space-y-8 p-6 rounded-xl shadow-inner transition-shadow duration-500" style={cardStyle}>
            <h4 className="text-2xl font-bold text-white">Contact Details</h4>
            
            <div className="flex items-center space-x-4">
              <Mail className="w-6 h-6 flex-shrink-0" style={{ color: ACCENT_COLOR }} />
              <div>
                <p className="text-gray-400">Email</p>
                <a href="mailto:manish.fsd@example.com" className="text-white font-medium hover:opacity-80 transition">manish.fsd@example.com</a>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Code className="w-6 h-6 flex-shrink-0" style={{ color: ACCENT_COLOR }} />
              <div>
                <p className="text-gray-400">Profile</p>
                <a href="#" target="_blank" rel="noopener noreferrer" className="text-white font-medium hover:opacity-80 transition">GitHub / LinkedIn (Placeholder)</a>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <User className="w-6 h-6 flex-shrink-0" style={{ color: ACCENT_COLOR }} />
              <div>
                <p className="text-gray-400">Location</p>
                <p className="text-white font-medium">New Delhi, India</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-6 rounded-xl shadow-lg transition-shadow duration-500" style={cardStyle}>
            <h4 className="text-2xl font-bold text-white mb-6">Send Me a Message</h4>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:border-transparent transition"
                  style={inputStyle}
                  placeholder="Your Full Name"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:border-transparent transition"
                  style={inputStyle}
                  placeholder="Your Email Address"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:border-transparent transition"
                  style={inputStyle}
                  placeholder="What would you like to discuss?"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 text-lg font-semibold rounded-lg shadow-md hover:opacity-90 transition duration-300 focus:outline-none focus:ring-4 focus:ring-offset-2"
                style={{ backgroundColor: ACCENT_COLOR, color: DARK_BG_MAIN, '--tw-ring-color': ACCENT_COLOR, '--tw-ring-offset-color': DARK_BG_MAIN }}
              >
                Send Message
              </button>
              
              {status && (
                <p className={`mt-3 text-sm font-medium ${status.includes('Thank you') ? 'text-green-400' : 'text-yellow-400'}`}>
                  {status}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * Footer Component
 */
const Footer = () => (
  <footer 
    className="py-6 border-t"
    style={{ backgroundColor: DARK_BG_MAIN, borderColor: DARK_BG_SECONDARY }}
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <p className="text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} Manish Choudhary | Full Stack Developer Portfolio.
      </p>
      <p className="text-gray-500 text-xs mt-1">
        Built with React and Tailwind CSS.
      </p>
    </div>
  </footer>
);


/**
 * Main App Component
 */
const Manish = () => {
  // Initialize theme state from localStorage or default to 'dark'
  const [theme, setTheme] = useState(() => {
    // Only use 'dark' for the new theme to ensure the deep black/teal colors show by default
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'dark';
  });

  // Apply theme class to the document root and update localStorage
  useEffect(() => {
    const root = document.documentElement;
    // We adjust theme logic to use the new DARK_BG_MAIN for dark mode and standard white for light mode
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
      root.style.backgroundColor = DARK_BG_MAIN;
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
      root.style.backgroundColor = 'white';
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    // The main container sets the overall background and text color based on the theme
    <div 
      className="min-h-screen font-sans transition-colors duration-500"
      style={{ 
        backgroundColor: theme === 'dark' ? DARK_BG_MAIN : 'white', 
        color: theme === 'dark' ? 'white' : DARK_BG_MAIN 
      }}
    >
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
};

export default Manish;
