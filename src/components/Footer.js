
import React from 'react';

// React icons
import { Icon } from 'react-icons-kit';
import { ic_code } from 'react-icons-kit/md/ic_code';
import { messageCircle } from 'react-icons-kit/feather/messageCircle';
import { mail } from 'react-icons-kit/feather/mail';
import { mapPin } from 'react-icons-kit/feather/mapPin';
import { github } from 'react-icons-kit/feather/github';
import { linkedin } from 'react-icons-kit/feather/linkedin';

export const Footer = () => {
    const whatsappUrl = 'https://wa.me/251912647374';

    return (
        <>
            <style>{`
                /* =================================
                   FOOTER
                ================================= */

                .site-footer {
                    width: 100%;
                    position: relative;
                    box-sizing: border-box;
                    overflow: hidden;
                    padding: 65px 6% 22px;
                    background: linear-gradient(
                        145deg,
                        #081b34 0%,
                        #06152e 55%,
                        #041124 100%
                    );
                    border-top: 1px solid rgba(56, 199, 244, 0.16);
                    color: #cbd5e1;
                    font-family: 'Roboto', sans-serif;
                }

                .site-footer::before {
                    content: '';
                    position: absolute;
                    top: -120px;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 450px;
                    height: 220px;
                    background: rgba(29, 174, 222, 0.08);
                    filter: blur(90px);
                    pointer-events: none;
                }

                .footer-inner {
                    position: relative;
                    z-index: 1;
                    width: min(1150px, 100%);
                    margin: 0 auto;
                    display: grid;
                    grid-template-columns: 1.6fr 0.8fr 1fr;
                    gap: 65px;
                }

                /* Brand */

                .footer-brand {
                    min-width: 0;
                }

                .footer-logo {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-bottom: 20px;
                }

                .footer-logo-icon {
                    width: 45px;
                    height: 45px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border: 1px solid rgba(56, 199, 244, 0.25);
                    border-radius: 12px;
                    background: rgba(29, 174, 222, 0.1);
                    color: #38c7f4;
                }

                .footer-logo-text {
                    color: #f1f5f9;
                    font-size: 23px;
                    font-weight: 800;
                    letter-spacing: 1.5px;
                }

                .footer-description {
                    max-width: 370px;
                    margin: 0;
                    color: #94a3b8;
                    font-size: 14px;
                    line-height: 1.9;
                }

                /* Footer columns */

                .footer-column {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    gap: 15px;
                }

                .footer-column h3 {
                    position: relative;
                    margin: 5px 0 10px;
                    padding-bottom: 12px;
                    color: #f1f5f9;
                    font-size: 17px;
                    font-weight: 700;
                }

                .footer-column h3::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 32px;
                    height: 2px;
                    border-radius: 2px;
                    background: #38c7f4;
                }

                .footer-column a,
                .footer-location {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    color: #94a3b8;
                    font-size: 14px;
                    line-height: 1.5;
                    text-decoration: none;
                    transition: color 0.25s ease, transform 0.25s ease;
                }

                .footer-column a:hover {
                    color: #38c7f4;
                    transform: translateX(4px);
                }

                .footer-column a svg,
                .footer-location svg {
                    flex-shrink: 0;
                    color: #38c7f4;
                }

                .footer-location {
                    color: #94a3b8;
                }

                /* Footer bottom */

                .footer-bottom {
                    position: relative;
                    z-index: 1;
                    width: min(1150px, 100%);
                    margin: 55px auto 0;
                    padding-top: 22px;
                    border-top: 1px solid rgba(148, 163, 184, 0.13);
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 15px;
                }

                .footer-bottom p,
                .footer-bottom span {
                    margin: 0;
                    color: #718096;
                    font-size: 12px;
                    line-height: 1.7;
                }

                .footer-bottom span {
                    color: #38c7f4;
                    letter-spacing: 0.3px;
                }

                /* =================================
                   TABLET
                ================================= */

                @media (max-width: 850px) {
                    .site-footer {
                        padding: 55px 5% 22px;
                    }

                    .footer-inner {
                        grid-template-columns: 1.4fr 1fr;
                        gap: 40px;
                    }

                    .footer-brand {
                        grid-column: 1 / -1;
                    }

                    .footer-description {
                        max-width: 500px;
                    }

                    .footer-bottom {
                        margin-top: 40px;
                    }
                }

                /* =================================
                   MOBILE
                ================================= */

                @media (max-width: 550px) {
                    .site-footer {
                        padding: 45px 20px 20px;
                    }

                    .footer-inner {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                        gap: 35px 20px;
                    }

                    .footer-brand {
                        grid-column: 1 / -1;
                    }

                    .footer-logo {
                        margin-bottom: 15px;
                    }

                    .footer-description {
                        max-width: 100%;
                        font-size: 13px;
                    }

                    .footer-column {
                        gap: 14px;
                    }

                    .footer-column h3 {
                        font-size: 15px;
                        margin-bottom: 5px;
                    }

                    .footer-column a,
                    .footer-location {
                        gap: 7px;
                        font-size: 12px;
                        overflow-wrap: anywhere;
                    }

                    .footer-bottom {
                        margin-top: 38px;
                        padding-top: 18px;
                        flex-direction: column;
                        align-items: flex-start;
                        gap: 8px;
                    }

                    .footer-bottom p,
                    .footer-bottom span {
                        font-size: 11px;
                    }
                }

                /* =================================
                   SMALL PHONES
                ================================= */

                @media (max-width: 360px) {
                    .site-footer {
                        padding-right: 14px;
                        padding-left: 14px;
                    }

                    .footer-inner {
                        gap: 30px 12px;
                    }

                    .footer-logo-text {
                        font-size: 20px;
                    }

                    .footer-column h3 {
                        font-size: 14px;
                    }

                    .footer-column a,
                    .footer-location {
                        font-size: 11px;
                    }
                }

                /* Reduced motion */

                @media (prefers-reduced-motion: reduce) {
                    .footer-column a {
                        transition: none;
                    }

                    .footer-column a:hover {
                        transform: none;
                    }
                }
            `}</style>

            <footer className="site-footer">
                <div className="footer-inner">

                    {/* Brand */}
                    <div className="footer-brand">
                        <div className="footer-logo">
                            <span className="footer-logo-icon">
                                <Icon icon={ic_code} size={27} />
                            </span>

                            <span className="footer-logo-text">
                                FEREJA.
                            </span>
                        </div>

                        <p className="footer-description">
                            Software, Systems &amp; Full-Stack Engineering.
                            Building reliable digital solutions and infrastructure.
                        </p>
                    </div>

                    {/* Explore */}
                    <div className="footer-column">
                        <h3>Explore</h3>

                        <a
                            href="https://www.linkedin.com/in/fereja-wale-a1ab49279/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Icon icon={linkedin} size={17} />
                            LinkedIn
                        </a>

                        <a
                            href="https://github.com/Fereja-Wale"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Icon icon={github} size={17} />
                            GitHub
                        </a>

                        <a
                            href="https://www.fiverr.com"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Fiverr
                        </a>

                        <a
                            href="https://www.upwork.com"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Upwork
                        </a>
                    </div>

                    {/* Contact */}
                    <div className="footer-column">
                        <h3>Get in Touch</h3>

                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Icon icon={messageCircle} size={18} />
                            WhatsApp
                        </a>

                        <a href="mailto:ferejawale@gmail.com">
                            <Icon icon={mail} size={18} />
                            Email
                        </a>

                        <div className="footer-location">
                            <Icon icon={mapPin} size={18} />
                            <span>Addis Ababa, Ethiopia</span>
                        </div>
                    </div>

                </div>

                {/* Copyright */}
                <div className="footer-bottom">
                    <p>
                        © {new Date().getFullYear()} Fereja Wale.
                        All rights reserved.
                    </p>

                    <span>Designed &amp; Built with care.</span>
                </div>
            </footer>
        </>
    );
};
