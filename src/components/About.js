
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
        scale: 1.1,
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
                DevOps, Systems & Full-Stack Software Engineer &amp;
                <span className='color'> Product Delivery</span>
            </h2>

            <p className='info'>
                Results-driven DevOps & Systems Engineer with 6+ years of
                hands-on experience in server infrastructure, database
                administration, and full-stack application development.
                Experienced in Windows/Linux server administration, SQL
                performance optimization, React, TypeScript, Node.js,
                Python, CI/CD workflows, and production troubleshooting.
                Proven experience delivering solutions across enterprise
                environments and international Toptal projects. Holds a
                BSc in Software Engineering and Microsoft MCSA: Windows
                Server certification.
            </p>

            <div className='contact-btns-group'>

                <motion.a
                    className='upwork-btn'
                    href="https://upwork.com"
                    target='_blank'
                    rel='noreferrer'
                    variants={buttonVariants}
                    whileHover="hover"
                >
                    Upwork
                </motion.a>

                <motion.a
                    className='fiverr-btn'
                    href="https://fiverr.com"
                    target='_blank'
                    rel='noreferrer'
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

                    {/* Performance & Optimization */}
                    <motion.div
                        className='card'
                        whileHover={{ scale: 1.1 }}
                    >
                        <span className='card-icon'>
                            <Icon icon={ic_speed} size={88} />
                        </span>

                        <h5 className='card-heading'>
                            Performance & Optimization
                        </h5>

                        <p className='card-text'>
                            Building fast, efficient applications and
                            optimizing database queries for reliable
                            performance and scalability.
                        </p>
                    </motion.div>

                    {/* Infrastructure & Scalability */}
                    <motion.div
                        className='card black'
                        whileHover={{ scale: 1.1 }}
                    >
                        <span className='card-icon'>
                            <Icon icon={ic_devices_other} size={88} />
                        </span>

                        <h5 className='card-heading'>
                            Infrastructure & Scalability
                        </h5>

                        <p className='card-text'>
                            Managing Windows and Linux servers,
                            enterprise networks, and reliable
                            infrastructure across environments.
                        </p>
                    </motion.div>

                    {/* Automation & Integration */}
                    <motion.div
                        className='card'
                        whileHover={{ scale: 1.1 }}
                    >
                        <span className='card-icon'>
                            <Icon icon={ic_emoji_objects_outline} size={88} />
                        </span>

                        <h5 className='card-heading'>
                            Automation & Integration
                        </h5>

                        <p className='card-text'>
                            Streamlining deployments with CI/CD,
                            Docker, REST APIs, and modern
                            automation and integration tools.
                        </p>
                    </motion.div>

                </div>

            </div>

        </div>
    )
}
