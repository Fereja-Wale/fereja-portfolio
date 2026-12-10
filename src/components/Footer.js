import React from 'react';

// react icons kit
import { Icon } from 'react-icons-kit';
import { ic_code } from 'react-icons-kit/md/ic_code';
import { messageCircle } from 'react-icons-kit/feather/messageCircle';
import { mail } from 'react-icons-kit/feather/mail';

export const Footer = () => {
    return (
        <footer className='footer'>
            <div className='logo'>
                <span className='logo-icon'>
                    <Icon icon={ic_code} size={72} />
                </span>
                <h6 className='logo-text'>FEREJA</h6>
            </div>

            <div className='footer-links'>
                <h3>Links</h3>
                <div className='imp-links'>
                    <span>
                        <a
                            target='_blank'
                            rel='noreferrer'
                            href='https://linkedin.com'
                        >
                            LinkedIn
                        </a>
                    </span>
                    <span>
                        <a
                            className='social-icon'
                            target='_blank'
                            rel='noreferrer'
                            href='https://github.com'
                        >
                            GitHub
                        </a>
                    </span>
                    <span>
                        <a
                            href='https://fiverr.com'
                            target='_blank'
                            rel='noreferrer'
                        >
                            Fiverr
                        </a>
                    </span>
                    <span>
                        <a
                            href='https://upwork.com'
                            target='_blank'
                            rel='noreferrer'
                        >
                            Upwork
                        </a>
                    </span>
                </div>
            </div>

            <div className='footer-links'>
                <h3>Contact</h3>
                <div className='imp-links'>
                    <span>
                        <a
                            href='https://wa.me'
                            target='_blank'
                            rel='noreferrer'
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                        >
                            <Icon icon={messageCircle} size={18} />
                            <span>WhatsApp</span>
                        </a>
                    </span>
                    <span>
                        <a
                            href='mailto:ferejawale@gmail.com'
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                        >
                            <Icon icon={mail} size={18} />
                            <span>Email</span>
                        </a>
                    </span>
                    <span style={{ color: '#cbd5e1', fontSize: '0.95rem' }}>
                        Addis Ababa, Ethiopia &bull; Relocating to Italy
                    </span>
                </div>
            </div>
        </footer>
    );
};
