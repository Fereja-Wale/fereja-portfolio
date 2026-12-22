import React from 'react'

// react icons kit
import { Icon } from 'react-icons-kit'
import {ic_speed} from 'react-icons-kit/md/ic_speed'
import {ic_devices_other} from 'react-icons-kit/md/ic_devices_other'
import {ic_emoji_objects_outline} from 'react-icons-kit/md/ic_emoji_objects_outline'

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
Results-driven DevOps & Systems Engineer with 6+ years of hands-on experience managing high-availability
server infrastructure, relational databases, and automated web application deployments. Proven track record
in Windows/Linux server administration, SQL performance optimization, CI/CD workflows, and production
troubleshooting across national enterprise systems and vetted international Toptal projects. Holds a BSc in
Software Engineering and Microsoft MCSA: Windows Server certification.
        </p>
        <div className='contact-btns-group'>

            <motion.a className='upwork-btn'
            href="https://upwork.com"
            target={'_blank'} rel='noreferrer'
            variants={buttonVariants}
            whileHover="hover">
                Upwork
            </motion.a>

            <motion.a className='fiverr-btn' 
            href="https://fiverr.com"
            target={'_blank'} rel='noreferrer'
            variants={buttonVariants}
            whileHover="hover">
                Fiverr
            </motion.a>

        </div>

        <div className='core-programming-section'>

            <h2 className='core-programming-heading'>
                Core Programming Principles
            </h2>

            <div className='principles-cards-box'>

                <motion.div className='card'
                whileHover={{ scale: 1.2 }}>
                    <span className='card-icon'>
                        <Icon icon={ic_speed} size={88}/>
                    </span>
                    <h5 className='card-heading'>Fast</h5>
                    <p className='card-text'>
                        Fast load times and lag free interaction, my highest priority.
                    </p>
                </motion.div>

                <motion.div className='card black'
                whileHover={{ scale: 1.2 }}>
                    <span className='card-icon'>
                        <Icon icon={ic_devices_other} size={88}/>
                    </span>
                    <h5 className='card-heading'>Responsive</h5>
                    <p className='card-text'>
                        My layouts will work on any device, big or small.
                    </p>
                </motion.div>

                <motion.div className='card'
                whileHover={{ scale: 1.2 }}>
                    <span className='card-icon'>
                        <Icon icon={ic_emoji_objects_outline} size={88}/>
                    </span>
                    <h5 className='card-heading'>Dynamic</h5>
                    <p className='card-text'>
                        Websites don't have to be static, I love making pages come to life.
                    </p>
                </motion.div>

            </div>
            
        </div>
    </div>
  )
}
