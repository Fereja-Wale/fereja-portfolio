import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';

import introduction from '../images/introduction.png';
import htmlcss from '../images/htmlcss.png';
import javascript from '../images/javascript.png';
import versioncontrol from '../images/versioncontrol.png';
import reactbasics from '../images/reactbasics.png';

import mcsa from '../images/MCSA.png';
import oracle from '../images/Oracle Foundations Associate.png';
import ncrprs from '../images/NCRPRS Training.png';
import sqlDatabase from '../images/Administering a SQL Database.png';
import windowsServer from '../images/Windows Server 2016.png';

const certificates = [
    {
        id: 1,
        title: 'Introduction to Front-End Development',
        issuer: 'Meta',
        image: introduction,
    },
    {
        id: 2,
        title: 'HTML and CSS in Depth',
        issuer: 'Meta',
        image: htmlcss,
    },
    {
        id: 3,
        title: 'Programming with JavaScript',
        issuer: 'Meta',
        image: javascript,
    },
    {
        id: 4,
        title: 'Version Control',
        issuer: 'Meta',
        image: versioncontrol,
    },
    {
        id: 5,
        title: 'React Basics',
        issuer: 'Meta',
        image: reactbasics,
    },
    {
        id: 6,
        title: 'Microsoft Certified Solutions Associate (MCSA)',
        issuer: 'Microsoft',
        image: mcsa,
    },
    {
        id: 7,
        title: 'Oracle Cloud Infrastructure 2023 Certified Foundations Associate',
        issuer: 'Oracle',
        image: oracle,
    },
    {
        id: 8,
        title: 'National Cadaster and Real Property Registration System',
        issuer: 'NCRPRS Training',
        image: ncrprs,
    },
    {
        id: 9,
        title: 'Administering a SQL Database',
        issuer: 'Microsoft',
        image: sqlDatabase,
    },
    {
        id: 10,
        title: 'Installation, Storage and Compute with Windows Server 2016',
        issuer: 'Microsoft',
        image: windowsServer,
    },
];

const Certificate = () => {
    const [selectedCertificate, setSelectedCertificate] = useState(null);

    useEffect(() => {
        if (!selectedCertificate) return;

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setSelectedCertificate(null);
            }
        };

        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [selectedCertificate]);

    return (
        <section className="certificates-section" id="certificates">
            <div className="certificates-container">

                <div className="certificates-heading">
                    <span className="certificates-subtitle">
                        MY ACHIEVEMENTS
                    </span>

                    <h2>Professional Certifications</h2>

                    <p>
                        A collection of professional certifications and training
                        achievements demonstrating my commitment to continuous
                        learning and technical development.
                    </p>
                </div>

                <div className="certificates-grid">
                    {certificates.map((certificate, index) => (
                        <motion.button
                            type="button"
                            className="certificate-card"
                            key={certificate.id}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.4,
                                delay: index * 0.04,
                            }}
                            onClick={() => setSelectedCertificate(certificate)}
                            aria-label={`View ${certificate.title} certificate`}
                        >
                            <div className="certificate-image-wrapper">
                                <img
                                    src={certificate.image}
                                    alt={certificate.title}
                                    className="certificate-image"
                                />

                                <span className="certificate-view">
                                    <i className="fas fa-expand-alt"></i>
                                    View Certificate
                                </span>
                            </div>

                            <div className="certificate-info">
                                <h3>{certificate.title}</h3>
                                <p>{certificate.issuer}</p>
                            </div>
                        </motion.button>
                    ))}
                </div>

                <div className="certificates-back">
                    <Link to="/" className="certificate-back-link">
                        <i className="fas fa-arrow-left"></i>
                        Back to Home
                    </Link>
                </div>
            </div>

            <AnimatePresence>
                {selectedCertificate && (
                    <motion.div
                        className="certificate-modal"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedCertificate(null)}
                    >
                        <motion.div
                            className="certificate-modal-content"
                            initial={{ opacity: 0, scale: 0.92, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.92, y: 20 }}
                            transition={{ duration: 0.25 }}
                            onClick={(event) => event.stopPropagation()}
                        >
                            <button
                                type="button"
                                className="certificate-modal-close"
                                onClick={() => setSelectedCertificate(null)}
                                aria-label="Close certificate preview"
                            >
                                &times;
                            </button>

                            <h3>{selectedCertificate.title}</h3>

                            <p>{selectedCertificate.issuer}</p>

                            <img
                                src={selectedCertificate.image}
                                alt={selectedCertificate.title}
                                className="certificate-modal-image"
                            />

                            <button
                                type="button"
                                className="certificate-modal-close-button"
                                onClick={() => setSelectedCertificate(null)}
                            >
                                Close Preview
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

// Both exports are available for App.js.
export const AllCertificates = Certificate;
export { Certificate };
export default Certificate;
