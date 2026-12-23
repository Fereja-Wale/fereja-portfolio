
import React from 'react';
import { motion } from 'framer-motion';

import introduction from '../images/introduction.png';
import htmlcss from '../images/htmlcss.png';
import javascript from '../images/javascript.png';
import versioncontrol from '../images/versioncontrol.png';
import reactbasics from '../images/reactbasics.png';

const certificates = [
    {
        image: introduction,
        title: 'Introduction to Front-End Development',
        alt: 'Meta Introduction to Front-End Development Certificate'
    },
    {
        image: htmlcss,
        title: 'HTML and CSS in Depth',
        alt: 'Meta HTML and CSS in Depth Certificate'
    },
    {
        image: javascript,
        title: 'Programming with JavaScript',
        alt: 'Meta Programming with JavaScript Certificate'
    },
    {
        image: versioncontrol,
        title: 'Version Control',
        alt: 'Meta Version Control Certificate'
    },
    {
        image: reactbasics,
        title: 'React Basics',
        alt: 'Meta React Basics Certificate'
    }
];

export const Certificate = () => {
    return (
        <>
            <section className="certificate-premium" id="certificates">
                <div className="certificate-glow certificate-glow-one" />
                <div className="certificate-glow certificate-glow-two" />

                <div className="certificate-container">

                    {/* HEADER */}
                    <motion.div
                        className="certificate-header"
                        initial={{ opacity: 0, y: 35 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="certificate-eyebrow">
                            <span className="eyebrow-dot" />
                            PROFESSIONAL DEVELOPMENT
                        </span>

                        <h2 className="certificate-heading">
                            My <span>Certificates</span>
                        </h2>

                        <h3 className="certificate-tagline">
                            Meta Front-End Developer Professional Certificate
                        </h3>

                        <p className="certificate-description">
                            Professional training and certifications in modern
                            front-end development, including HTML, CSS,
                            JavaScript, React, and version control.
                        </p>

                        <div className="certificate-summary">
                            <span className="summary-icon">✦</span>
                            <span>
                                <strong>5</strong> Professional Course Certificates
                            </span>
                        </div>
                    </motion.div>

                    {/* CERTIFICATE GRID */}
                    <div className="certificate-grid">
                        {certificates.map((certificate, index) => (
                            <motion.article
                                className="certificate-card"
                                key={certificate.title}
                                initial={{ opacity: 0, y: 35 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.12 }}
                                transition={{
                                    duration: 0.55,
                                    delay: (index % 2) * 0.12
                                }}
                                whileHover={{ y: -7 }}
                            >
                                <div className="certificate-card-header">
                                    <div className="certificate-number">
                                        {String(index + 1).padStart(2, '0')}
                                    </div>

                                    <div className="certificate-card-title">
                                        <span className="certificate-label">
                                            META COURSE
                                        </span>
                                        <h4>{certificate.title}</h4>
                                    </div>

                                    <div className="certificate-check">
                                        ✓
                                    </div>
                                </div>

                                <div className="certificate-image-frame">
                                    <div className="certificate-image">
                                        <img
                                            src={certificate.image}
                                            alt={certificate.alt}
                                            loading="lazy"
                                        />
                                    </div>

                                    <div className="certificate-image-caption">
                                        <span className="caption-mark">✦</span>
                                        Meta Professional Certificate
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>

                    {/* FOOTER NOTE */}
                    <motion.div
                        className="certificate-footer"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="footer-line" />
                        <p>
                            Continuous learning. Practical skills. Better solutions.
                        </p>
                        <span className="footer-line" />
                    </motion.div>

                </div>
            </section>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

                .certificate-premium {
                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    box-sizing: border-box;
                    padding: 105px 24px 95px;
                    overflow: hidden;
                    background:
                        radial-gradient(ellipse at 5% 15%, rgba(180, 199, 255, 0.32), transparent 36%),
                        radial-gradient(ellipse at 95% 75%, rgba(211, 190, 255, 0.28), transparent 35%),
                        linear-gradient(135deg, #f8faff 0%, #f0f4ff 50%, #fcfaff 100%);
                    color: #17233e;
                    font-family: 'Manrope', sans-serif;
                }

                .certificate-premium *,
                .certificate-premium *::before,
                .certificate-premium *::after {
                    box-sizing: border-box;
                }

                .certificate-glow {
                    position: absolute;
                    z-index: -1;
                    width: 360px;
                    height: 360px;
                    border-radius: 50%;
                    filter: blur(90px);
                    opacity: 0.34;
                    pointer-events: none;
                    animation: certificateFloat 13s ease-in-out infinite alternate;
                }

                .certificate-glow-one {
                    top: 12%;
                    left: -210px;
                    background: #a8caff;
                }

                .certificate-glow-two {
                    right: -210px;
                    bottom: 8%;
                    background: #c5aaff;
                    animation-delay: -5s;
                }

                .certificate-container {
                    position: relative;
                    width: 100%;
                    max-width: 1180px;
                    margin: 0 auto;
                }

                .certificate-header {
                    max-width: 800px;
                    margin: 0 auto 55px;
                    text-align: center;
                }

                .certificate-eyebrow {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: 20px;
                    padding: 10px 17px;
                    border: 1px solid rgba(94, 112, 218, 0.17);
                    border-radius: 50px;
                    background: rgba(255, 255, 255, 0.78);
                    color: #5969d8;
                    font-size: 11px;
                    font-weight: 800;
                    letter-spacing: 2px;
                }

                .eyebrow-dot {
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                    background: #6874e8;
                    box-shadow: 0 0 0 4px rgba(104, 116, 232, 0.12);
                }

                .certificate-heading {
                    margin: 0 0 18px;
                    color: #192541;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    font-size: clamp(42px, 5.5vw, 64px);
                    font-weight: 800;
                    letter-spacing: -2.8px;
                    line-height: 1.15;
                }

                .certificate-heading span {
                    background: linear-gradient(100deg, #398de8, #7162e7, #9a65d5);
                    background-clip: text;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }

                .certificate-tagline {
                    margin: 0 auto 15px;
                    color: #344363;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    font-size: clamp(19px, 2.8vw, 27px);
                    font-weight: 800;
                    letter-spacing: -0.8px;
                    line-height: 1.45;
                }

                .certificate-description {
                    max-width: 650px;
                    margin: 0 auto;
                    color: #6d7991;
                    font-size: 14px;
                    font-weight: 500;
                    line-height: 1.9;
                }

                .certificate-summary {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    margin-top: 25px;
                    padding: 11px 18px;
                    border: 1px solid #e2e7fa;
                    border-radius: 12px;
                    background: rgba(255, 255, 255, 0.8);
                    color: #66738d;
                    font-size: 12px;
                    font-weight: 600;
                    box-shadow: 0 5px 18px rgba(55, 72, 130, 0.05);
                }

                .certificate-summary strong {
                    color: #5e68d8;
                    font-weight: 800;
                }

                .summary-icon {
                    color: #8b69e7;
                    font-size: 17px;
                }

                .certificate-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 26px;
                    align-items: start;
                }

                .certificate-card {
                    min-width: 0;
                    padding: 22px;
                    overflow: hidden;
                    border: 1px solid rgba(220, 227, 245, 0.95);
                    border-radius: 21px;
                    background: rgba(255, 255, 255, 0.92);
                    box-shadow:
                        0 13px 35px rgba(47, 64, 116, 0.07),
                        0 2px 7px rgba(47, 64, 116, 0.025);
                    transition: border-color 0.3s ease, box-shadow 0.3s ease;
                }

                .certificate-card:hover {
                    border-color: rgba(126, 135, 231, 0.5);
                    box-shadow: 0 22px 45px rgba(65, 78, 145, 0.13);
                }

                .certificate-card-header {
                    display: flex;
                    align-items: center;
                    gap: 13px;
                    min-height: 54px;
                    margin-bottom: 18px;
                }

                .certificate-number {
                    display: flex;
                    flex: 0 0 43px;
                    align-items: center;
                    justify-content: center;
                    width: 43px;
                    height: 43px;
                    border: 1px solid #dfe5ff;
                    border-radius: 13px;
                    background: linear-gradient(145deg, #edf3ff, #f1edff);
                    color: #6571d9;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    font-size: 13px;
                    font-weight: 800;
                }

                .certificate-card-title {
                    flex: 1;
                    min-width: 0;
                }

                .certificate-label {
                    display: block;
                    margin-bottom: 5px;
                    color: #8791b1;
                    font-size: 9px;
                    font-weight: 800;
                    letter-spacing: 1.6px;
                }

                .certificate-card-title h4 {
                    margin: 0;
                    color: #263451;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    font-size: 15px;
                    font-weight: 800;
                    line-height: 1.5;
                }

                .certificate-check {
                    display: flex;
                    flex: 0 0 27px;
                    align-items: center;
                    justify-content: center;
                    width: 27px;
                    height: 27px;
                    border-radius: 50%;
                    background: #eaf7f1;
                    color: #36a47a;
                    font-size: 13px;
                    font-weight: 800;
                }

                .certificate-image-frame {
                    padding: 11px;
                    border: 1px solid #e8ecf6;
                    border-radius: 13px;
                    background: linear-gradient(145deg, #f8faff, #f5f3ff);
                }

                .certificate-image {
                    width: 100%;
                    overflow: hidden;
                    border-radius: 7px;
                    background: #fff;
                    box-shadow: 0 4px 13px rgba(34, 48, 86, 0.08);
                }

                .certificate-image img {
                    display: block;
                    width: 100%;
                    max-width: 100%;
                    height: auto;
                    object-fit: contain;
                    transition: transform 0.5s ease;
                }

                .certificate-card:hover .certificate-image img {
                    transform: scale(1.025);
                }

                .certificate-image-caption {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 7px;
                    padding: 12px 5px 2px;
                    color: #8791a8;
                    font-size: 10px;
                    font-weight: 700;
                    letter-spacing: 0.3px;
                }

                .caption-mark {
                    color: #8a70df;
                    font-size: 13px;
                }

                .certificate-footer {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 17px;
                    margin-top: 48px;
                }

                .certificate-footer p {
                    margin: 0;
                    color: #78849a;
                    font-size: 12px;
                    font-weight: 700;
                    text-align: center;
                }

                .footer-line {
                    width: 45px;
                    height: 1px;
                    background: linear-gradient(90deg, transparent, #aeb9e5);
                }

                .footer-line:last-child {
                    transform: rotate(180deg);
                }

                @keyframes certificateFloat {
                    from {
                        transform: translate3d(0, 0, 0) scale(1);
                    }
                    to {
                        transform: translate3d(25px, -25px, 0) scale(1.12);
                    }
                }

                @media (max-width: 850px) {
                    .certificate-premium {
                        padding: 85px 20px;
                    }

                    .certificate-grid {
                        gap: 19px;
                    }

                    .certificate-card {
                        padding: 17px;
                    }

                    .certificate-card-title h4 {
                        font-size: 14px;
                    }
                }

                @media (max-width: 620px) {
                    .certificate-premium {
                        padding: 70px 16px;
                    }

                    .certificate-header {
                        margin-bottom: 35px;
                    }

                    .certificate-heading {
                        font-size: 45px;
                        letter-spacing: -2px;
                    }

                    .certificate-tagline {
                        font-size: 21px;
                    }

                    .certificate-description {
                        font-size: 13px;
                    }

                    .certificate-grid {
                        grid-template-columns: minmax(0, 1fr);
                        gap: 20px;
                    }

                    .certificate-card {
                        padding: 17px;
                    }

                    .certificate-card-title h4 {
                        font-size: 15px;
                    }

                    .certificate-footer {
                        gap: 10px;
                        margin-top: 35px;
                    }

                    .certificate-footer p {
                        font-size: 10px;
                    }

                    .footer-line {
                        width: 25px;
                    }
                }

                @media (max-width: 380px) {
                    .certificate-premium {
                        padding-right: 12px;
                        padding-left: 12px;
                    }

                    .certificate-heading {
                        font-size: 39px;
                    }

                    .certificate-eyebrow {
                        font-size: 9px;
                        letter-spacing: 1.5px;
                    }

                    .certificate-card {
                        padding: 13px;
                    }

                    .certificate-card-header {
                        gap: 9px;
                    }

                    .certificate-card-title h4 {
                        font-size: 13px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .certificate-premium *,
                    .certificate-premium *::before,
                    .certificate-premium *::after {
                        animation-duration: 0.01ms !important;
                        animation-iteration-count: 1 !important;
                        transition-duration: 0.01ms !important;
                    }
                }
            `}</style>
        </>
    );
};

export default Certificate;
