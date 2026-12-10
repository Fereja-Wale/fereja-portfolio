import React from 'react';

// react icons kit
import { Icon } from 'react-icons-kit';
import { ic_code } from 'react-icons-kit/md/ic_code';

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
                            href='https://www.linkedin.com/in/fereja-wale-a1ab49279/'
                        >
                            LinkedIn
                        </a>
                    </span>
                    <span>
                        <a
                            className='social-icon'
                            target='_blank'
                            rel='noreferrer'
                            href='https://github.com/Fereja-Wale'
                        >
                            GitHub
                        </a>
                    </span>
                    <span>
                        <a
                            href='https://www.fiverr.com/ferejawalen?up_rollout=true'
                            target='_blank'
                            rel='noreferrer'
                        >
                            Fiverr
                        </a>
                    </span>
                    <span>
                        <a
                            href='https://www.upwork.com/freelancers/~01865df8319a1f9a7d'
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
                        >
                            WhatsApp: +251 912 647 374
                        </a>
                    </span>
                    <span>
                        <a href='mailto:ferejawale@gmail.com'>
                            Email: ferejawale@gmail.com
                        </a>
                    </span>
                    <span>Addis Ababa, Ethiopia &bull; Relocating to Italy</span>
                </div>
            </div>
        </footer>
    );
};

