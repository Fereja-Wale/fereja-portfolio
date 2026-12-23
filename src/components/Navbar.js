
import React, { useState, useRef, useEffect } from 'react';
import { Icon } from 'react-icons-kit';

import { ic_code } from 'react-icons-kit/md/ic_code';
import { mail } from 'react-icons-kit/feather/mail';
import { linkedin } from 'react-icons-kit/fa/linkedin';
import { github } from 'react-icons-kit/fa/github';
import { whatsapp } from 'react-icons-kit/fa/whatsapp';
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
        {
            name: 'LinkedIn',
            icon: linkedin,
            url: linkedinUrl,
            className: 'linkedin'
        },
        {
            name: 'GitHub',
            icon: github,
            url: githubUrl,
            className: 'github'
        },
        {
            name: 'WhatsApp',
            icon: whatsapp,
            url: whatsappUrl,
            className: 'whatsapp'
        },
        {
            name: 'Email',
            icon: mail,
            url: emailUrl,
            className: 'email'
        }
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
                @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800;900&display=swap');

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

                    background: rgba(12, 23, 45, 0.97);
                    backdrop-filter: blur(20px);
                    -webkit-backdrop-filter: blur(20px);

                    border-bottom: 1px solid rgba(148, 163, 184, 0.13);
                    box-shadow: 0 8px 30px rgba(5, 15, 35, 0.18);

                    font-family: 'Manrope', sans-serif;
                }

                .navbar-premium *,
                .navbar-premium *::before,
                .navbar-premium *::after {
                    box-sizing: border-box;
                }

                /* LOGO */

                .navbar-premium .brand {
                    display: flex;
                    align-items: center;
                    gap: 13px;
                    text-decoration: none;
                    flex-shrink: 0;
                }

                .navbar-premium .brand-icon {
                    width: 46px;
                    height: 46px;
                    display: flex;
                    align-items: center;
                    justify-content: center;

                    color: #38bdf8;
                    background: linear-gradient(
                        145deg,
                        rgba(56, 189, 248, 0.17),
                        rgba(56, 189, 248, 0.04)
                    );

                    border: 1px solid rgba(56, 189, 248, 0.28);
                    border-radius: 13px;

                    box-shadow: 0 5px 18px rgba(14, 165, 233, 0.09);

                    transition: all .35s ease;
                }

                .navbar-premium .brand:hover .brand-icon {
                    color: #ffffff;
                    background: linear-gradient(135deg, #0ea5e9, #6366f1);
                    border-color: transparent;
                    transform: rotate(-8deg) scale(1.08);
                    box-shadow: 0 8px 25px rgba(56, 189, 248, .3);
                }

                .navbar-premium .brand-name {
                    margin: 0;
                    color: #ffffff;
                    font-size: 23px;
                    font-weight: 900;
                    letter-spacing: 3px;
                    line-height: 1;
                }

                .navbar-premium .brand-name span {
                    color: #22c5f5;
                }

                /* SOCIAL ICONS */

                .navbar-premium .nav-actions {
                    display: flex;
                    align-items: center;
                    gap: 27px;
                }

                .navbar-premium .social-links {
                    display: flex;
                    align-items: center;
                    gap: 11px;
                }

                .navbar-premium .social-icon {
                    --brand-color: #ffffff;
                    --brand-rgb: 255, 255, 255;

                    position: relative;
                    width: 48px;
                    height: 48px;

                    display: flex;
                    align-items: center;
                    justify-content: center;

                    color: var(--brand-color);

                    background: rgba(var(--brand-rgb), .10);
                    border: 1px solid rgba(var(--brand-rgb), .20);
                    border-radius: 14px;

                    text-decoration: none;
                    overflow: hidden;

                    transition:
                        background .3s ease,
                        border-color .3s ease,
                        box-shadow .3s ease,
                        transform .3s ease;
                }

                .navbar-premium .social-icon svg {
                    display: block;
                    position: relative;
                    z-index: 1;
                    transition: transform .3s ease;
                }

                .navbar-premium .social-icon:hover {
                    background: rgba(var(--brand-rgb), .19);
                    border-color: var(--brand-color);
                    box-shadow: 0 7px 23px rgba(var(--brand-rgb), .20);
                    transform: translateY(-4px);
                }

                .navbar-premium .social-icon:hover svg {
                    transform: scale(1.16);
                }

                /* INDIVIDUAL BRAND COLORS */

                .navbar-premium .social-icon.linkedin {
                    --brand-color: #0A66C2;
                    --brand-rgb: 10, 102, 194;
                }

                .navbar-premium .social-icon.github {
                    --brand-color: #f0f6fc;
                    --brand-rgb: 240, 246, 252;
                }

                .navbar-premium .social-icon.whatsapp {
                    --brand-color: #25D366;
                    --brand-rgb: 37, 211, 102;
                }

                .navbar-premium .social-icon.email {
                    --brand-color: #EA4335;
                    --brand-rgb: 234, 67, 53;
                }

                .navbar-premium .mobile-social-label {
                    display: none;
                }

                /* HIRE ME BUTTON */

                .navbar-premium .hire-wrapper {
                    position: relative;
                }

                .navbar-premium .hire-button {
                    min-width: 145px;
                    min-height: 49px;
                    padding: 0 23px;

                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;

                    border: 1px solid rgba(255, 255, 255, .25);
                    border-radius: 13px;

                    color: #ffffff;
                    background: linear-gradient(
                        110deg,
                        #0ea5e9,
                        #087fc5,
                        #2563eb
                    );

                    box-shadow:
                        0 8px 22px rgba(14, 165, 233, .22),
                        inset 0 1px 0 rgba(255, 255, 255, .24);

                    font-family: 'Manrope', sans-serif;
                    font-size: 14px;
                    font-weight: 900;
                    letter-spacing: .2px;

                    cursor: pointer;
                    transition: all .3s ease;
                }

                .navbar-premium .hire-button:hover {
                    background: linear-gradient(
                        110deg,
                        #38bdf8,
                        #0ea5e9,
                        #4f46e5
                    );

                    transform: translateY(-3px);
                    box-shadow: 0 12px 30px rgba(14, 165, 233, .35);
                }

                .navbar-premium .hire-arrow {
                    font-size: 12px;
                    transition: transform .3s ease;
                }

                .navbar-premium .hire-arrow.open {
                    transform: rotate(180deg);
                }

                /* DROPDOWN */

                .navbar-premium .hire-dropdown {
                    position: absolute;
                    top: calc(100% + 14px);
                    right: 0;
                    width: 225px;
                    padding: 9px;

                    display: flex;
                    flex-direction: column;
                    gap: 5px;

                    background: #111f38;
                    border: 1px solid rgba(148, 163, 184, .18);
                    border-radius: 15px;

                    box-shadow: 0 18px 45px rgba(0, 0, 0, .35);
                    z-index: 1001;
                }

                .navbar-premium .dropdown-link {
                    display: flex;
                    align-items: center;
                    gap: 13px;
                    padding: 13px;

                    color: #e2e8f0;
                    text-decoration: none;

                    font-size: 14px;
                    font-weight: 800;

                    border-radius: 10px;
                    transition: all .25s ease;
                }

                .navbar-premium .dropdown-link svg {
                    transition: transform .25s ease;
                }

                .navbar-premium .dropdown-link:hover svg {
                    transform: scale(1.2);
                }

                .navbar-premium .dropdown-link.whatsapp {
                    color: #25D366;
                }

                .navbar-premium .dropdown-link.whatsapp:hover {
                    background: rgba(37, 211, 102, .12);
                }

                .navbar-premium .dropdown-link.email {
                    color: #EA4335;
                }

                .navbar-premium .dropdown-link.email:hover {
                    background: rgba(234, 67, 53, .12);
                }

                /* MOBILE TOGGLE */

                .navbar-premium .mobile-toggle {
                    display: none;
                    width: 45px;
                    height: 45px;
                    align-items: center;
                    justify-content: center;

                    color: #38bdf8;
                    background: rgba(56, 189, 248, .10);
                    border: 1px solid rgba(56, 189, 248, .25);
                    border-radius: 12px;

                    cursor: pointer;
                    transition: all .3s ease;
                }

                .navbar-premium .mobile-toggle:hover {
                    color: #ffffff;
                    background: #0ea5e9;
                }

                /* MOBILE NAVIGATION */

                @media (max-width: 768px) {
                    .navbar-premium {
                        min-height: 73px;
                        padding: 0 5%;
                    }

                    .navbar-premium .brand-icon {
                        width: 42px;
                        height: 42px;
                    }

                    .navbar-premium .brand-name {
                        font-size: 20px;
                    }

                    .navbar-premium .mobile-toggle {
                        display: flex;
                    }

                    .navbar-premium .nav-actions {
                        position: absolute;
                        top: 100%;
                        left: 0;
                        right: 0;

                        padding: 23px 5% 26px;

                        display: none;
                        flex-direction: column;
                        align-items: stretch;
                        gap: 22px;

                        background: rgba(12, 23, 45, .99);
                        backdrop-filter: blur(20px);
                        -webkit-backdrop-filter: blur(20px);

                        border-bottom: 1px solid rgba(56, 189, 248, .18);
                        box-shadow: 0 18px 30px rgba(0, 0, 0, .25);
                    }

                    .navbar-premium .nav-actions.mobile-open {
                        display: flex;
                    }

                    .navbar-premium .social-links {
                        display: grid;
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                        gap: 11px;
                    }

                    .navbar-premium .social-icon {
                        width: 100%;
                        height: 52px;
                        justify-content: flex-start;
                        gap: 14px;
                        padding: 0 16px;
                    }

                    .navbar-premium .social-icon svg {
                        width: 22px;
                        height: 22px;
                    }

                    .navbar-premium .mobile-social-label {
                        display: inline;
                        color: #f1f5f9;
                        font-size: 13px;
                        font-weight: 800;
                    }

                    .navbar-premium .hire-button {
                        width: 100%;
                        min-height: 49px;
                    }

                    .navbar-premium .hire-dropdown {
                        position: static;
                        width: 100%;
                        margin-top: 10px;
                        box-shadow: none;
                        background: rgba(17, 31, 56, .95);
                    }
                }

                @media (max-width: 380px) {
                    .navbar-premium .brand-name {
                        font-size: 18px;
                        letter-spacing: 2px;
                    }

                    .navbar-premium .brand {
                        gap: 8px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .navbar-premium *,
                    .navbar-premium *::before,
                    .navbar-premium *::after {
                        transition-duration: .01ms !important;
                        animation-duration: .01ms !important;
                    }
                }
            `}</style>

            <nav className="navbar-premium">

                {/* BRAND LOGO */}
                <motion.a
                    href="#home"
                    className="brand"
                    onClick={closeMobileMenu}
                    whileTap={{ scale: .96 }}
                    aria-label="Fereja Wale - Home"
                >
                    <div className="brand-icon">
                        <Icon icon={ic_code} size={30} />
                    </div>

                    <h6 className="brand-name">
                        FEREJA<span>.</span>
                    </h6>
                </motion.a>

                {/* DESKTOP AND MOBILE ACTIONS */}
                <div className={`nav-actions ${mobileOpen ? 'mobile-open' : ''}`}>

                    <div className="social-links">
                        {socialLinks.map((item) => (
                            <motion.a
                                key={item.name}
                                className={`social-icon ${item.className}`}
                                href={item.url}
                                target={item.name === 'Email' ? undefined : '_blank'}
                                rel={item.name === 'Email' ? undefined : 'noopener noreferrer'}
                                aria-label={item.name}
                                title={item.name}
                                whileHover={{ y: -4 }}
                                whileTap={{ scale: .93 }}
                                onClick={closeMobileMenu}
                            >
                                <Icon icon={item.icon} size={23} />

                                <span className="mobile-social-label">
                                    {item.name}
                                </span>
                            </motion.a>
                        ))}
                    </div>

                    {/* HIRE ME */}
                    <div className="hire-wrapper" ref={dropdownRef}>

                        <motion.button
                            type="button"
                            className="hire-button"
                            onClick={() => setHireMenuOpen(previous => !previous)}
                            whileTap={{ scale: .97 }}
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
                                    initial={{ opacity: 0, y: 12, scale: .96 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: .96 }}
                                    transition={{ duration: .22 }}
                                >
                                    <a
                                        href={whatsappUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="dropdown-link whatsapp"
                                        onClick={closeMobileMenu}
                                    >
                                        <Icon icon={whatsapp} size={21} />
                                        WhatsApp
                                    </a>

                                    <a
                                        href={emailUrl}
                                        className="dropdown-link email"
                                        onClick={closeMobileMenu}
                                    >
                                        <Icon icon={mail} size={20} />
                                        Send an Email
                                    </a>
                                </motion.div>
                            )}
                        </AnimatePresence>

                    </div>
                </div>

                {/* MOBILE MENU BUTTON */}
                <button
                    type="button"
                    className="mobile-toggle"
                    onClick={() => {
                        setMobileOpen(previous => !previous);
                        setHireMenuOpen(false);
                    }}
                    aria-label={
                        mobileOpen
                            ? 'Close navigation menu'
                            : 'Open navigation menu'
                    }
                    aria-expanded={mobileOpen}
                >
                    <Icon icon={mobileOpen ? x : menu} size={26} />
                </button>

            </nav>
        </>
    );
};
