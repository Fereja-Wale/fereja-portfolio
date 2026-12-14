
import React, { useState, useRef, useEffect } from 'react';

// React Icons
import { Icon } from 'react-icons-kit';
import { ic_code } from 'react-icons-kit/md/ic_code';
import { mail } from 'react-icons-kit/feather/mail';
import { linkedin } from 'react-icons-kit/feather/linkedin';
import { github } from 'react-icons-kit/feather/github';
import { messageCircle } from 'react-icons-kit/feather/messageCircle';
import { x } from 'react-icons-kit/feather/x';
import { menu } from 'react-icons-kit/feather/menu';

// Tippy.js
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

// Framer Motion
import { motion } from 'framer-motion';

export const Navbar = ({ setLoginModal }) => {
  const [toggle, setToggle] = useState(false);
  const [hireMenuOpen, setHireMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  // WhatsApp contact details
  const phoneNumber = '251912647374';
  const whatsappUrl = `https://wa.me/${phoneNumber}`;

  const linkedinUrl =
    'https://www.linkedin.com/in/fereja-wale-a1ab49279/';

  const githubUrl =
    'https://github.com/Fereja-Wale';

  const handleToggle = () => {
    setToggle((previous) => !previous);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setHireMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <nav className={!toggle ? 'navbar' : 'navbar expanded'}>

      {/* Logo */}
      <div className="logo">
        <span className="logo-icon">
          <Icon icon={ic_code} size={72} />
        </span>
        <h6 className="logo-text">FEREJA</h6>
      </div>

      {/* Social Links */}
      <div className={!toggle ? 'social-links' : 'social-links expanded'}>

        {/* LinkedIn */}
        <Tippy content="LinkedIn">
          <a
            className="social-icon"
            target="_blank"
            rel="noopener noreferrer"
            href={linkedinUrl}
          >
            <Icon icon={linkedin} size={22} />
            {toggle && (
              <span className="social-icon-text">LinkedIn</span>
            )}
          </a>
        </Tippy>

        {/* GitHub */}
        <Tippy content="GitHub">
          <a
            className="social-icon"
            target="_blank"
            rel="noopener noreferrer"
            href={githubUrl}
          >
            <Icon icon={github} size={22} />
            {toggle && (
              <span className="social-icon-text">GitHub</span>
            )}
          </a>
        </Tippy>

        {/* WhatsApp */}
        <Tippy content="WhatsApp">
          <a
            className="social-icon"
            target="_blank"
            rel="noopener noreferrer"
            href={whatsappUrl}
          >
            <Icon icon={messageCircle} size={22} />
            {toggle && (
              <span className="social-icon-text">WhatsApp</span>
            )}
          </a>
        </Tippy>

        {/* Email */}
        <Tippy content="Email">
          <a
            className="social-icon"
            href="mailto:ferejawale@gmail.com"
          >
            <Icon icon={mail} size={22} />
            {toggle && (
              <span className="social-icon-text">Email</span>
            )}
          </a>
        </Tippy>

        {/* Hire Me Dropdown */}
        <div
          ref={dropdownRef}
          style={{
            position: 'relative',
            display: 'inline-block',
          }}
        >
          <motion.button
            className="admin-login"
            onClick={() => setHireMenuOpen((previous) => !previous)}
            whileTap={{ scale: 0.9 }}
          >
            Hire Me ▾
          </motion.button>

          {hireMenuOpen && (
            <div
              style={{
                position: 'absolute',
                right: 0,
                top: '115%',
                backgroundColor: '#0f172a',
                border: '1px solid #38bdf8',
                borderRadius: '8px',
                padding: '8px',
                minWidth: '165px',
                zIndex: 1000,
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.35)',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >

              {/* WhatsApp Dropdown Link */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setHireMenuOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 12px',
                  color: '#f8fafc',
                  textDecoration: 'none',
                  borderRadius: '6px',
                  backgroundColor: 'rgba(34, 197, 94, 0.15)',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                }}
              >
                <Icon
                  icon={messageCircle}
                  size={18}
                  style={{ color: '#22c55e' }}
                />
                <span>WhatsApp</span>
              </a>

              {/* Email Dropdown Link */}
              <a
                href="mailto:ferejawale@gmail.com"
                onClick={() => setHireMenuOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 12px',
                  color: '#f8fafc',
                  textDecoration: 'none',
                  borderRadius: '6px',
                  backgroundColor: 'rgba(56, 189, 248, 0.15)',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                }}
              >
                <Icon
                  icon={mail}
                  size={18}
                  style={{ color: '#38bdf8' }}
                />
                <span>Email</span>
              </a>

            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="toggler" onClick={handleToggle}>
        {!toggle ? (
          <Icon icon={menu} size={28} />
        ) : (
          <Icon icon={x} size={28} />
        )}
      </div>

    </nav>
  );
};
