import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [activeSection, setActiveSection] = useState('home');
    const [menuOpen, setMenuOpen] = useState(false);

    // Scroll to section
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setActiveSection(sectionId);
            setMenuOpen(false); // Close menu on click
        }
    };

    // Highlight active section on scroll
    useEffect(() => {
        const handleScroll = () => {
            const sections = ['home', 'about', 'education', 'cv', 'projects', 'contact'];
            const scrollPosition = window.scrollY + 100;

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const offsetTop = element.offsetTop;
                    const offsetBottom = offsetTop + element.offsetHeight;
                    if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className='navbar-container'>
            {/* Logo */}
            <a
                href='#home'
                className='portfolio-logo'
                onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('home');
                }}
            >
                My Portfolio
            </a>

            {/* Hamburger */}
            <button
                className={`hamburger ${menuOpen ? 'open' : ''}`}
                onClick={() => setMenuOpen(!menuOpen)}
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

            {/* Navbar links */}
            <nav className={`navbar ${menuOpen ? 'active' : ''}`}>
                {['home', 'about', 'education', 'cv', 'projects', 'contact'].map((section) => (
                    <a
                        key={section}
                        href={`#${section}`}
                        className={`navlinks ${activeSection === section ? 'active' : ''}`}
                        onClick={(e) => {
                            e.preventDefault();
                            scrollToSection(section);
                        }}
                    >
                        {section.charAt(0).toUpperCase() + section.slice(1)}
                    </a>
                ))}
            </nav>
        </header>
    );
};

export default Navbar;
