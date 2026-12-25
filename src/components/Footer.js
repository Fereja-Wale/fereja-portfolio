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
                /* =========================================
                   PREMIUM FOOTER
                ========================================= */

                .site-footer {
                    --footer-cyan: #35dce9;
                    --footer-blue: #5368e8;
                    --footer-text: #b8c8dc;

                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    box-sizing: border-box;
                    overflow: hidden;
                    padding: 75px 6% 24px;
                    color: #ffffff;
                    font-family: 'Roboto', sans-serif;

                    background:
                        radial-gradient(
                            ellipse at 15% 20%,
                            rgba(27, 105, 184, .22),
                            transparent 40%
                        ),
                        radial-gradient(
                            ellipse at 85% 70%,
                            rgba(0, 210, 237, .10),
                            transparent 38%
                        ),
                        linear-gradient(
                            120deg,
                            #020d20 0%,
                            #071d3b 48%,
                            #0b315a 100%
                        );

                    border-top: 1px solid rgba(53, 220, 233, .3);
                }

                /* Top accent */

                .site-footer::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 2px;
                    background: linear-gradient(
                        90deg,
                        transparent,
                        #35dce9,
                        #5368e8,
                        #35dce9,
                        transparent
                    );
                    opacity: .85;
                }

                /* Star background */

                .footer-stars {
                    position: absolute;
                    inset: 0;
                    z-index: -1;
                    pointer-events: none;
                    opacity: .55;
                    background-image:
                        radial-gradient(1.5px 1.5px at 10% 20%, #ffffff 99%, transparent),
                        radial-gradient(1px 1px at 25% 75%, #35dce9 99%, transparent),
                        radial-gradient(2px 2px at 45% 35%, #ffffff 99%, transparent),
                        radial-gradient(1px 1px at 65% 15%, #35dce9 99%, transparent),
                        radial-gradient(1.5px 1.5px at 80% 65%, #ffffff 99%, transparent),
                        radial-gradient(1px 1px at 92% 30%, #35dce9 99%, transparent),
                        radial-gradient(1px 1px at 35% 90%, #ffffff 99%, transparent);
                    background-size: 330px 260px;
                    animation: footerStarDrift 35s linear infinite;
                }

                .footer-glow {
                    position: absolute;
                    z-index: -1;
                    width: 400px;
                    height: 300px;
                    top: -180px;
                    left: 50%;
                    transform: translateX(-50%);
                    border-radius: 50%;
                    background: rgba(0, 210, 237, .14);
                    filter: blur(100px);
                    pointer-events: none;
                }

                @keyframes footerStarDrift {
                    from {
                        background-position: 0 0;
                    }
                    to {
                        background-position: 330px 260px;
                    }
                }

                /* =========================================
                   MAIN LAYOUT
                ========================================= */

                .footer-inner {
                    position: relative;
                    z-index: 1;
                    width: min(1180px, 100%);
                    margin: 0 auto;
                    display: grid;
                    grid-template-columns: 1.65fr .8fr 1fr;
                    gap: 65px;
                }

                /* =========================================
                   BRAND
                ========================================= */

                .footer-brand {
                    min-width: 0;
                }

                .footer-logo {
                    display: inline-flex;
                    align-items: center;
                    gap: 13px;
                    margin-bottom: 20px;
                }

                .footer-logo-icon {
                    position: relative;
                    width: 48px;
                    height: 48px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border: 1px solid rgba(53, 220, 233, .42);
                    border-radius: 13px;
                    background: linear-gradient(
                        145deg,
                        rgba(53, 220, 233, .15),
                        rgba(83, 104, 232, .12)
                    );
                    color: var(--footer-cyan);
                    box-shadow:
                        0 0 20px rgba(53, 220, 233, .08),
                        inset 0 0 15px rgba(53, 220, 233, .05);
                    transition: .3s ease;
                }

                .footer-logo:hover .footer-logo-icon {
                    border-color: var(--footer-cyan);
                    box-shadow: 0 0 25px rgba(53, 220, 233, .22);
                }

                .footer-logo-text {
                    color: #f8fbff;
                    font-family: 'Raleway', sans-serif;
                    font-size: 25px;
                    font-weight: 900;
                    letter-spacing: 1.5px;
                }

                .footer-logo-text span {
                    color: var(--footer-cyan);
                }

                .footer-description {
                    max-width: 390px;
                    margin: 0;
                    color: var(--footer-text);
                    font-size: 14px;
                    font-weight: 400;
                    line-height: 1.95;
                }

                .footer-description strong {
                    color: #ffffff;
                    font-weight: 700;
                }

                /* =========================================
                   FOOTER COLUMNS
                ========================================= */

                .footer-column {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    gap: 17px;
                    min-width: 0;
                }

                .footer-column h3 {
                    position: relative;
                    margin: 3px 0 8px;
                    padding-bottom: 13px;
                    color: #ffffff;
                    font-family: 'Raleway', sans-serif;
                    font-size: 17px;
                    font-weight: 850;
                    letter-spacing: -.3px;
                }

                .footer-column h3::after {
                    content: '';
                    position: absolute;
                    left: 0;
                    bottom: 0;
                    width: 35px;
                    height: 2px;
                    border-radius: 5px;
                    background: linear-gradient(
                        90deg,
                        var(--footer-cyan),
                        var(--footer-blue)
                    );
                    transition: width .3s ease;
                }

                .footer-column:hover h3::after {
                    width: 65px;
                }

                .footer-column a,
                .footer-location {
                    position: relative;
                    display: inline-flex;
                    align-items: center;
                    gap: 11px;
                    color: var(--footer-text);
                    font-size: 13px;
                    font-weight: 600;
                    line-height: 1.6;
                    text-decoration: none;
                    transition: color .25s ease;
                }

                .footer-column a:hover {
                    color: var(--footer-cyan);
                }

                .footer-column a svg,
                .footer-location svg {
                    flex-shrink: 0;
                    color: var(--footer-cyan);
                    transition: filter .25s ease;
                }

                .footer-column a:hover svg {
                    filter: drop-shadow(0 0 6px rgba(53, 220, 233, .65));
                }

                .footer-location {
                    color: var(--footer-text);
                }

                /* =========================================
                   FOOTER BOTTOM
                ========================================= */

                .footer-bottom {
                    position: relative;
                    z-index: 1;
                    width: min(1180px, 100%);
                    margin: 55px auto 0;
                    padding-top: 22px;
                    border-top: 1px solid rgba(148, 180, 215, .16);
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 15px;
                }

                .footer-bottom p,
                .footer-bottom span {
                    margin: 0;
                    color: #9eb1c9;
                    font-size: 12px;
                    font-weight: 500;
                    line-height: 1.7;
                }

                .footer-bottom span {
                    color: var(--footer-cyan);
                    font-weight: 650;
                    letter-spacing: .2px;
                }

                .footer-bottom span::before {
                    content: '';
                    display: inline-block;
                    width: 6px;
                    height: 6px;
                    margin-right: 9px;
                    vertical-align: middle;
                    border-radius: 50%;
                    background: var(--footer-cyan);
                    box-shadow: 0 0 9px var(--footer-cyan);
                }

                /* =========================================
                   TABLET
                ========================================= */

                @media (max-width: 850px) {
                    .site-footer {
                        padding: 60px 5% 22px;
                    }

                    .footer-inner {
                        grid-template-columns: 1.3fr 1fr;
                        gap: 40px;
                    }

                    .footer-brand {
                        grid-column: 1 / -1;
                    }

                    .footer-description {
                        max-width: 520px;
                    }

                    .footer-bottom {
                        margin-top: 40px;
                    }
                }

                /* =========================================
                   MOBILE
                ========================================= */

                @media (max-width: 550px) {
                    .site-footer {
                        padding: 48px 20px 20px;
                    }

                    .footer-inner {
                        grid-template-columns: repeat(2, minmax(0, 1fr));
                        gap: 38px 20px;
                    }

                    .footer-brand {
                        grid-column: 1 / -1;
                    }

                    .footer-logo {
                        margin-bottom: 15px;
                    }

                    .footer-logo-icon {
                        width: 43px;
                        height: 43px;
                    }

                    .footer-logo-text {
                        font-size: 23px;
                    }

                    .footer-description {
                        max-width: 100%;
                        font-size: 13px;
                    }

                    .footer-column {
                        gap: 15px;
                    }

                    .footer-column h3 {
                        font-size: 15px;
                        margin-bottom: 5px;
                    }

                    .footer-column a,
                    .footer-location {
                        gap: 8px;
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

                /* SMALL PHONES */

                @media (max-width: 360px) {
                    .site-footer {
                        padding-right: 14px;
                        padding-left: 14px;
                    }

                    .footer-inner {
                        gap: 32px 12px;
                    }

                    .footer-logo-text {
                        font-size: 21px;
                    }

                    .footer-column h3 {
                        font-size: 14px;
                    }

                    .footer-column a,
                    .footer-location {
                        font-size: 11px;
                    }
                }

                /* ACCESSIBILITY */

                @media (prefers-reduced-motion: reduce) {
                    .footer-stars {
                        animation: none;
                    }

                    .site-footer *,
                    .site-footer *::before,
                    .site-footer *::after {
                        transition-duration: .01ms !important;
                    }
                }
            `}</style>

            <footer className="site-footer">
                <div className="footer-stars" />
                <div className="footer-glow" />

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
                            href="https://www.fiverr.com/ferejawalen?public_mode=true"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Fiverr
                        </a>

                        <a
                            href="https://www.upwork.com/freelancers/~01865df8319a1f9a7d?mp_source=share"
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
