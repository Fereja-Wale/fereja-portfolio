
import React, { useState, useRef, useEffect } from 'react';
import { Icon } from 'react-icons-kit';

import { ic_code } from 'react-icons-kit/md/ic_code';
import { mail } from 'react-icons-kit/feather/mail';
import { linkedin } from 'react-icons-kit/feather/linkedin';
import { github } from 'react-icons-kit/feather/github';
import { messageCircle } from 'react-icons-kit/feather/messageCircle';
import { x } from 'react-icons-kit/feather/x';
import { menu } from 'react-icons-kit/feather/menu';

import { motion, AnimatePresence } from 'framer-motion';

export const Navbar = ({ setLoginModal }) => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [hireMenuOpen, setHireMenuOpen] = useState(false);

    const dropdownRef = useRef(null);

    const phoneNumber = '251912647374';
    const whatsappUrl = `https://wa.me/${phoneNumber}`;
    const linkedinUrl = 'https://www.linkedin.com/in/fereja-wale-a1ab49279/';
    const githubUrl = 'https://github.com/Fereja-Wale';
    const emailUrl = 'mailto:ferejawale@gmail.com';

    const socialLinks = [
        { name: 'LinkedIn', icon: linkedin, url: linkedinUrl },
        { name: 'GitHub', icon: github, url: githubUrl },
        { name: 'WhatsApp', icon: messageCircle, url: whatsappUrl },
        { name: 'Email', icon: mail, url: emailUrl }
    ];

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setHireMenuOpen(false);
            }
        };

        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                setMobileOpen(false);
                setHireMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscape);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, []);

    const closeMobileMenu = () => {
        setMobileOpen(false);
        setHireMenuOpen(false);
    };

    return (
        <>
            <style>{`
                .navbar-premium {
                    position: sticky;
                    top: 0;
                    z-index: 999;
                    width: 100%;
                    min-height: 82px;
                    padding: 0 7%;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    background: rgba(7, 17, 37, 0.94);
                    backdrop-filter: blur(18px);
                    -webkit-backdrop-filter: blur(18px);
                    border-bottom: 1px solid rgba(148, 163, 184, 0.12);
                    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
                    font-family: 'Roboto', sans-serif;
                }

                .navbar-premium *,
                .navbar-premium *::before,
                .navbar-premium *::after {
                    box-sizing: border-box;
                }

                /* Logo */
                .navbar-premium .brand {
                    display: flex;
                    align-items: center;
                    gap: 11px;
                    text-decoration: none;
                    color: #f8fafc;
                    flex-shrink: 0;
                }

                .navbar-premium .brand-icon {
                    width: 43px;
                    height: 43px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #38bdf8;
                    background: rgba(56, 189, 248, 0.09);
                    border: 1px solid rgba(56, 189, 248, 0.22);
                    border-radius: 12px;
                    transition: all 0.3s ease;
                }

                .navbar-premium .brand:hover .brand-icon {
                    background: rgba(56, 189, 248, 0.18);
                    border-color: #38bdf8;
                    transform: rotate(-5deg);
                    box-shadow: 0 0 20px rgba(56, 189, 248, 0.15);
                }

                .navbar-premium .brand-name {
                    margin: 0;
                    font-size: 19px;
                    font-weight: 800;
                    letter-spacing: 2.5px;
                    color: #f8fafc;
                }

                .navbar-premium .brand-name span {
                    color: #38bdf8;
                }

                /* Desktop navigation */
                .navbar-premium .nav-actions {
                    display: flex;
                    align-items: center;
                    gap: 25px;
                }

                .navbar-premium .social-links {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }

                .navbar-premium .social-icon {
                    width: 42px;
                    height: 42px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #a8b6c9;
                    background: rgba(148, 163, 184, 0.06);
                    border: 1px solid rgba(148, 163, 184, 0.10);
                    border-radius: 12px;
                    text-decoration: none;
                    transition: all 0.25s ease;
                }

                .navbar-premium .social-icon:hover {
                    color: #38bdf8;
                    background: rgba(56, 189, 248, 0.10);
                    border-color: rgba(56, 189, 248, 0.45);
                    transform: translateY(-3px);
                    box-shadow: 0 7px 18px rgba(56, 189, 248, 0.10);
                }

                /* Important: labels hidden on desktop */
                .navbar-premium .mobile-social-label {
                    display: none;
                }

                /* Hire button */
                .navbar-premium .hire-wrapper {
                    position: relative;
                }

                .navbar-premium .hire-button {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 9px;
                    min-height: 43px;
                    padding: 0 21px;
                    border: 1px solid rgba(56, 189, 248, 0.55);
                    border-radius: 11px;
                    background: linear-gradient(135deg, #0ea5e9, #0284c7);
                    color: #ffffff;
                    font-size: 14px;
                    font-weight: 700;
                    cursor: pointer;
                    transition: all 0.25s ease;
                    box-shadow: 0 5px 18px rgba(14, 165, 233, 0.16);
                }

                .navbar-premium .hire-button:hover {
                    background: linear-gradient(135deg, #38bdf8, #0ea5e9);
                    transform: translateY(-2px);
                    box-shadow: 0 8px 24px rgba(14, 165, 233, 0.28);
                }

                .navbar-premium .hire-arrow {
                    font-size: 11px;
                    transition: transform 0.25s ease;
                }

                .navbar-premium .hire-arrow.open {
                    transform: rotate(180deg);
                }

                /* Dropdown */
                .navbar-premium .hire-dropdown {
                    position: absolute;
                    top: calc(100% + 14px);
                    right: 0;
                    width: 205px;
                    padding: 8px;
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
                    background: #101e36;
                    border: 1px solid rgba(56, 189, 248, 0.22);
                    border-radius: 14px;
                    box-shadow: 0 18px 45px rgba(0, 0, 0, 0.35);
                    z-index: 1001;
                }

                .navbar-premium .dropdown-link {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 12px;
                    color: #dbeafe;
                    text-decoration: none;
                    font-size: 14px;
                    font-weight: 500;
                    border-radius: 9px;
                    transition: all 0.2s ease;
                }

                .navbar-premium .dropdown-link:hover {
                    background: rgba(56, 189, 248, 0.11);
                    color: #38bdf8;
                }

                .navbar-premium .dropdown-link.whatsapp:hover {
                    color: #4ade80;
                    background: rgba(34, 197, 94, 0.10);
                }

                /* Mobile toggle */
                .navbar-premium .mobile-toggle {
                    display: none;
                    width: 43px;
                    height: 43px;
                    align-items: center;
                    justify-content: center;
                    color: #38bdf8;
                    background: rgba(56, 189, 248, 0.09);
                    border: 1px solid rgba(56, 189, 248, 0.22);
                    border-radius: 11px;
                    cursor: pointer;
                }

                /* Mobile */
                @media (max-width: 768px) {
                    .navbar-premium {
                        min-height: 72px;
                        padding: 0 5%;
                    }

                    .navbar-premium .mobile-toggle {
                        display: flex;
                    }

                    .navbar-premium .nav-actions {
                        position: absolute;
                        top: 100%;
                        left: 0;
                        right: 0;
                        padding: 22px 5% 25px;
                        display: none;
                        flex-direction: column;
                        align-items: stretch;
                        gap: 20px;
                        background: rgba(7, 17, 37, 0.98);
                        backdrop-filter: blur(18px);
                        border-bottom: 1px solid rgba(56, 189, 248, 0.18);
                        box-shadow: 0 18px 30px rgba(0, 0, 0, 0.25);
                    }

                    .navbar-premium .nav-actions.mobile-open {
                        display: flex;
                    }

                    .navbar-premium .social-links {
                        display: grid;
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                        gap: 10px;
                    }

                    .navbar-premium .social-icon {
                        width: 100%;
                        height: 46px;
                        justify-content: flex-start;
                        gap: 12px;
                        padding: 0 15px;
                        color: #dbeafe;
                    }

                    .navbar-premium .mobile-social-label {
                        display: inline;
                        font-size: 13px;
                        font-weight: 500;
                    }

                    .navbar-premium .hire-button {
                        width: 100%;
                        min-height: 47px;
                    }

                    .navbar-premium .hire-dropdown {
                        position: static;
                        width: 100%;
                        margin-top: 9px;
                        box-shadow: none;
                        background: rgba(15, 30, 54, 0.95);
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .navbar-premium * {
                        transition-duration: 0.01ms !important;
                        animation-duration: 0.01ms !important;
                    }
                }
            `}</style>

            <nav className="navbar-premium">
                {/* Logo */}
                <motion.a
                    href="#home"
                    className="brand"
                    onClick={closeMobileMenu}
                    whileTap={{ scale: 0.96 }}
                    aria-label="Fereja Wale - Home"
                >
                    <div className="brand-icon">
                        <Icon icon={ic_code} size={29} />
                    </div>

                    <h6 className="brand-name">
                        FEREJA<span>.</span>
                    </h6>
                </motion.a>

                {/* Navigation links */}
                <div className={`nav-actions ${mobileOpen ? 'mobile-open' : ''}`}>
                    <div className="social-links">
                        {socialLinks.map((item) => (
                            <motion.a
                                key={item.name}
                                className="social-icon"
                                href={item.url}
                                target={item.name === 'Email' ? undefined : '_blank'}
                                rel={item.name === 'Email' ? undefined : 'noopener noreferrer'}
                                aria-label={item.name}
                                whileHover={{ y: -3 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={closeMobileMenu}
                            >
                                <Icon icon={item.icon} size={20} />
                                <span className="mobile-social-label">
                                    {item.name}
                                </span>
                            </motion.a>
                        ))}
                    </div>

                    {/* Hire Me dropdown */}
                    <div className="hire-wrapper" ref={dropdownRef}>
                        <motion.button
                            type="button"
                            className="hire-button"
                            onClick={() => setHireMenuOpen(previous => !previous)}
                            whileTap={{ scale: 0.97 }}
                            aria-expanded={hireMenuOpen}
                        >
                            Hire Me
                            <span className={`hire-arrow ${hireMenuOpen ? 'open' : ''}`}>
                                ▼
                            </span>
                        </motion.button>

                        <AnimatePresence>
                            {hireMenuOpen && (
                                <motion.div
                                    className="hire-dropdown"
                                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                                    transition={{ duration: 0.18 }}
                                >
                                    <a
                                        href={whatsappUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="dropdown-link whatsapp"
                                        onClick={closeMobileMenu}
                                    >
                                        <Icon icon={messageCircle} size={19} />
                                        WhatsApp
                                    </a>

                                    <a
                                        href={emailUrl}
                                        className="dropdown-link"
                                        onClick={closeMobileMenu}
                                    >
                                        <Icon icon={mail} size={19} />
                                        Send an Email
                                    </a>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Mobile menu button */}
                <button
                    type="button"
                    className="mobile-toggle"
                    onClick={() => {
                        setMobileOpen(previous => !previous);
                        setHireMenuOpen(false);
                    }}
                    aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={mobileOpen}
                >
                    <Icon icon={mobileOpen ? x : menu} size={25} />
                </button>
            </nav>
        </>
    );
};
