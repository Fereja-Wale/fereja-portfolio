import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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
        image: mcsa,
        title: 'Microsoft Certified Solutions Associate (MCSA)',
        alt: 'Microsoft MCSA Windows Server 2016 Certificate',
        provider: 'MICROSOFT CERTIFICATION',
        issuer: 'Microsoft MCSA - Windows Server 2016'
    },
    {
        image: oracle,
        title: 'Oracle Cloud Infrastructure 2023 Certified Foundations Associate',
        alt: 'Oracle Certified Foundations Associate Certificate',
        provider: 'ORACLE CERTIFICATION',
        issuer: 'Oracle University'
    },
    {
        image: reactbasics,
        title: 'React Basics',
        alt: 'Meta React Basics Certificate',
        provider: 'META COURSE',
        issuer: 'Meta Professional Certificate'
    },
    {
        image: sqlDatabase,
        title: 'Administering a SQL Database',
        alt: 'Microsoft Administering a SQL Database Certificate',
        provider: 'MICROSOFT LEARNING',
        issuer: 'Microsoft Learning Solutions'
    },
    {
        image: windowsServer,
        title: 'Installation, Storage and Compute with Windows Server 2016',
        alt: 'Microsoft Installation Storage and Compute with Windows Server 2016 Certificate',
        provider: 'MICROSOFT LEARNING',
        issuer: 'Microsoft Learning Solutions'
    },
    {
        image: introduction,
        title: 'Introduction to Front-End Development',
        alt: 'Meta Introduction to Front-End Development Certificate',
        provider: 'META COURSE',
        issuer: 'Meta Professional Certificate'
    },
    {
        image: htmlcss,
        title: 'HTML and CSS in Depth',
        alt: 'Meta HTML and CSS in Depth Certificate',
        provider: 'META COURSE',
        issuer: 'Meta Professional Certificate'
    },
    {
        image: javascript,
        title: 'Programming with JavaScript',
        alt: 'Meta Programming with JavaScript Certificate',
        provider: 'META COURSE',
        issuer: 'Meta Professional Certificate'
    },
    {
        image: versioncontrol,
        title: 'Version Control',
        alt: 'Meta Version Control Certificate',
        provider: 'META COURSE',
        issuer: 'Meta Professional Certificate'
    },
    {
        image: ncrprs,
        title: 'National Cadaster and Real Property Registration System (NCRPRS)',
        alt: 'National Cadaster and Real Property Registration System Training Certificate',
        provider: 'PROFESSIONAL TRAINING',
        issuer: 'WSU / BUDC (UIDP)'
    }
];

const featuredCertificates = certificates.slice(0, 5);

/* =========================================
   CERTIFICATE PREVIEW MODAL
========================================= */

const CertificateModal = ({ certificate, onClose }) => {
    useEffect(() => {
        if (!certificate) return;

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = 'hidden';

const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);

return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [certificate, onClose]);

    if (!certificate) return null;

return (
<AnimatePresence>
<motion.div
className="certificate-modal"
role="dialog"
aria-modal="true"
aria-label={$DIL0 certificate preview}
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
exit={{ opacity: 0 }}
onClick={onClose}
>
<motion.div
className="certificate-modal-content"
initial={{ opacity: 0, scale: 0.92, y: 20 }}
animate={{ opacity: 1, scale: 1, y: 0 }}
exit={{ opacity: 0, scale: 0.92, y: 20 }}
transition={{ duration: 0.25 }}
onClick={(event) => event.stopPropagation()}
>
<div className="certificate-modal-header">
<div>
<span>{certificate.provider}</span>
<h3>{certificate.title}</h3>
</div>

<button
                            type="button"
                            className="certificate-modal-close"
                            onClick={onClose}
                            aria-label="Close certificate preview"
                        >
                            ×
                        </button>
                    </div>

<div className="certificate-modal-image">
                        <img
                            src={certificate.image}
                            alt={certificate.alt}
                        />
                    </div>

<div className="certificate-modal-footer">
                        <span>{certificate.issuer}</span>
                        <span>Certificate Preview</span>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

/* =========================================
   CERTIFICATE GRID
========================================= */

const CertificateGrid = ({ items, startIndex = 0 }) => {
    const [selectedCertificate, setSelectedCertificate] = useState(null);

return (
<>
<div className="certificate-grid">
{items.map((certificate, index) => (
<motion.button
type="button"
className="certificate-card"
key={certificate.title}
onClick={() => setSelectedCertificate(certificate)}
aria-label={View certificate: $DIL0}
initial={{ opacity: 0, y: 30 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true, amount: 0.12 }}
transition={{
duration: 0.55,
delay: (index % 2) * 0.12
}}
whileHover={{ y: -5 }}
>
<div className="certificate-card-heading">
<span className="certificate-number">
{String(startIndex + index + 1).padStart(2, '0')}
</span>

<div className="certificate-title-wrap">
                                <span className="certificate-course-label">
                                    {certificate.provider}
                                </span>

<h4>{certificate.title}</h4>
                            </div>

<span className="certificate-verified">✓</span>
                        </div>

<div className="certificate-preview">
                            <img
                                src={certificate.image}
                                alt={certificate.alt}
                                loading="lazy"
                            />
                        </div>

<div className="certificate-card-footer">
                            <span>{certificate.issuer}</span>

<span className="certificate-accent">
                                <span className="certificate-view-label">
                                    View
                                </span>
                                ↗
                            </span>
                        </div>
                    </motion.button>
                ))}
            </div>

<CertificateModal
                certificate={selectedCertificate}
                onClose={() => setSelectedCertificate(null)}
            />
        </>
    );
};

/* =========================================
   SHARED CERTIFICATE SECTION
========================================= */

const CertificateSection = ({
    items,
    showAll = false
}) => {
    return (
        <section className="certificate-showcase" id="certificates">
            <div className="certificate-light certificate-light-one" />
            <div className="certificate-light certificate-light-two" />

            <div className="certificate-container">

<motion.header
                    className="certificate-header"
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <span className="certificate-heading-small">
                        Professional Development
                    </span>

<h2>
                        My <span>Certificates</span>
                    </h2>

<h3>
                        Professional Certifications & Technical Training
                    </h3>

<p>
                        A collection of professional certifications and
                        technical training in software development,
                        databases, cloud infrastructure, and systems
                        administration.
                    </p>

<div className="certificate-count">
                        <span className="count-number">
                            {String(items.length).padStart(2, '0')}
                        </span>

<span>
                            {showAll
                                ? 'All Professional Certificates & Training'
                                : 'Featured Professional Certificates'}
                        </span>
                    </div>
                </motion.header>

                <CertificateGrid items={items} />

{!showAll && (
                    <div className="certificate-more">
                        <p>
                            Explore the rest of my professional certifications
                            and technical training.
                        </p>

<a href="/certificates" className="certificate-more-link">
                            View All Certificates
                            <span>↗</span>
                        </a>
                    </div>
                )}

<motion.div
                    className="certificate-footer"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <span />

<p>
                        Continuous learning. Practical skills. Better solutions.
                    </p>

<span />
                </motion.div>
            </div>
        </section>
    );
};

/* =========================================
   HOMEPAGE: 5 FEATURED CERTIFICATES
========================================= */

const Certificate = () => {
    return (
        <CertificateSection
            items={featuredCertificates}
        />
    );
};

/* =========================================
   FULL CERTIFICATES PAGE: ALL 10
========================================= */

export const AllCertificates = () => {
    return (
        <CertificateSection
            items={certificates}
            showAll
        />
    );
};

export { Certificate };
export default Certificate;
