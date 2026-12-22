import React from 'react'

// react icons kit
import { Icon } from 'react-icons-kit'
import { ic_speed } from 'react-icons-kit/md/ic_speed'
import { ic_devices_other } from 'react-icons-kit/md/ic_devices_other'
import { ic_emoji_objects_outline } from 'react-icons-kit/md/ic_emoji_objects_outline'

// framer-motion
import { motion } from 'framer-motion'

// button variants
const buttonVariants = {
    hover: {
        scale: 1.05,
        transition: {
            yoyo: Infinity
        }
    }
}

export const About = () => {
    return (
        <div className='section-box'>

            <h3 className='section-heading'>About Me</h3>

            <h2 className='tagline'>
                Engineering Reliable Systems &amp;
                <span className='color'> Software</span>
            </h2>

            <p className='info'>
                Software Engineer and IT Specialist with 6+ years of
                experience in server administration, database management,
                and full-stack development. Skilled in Windows/Linux, SQL,
                React, TypeScript, Node.js, and Python. Holds a BSc in
                Software Engineering and Microsoft MCSA: Windows Server
                certification.
            </p>

            <div className='contact-btns-group'>

                <motion.a
                    className='upwork-btn'
                    href="https://upwork.com"
                    target='_blank'
                    rel='noopener noreferrer'
                    variants={buttonVariants}
                    whileHover="hover"
                >
                    Upwork
                </motion.a>

                <motion.a
                    className='fiverr-btn'
                    href="https://fiverr.com"
                    target='_blank'
                    rel='noopener noreferrer'
                    variants={buttonVariants}
                    whileHover="hover"
                >
                    Fiverr
                </motion.a>

            </div>

            <div className='core-programming-section'>

                <h2 className='core-programming-heading'>
                    Core Engineering Principles
                </h2>

                <div className='principles-cards-box'>

                    {/* Performance & Reliability */}
                    <motion.div
                        className='card'
                        whileHover={{ scale: 1.05 }}
                    >
                        <span className='card-icon'>
                            <Icon icon={ic_speed} size={88} />
                        </span>

                        <h5 className='card-heading'>
                            Performance & Reliability
                        </h5>

                        <p className='card-text'>
                            Building efficient applications and optimizing
                            databases for reliable performance.
                        </p>
                    </motion.div>

                    {/* Systems & Infrastructure */}
                    <motion.div
                        className='card black'
                        whileHover={{ scale: 1.05 }}
                    >
                        <span className='card-icon'>
                            <Icon icon={ic_devices_other} size={88} />
                        </span>

                        <h5 className='card-heading'>
                            Systems & Infrastructure
                        </h5>

                        <p className='card-text'>
                            Managing servers, networks, and IT infrastructure
                            across different environments.
                        </p>
                    </motion.div>

                    {/* Automation & Integration */}
                    <motion.div
                        className='card'
                        whileHover={{ scale: 1.05 }}
                    >
                        <span className='card-icon'>
                            <Icon icon={ic_emoji_objects_outline} size={88} />
                        </span>

                        <h5 className='card-heading'>
                            Automation & Integration
                        </h5>

                        <p className='card-text'>
                            Connecting applications, APIs, and deployment
                            workflows to improve software delivery.
                        </p>
                    </motion.div>

                </div>

            </div>

        </div>
    )
}
