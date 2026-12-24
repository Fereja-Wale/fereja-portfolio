
import React from 'react';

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
                    position: relative;
                    width: 100%;
                    box-sizing: border-box;
                    overflow: hidden;
                    padding: 55px 6% 20px;
                    background: linear-gradient(
                        120deg,
                        #06152f 0%,
                        #0a2857 48%,
                        #123e73 100%
                    );
                    border-top: 1px solid rgba(0, 229, 237, 0.25);
                    color: #cbd5e1;
                    font-family: 'Roboto', sans-serif;
                }

                .site-footer::before {
                    content: '';
                    position: absolute;
                    top: -150px;
                    left: 50%;
                    width: 420px;
                    height: 240px;
                    transform: translateX(-50%);
                    background: rgba(0, 190, 255, 0.10);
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
                    gap: 55px;
                }

                /* BRAND */

                .footer-brand {
                    min-width: 0;
                }

                .footer-logo {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-bottom: 18px;
                }

                .footer-logo-icon {
                    width: 44px;
                    height: 44px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border: 1px solid rgba(0, 229, 237, 0.3);
                    border-radius: 11px;
                    background: rgba(0, 229, 237, 0.08);
                    color: #35dce9;
                }

                .footer-logo-text {
                    color: #f8fbff;
                    font-size: 23px;
                    font-weight: 850;
                    letter-spacing: 1.5px;
                }

                .footer-logo-text span {
                    color: #35dce9;
                }

                .footer-description {
                    max-width: 370px;
                    margin: 0;
                    color: #b5c7dc;
                    font-size: 14px;
                    line-height: 1.85;
                }

                /* FOOTER COLUMNS */

                .footer-column {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    gap: 14px;
                    min-width: 0;
                }

                .footer-column h3 {
                    position: relative;
                    margin: 5px 0 8px;
                    padding-bottom: 11px;
                    color: #ffffff;
                    font-size: 16px;
                    font-weight: 750;
                }

                .footer-column h3::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 30px;
                    height: 2px;
                    border-radius: 2px;
                    background: #00dce9;
                }

                .footer-column a,
                .footer-location {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    color: #b5c7dc;
                    font-size: 13px;
                    line-height: 1.6;
                    text-decoration: none;
                    transition: color 0.2s ease;
                }

                /* No movement or shaking on hover */

                .footer-column a:hover {
                    color: #35dce9;
                }

                .footer-column a svg,
                .footer-location svg {
                    flex-shrink: 0;
                    color: #35dce9;
                }

                .footer-location {
                    color: #b5c7dc;
                }

                /* BOTTOM BAR */

                .footer-bottom {
                    position: relative;
                    z-index: 1;
                    width: min(1150px, 100%);
                    margin: 45px auto 0;
                    padding-top: 19px;
                    border-top: 1px solid rgba(148, 163, 184, 0.18);
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 15px;
                }

                .footer-bottom p,
                .footer-bottom span {
                    margin: 0;
                    color: #9aadc4;
                    font-size: 12px;
                    line-height: 1.7;
                }

                .footer-bottom span {
                    color: #35dce9;
                    letter-spacing: 0.2px;
                }

                /* TABLET */

                @media (max-width: 850px) {
                    .site-footer {
                        padding: 48px 5% 20px;
                    }

                    .footer-inner {
                        grid-template-columns: 1.4fr 1fr;
                        gap: 35px;
                    }

                    .footer-brand {
                        grid-column: 1 / -1;
                    }

                    .footer-description {
                        max-width: 500px;
                    }

                    .footer-bottom {
                        margin-top: 35px;
                    }
                }

                /* MOBILE */

                @media (max-width: 550px) {
                    .site-footer {
                        padding: 40px 18px 18px;
                    }

                    .footer-inner {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                        gap: 30px 18px;
                    }

                    .footer-brand {
                        grid-column: 1 / -1;
                    }

                    .footer-logo {
                        margin-bottom: 14px;
                    }

                    .footer-description {
                        max-width: 100%;
                        font-size: 13px;
                    }

                    .footer-column {
                        gap: 12px;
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
                        margin-top: 32px;
                        padding-top: 16px;
                        flex-direction: column;
                        align-items: flex-start;
                        gap: 7px;
                    }

                    .footer-bottom p,
                    .footer-bottom span {
                        font-size: 11px;
                    }
                }

                /* SMALL PHONES */

                @media (max-width: 360px) {
                    .site-footer {
                        padding-right: 14px;
                        padding-left: 14px;
                    }

                    .footer-inner {
                        gap: 27px 12px;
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

                /* REDUCED MOTION */

                @media (prefers-reduced-motion: reduce) {
                    .footer-column a {
                        transition: none;
                    }
                }
            `}</style>

            <footer className="site-footer">
                <div className="footer-inner">

                    {/* BRAND */}
                    <div className="footer-brand">
                        <div className="footer-logo">
                            <span className="footer-logo-icon">
                                <Icon icon={ic_code} size={27} />
                            </span>

                            <span className="footer-logo-text">
                                FEREJA<span>.</span>
                            </span>
                        </div>

                        <p className="footer-description">
                            Software, Systems &amp; Full-Stack Engineering.
                            Building reliable digital solutions and infrastructure.
                        </p>
                    </div>

                    {/* EXPLORE */}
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

                    {/* CONTACT */}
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

                {/* COPYRIGHT */}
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

export default Footer;
