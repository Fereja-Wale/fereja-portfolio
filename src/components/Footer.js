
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
        <footer className="site-footer">
            <div className="footer-inner">

                {/* Brand */}
                <div className="footer-brand">
                    <div className="footer-logo">
                        <span className="footer-logo-icon">
                            <Icon icon={ic_code} size={30} />
                        </span>
                        <span className="footer-logo-text">FEREJA.</span>
                    </div>

                    <p className="footer-description">
                        Software, Systems &amp; Full-Stack Engineering.
                        Building reliable digital solutions and infrastructure.
                    </p>
                </div>

                {/* Links */}
                <div className="footer-column">
                    <h3>Explore</h3>

                    <a
                        href="https://www.linkedin.com/in/fereja-wale-a1ab49279/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <Icon icon={linkedin} size={17} />
                        LinkedIn
                    </a>

                    <a
                        href="https://github.com/Fereja-Wale"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <Icon icon={github} size={17} />
                        GitHub
                    </a>

                    <a href="https://www.fiverr.com" target="_blank" rel="noreferrer">
                        Fiverr
                    </a>

                    <a href="https://www.upwork.com" target="_blank" rel="noreferrer">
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

            <div className="footer-bottom">
                <p>© {new Date().getFullYear()} Fereja Wale. All rights reserved.</p>
                <span>Designed &amp; Built with care.</span>
            </div>
        </footer>
    );
};
