
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';

import {
    uiDevelopment,
    reactDevelopment,
    firebaseDevelopment,
    allDevelopment
} from '../redux/actions';

export const Projects = ({ setImgModal, setProjectImg }) => {
    const dispatch = useDispatch();

    const { projects = [], active = 'All' } =
        useSelector(state => state.operationsReducer || {});

    const categories = [
        {
            label: 'All',
            value: 'All',
            action: () => dispatch(allDevelopment('All'))
        },
        {
            label: 'UI Development',
            value: 'UI-Development',
            action: () => dispatch(uiDevelopment('UI-Development'))
        },
        {
            label: 'React & Full-Stack',
            value: 'React-JS',
            action: () => dispatch(reactDevelopment('React-JS'))
        },
        {
            label: 'Firebase',
            value: 'Firebase',
            action: () => dispatch(firebaseDevelopment('Firebase'))
        }
    ];

    const handleImageModal = (img) => {
        if (!img) return;
        setImgModal(true);
        setProjectImg(img);
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 25 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.55,
                ease: 'easeOut'
            }
        },
        exit: {
            opacity: 0,
            y: 15,
            transition: { duration: 0.2 }
        }
    };

    return (
        <>
            <section className="projects-premium" id="projects">

                <div className="projects-background-glow glow-one" />
                <div className="projects-background-glow glow-two" />

                <div className="projects-container">

                    {/* SECTION HEADING */}
                    <motion.div
                        className="projects-header"
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="projects-eyebrow">
                            SELECTED WORK
                        </span>

                        <h2 className="projects-main-title">
                            Projects
                            <span className="title-decoration" />
                        </h2>

                        <h3 className="projects-subtitle">
                            Selected Projects & Engineering Solutions
                        </h3>

                        <p className="projects-intro">
                            Explore selected applications and technical work.
                            Each project highlights the technologies used and
                            the kind of product, integration, or user experience
                            I can help deliver. Open a live demo or code sample
                            to inspect the implementation.
                        </p>
                    </motion.div>

                    {/* FILTER BUTTONS */}
                    <motion.div
                        className="projects-filter"
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        {categories.map(category => (
                            <button
                                key={category.value}
                                type="button"
                                className={`project-filter-btn ${
                                    active === category.value ? 'active' : ''
                                }`}
                                onClick={category.action}
                            >
                                {category.label}
                            </button>
                        ))}
                    </motion.div>

                    {/* PROJECT TOOLBAR */}
                    <div className="projects-toolbar">
                        <h3 className="projects-category-title">
                            {categories.find(
                                category => category.value === active
                            )?.label || 'All'}
                        </h3>

                        <span className="projects-total">
                            Total Projects:{' '}
                            <strong>{projects.length}</strong>
                        </span>
                    </div>

                    {/* PROJECT GRID */}
                    <motion.div className="projects-grid" layout>
                        <AnimatePresence mode="popLayout">
                            {projects.length > 0 ? (
                                projects.map((project, index) => (
                                    <motion.article
                                        className="project-card"
                                        key={project.id || project.title}
                                        variants={cardVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        layout
                                        transition={{
                                            layout: { duration: 0.35 }
                                        }}
                                    >
                                        {/* PROJECT IMAGE */}
                                        {project.img && (
                                            <div className="project-image-wrapper">
                                                <img
                                                    src={project.img}
                                                    alt={`${project.title} project preview`}
                                                    className="project-image"
                                                    loading="lazy"
                                                />

                                                {project.fullSnap && (
                                                    <button
                                                        type="button"
                                                        className="project-image-action"
                                                        onClick={() =>
                                                            handleImageModal(
                                                                project.fullSnap
                                                            )
                                                        }
                                                        aria-label={`View ${project.title} image`}
                                                    >
                                                        <span>View Preview</span>
                                                        <span aria-hidden="true">↗</span>
                                                    </button>
                                                )}
                                            </div>
                                        )}

                                        <div className="project-content">

                                            <div className="project-card-top">
                                                <span className="project-number">
                                                    PROJECT {String(index + 1).padStart(2, '0')}
                                                </span>

                                                <span className="project-dot" />
                                            </div>

                                            <h3 className="project-title">
                                                {project.title}
                                            </h3>

                                            <span className="project-detail-label">
                                                PROJECT OVERVIEW
                                            </span>
                                            <p className="project-description">
                                                {project.description}
                                            </p>

                                            {/* TECHNOLOGIES */}
                                            {project.tech && (
                                                <div className="project-tech">
                                                    {Array.isArray(project.tech)
                                                        ? project.tech.map(
                                                            (technology, techIndex) => (
                                                                <span
                                                                    key={`${technology}-${techIndex}`}
                                                                >
                                                                    {technology}
                                                                </span>
                                                            )
                                                        )
                                                        : project.tech.split('/').map(
                                                            (technology, techIndex) => (
                                                                <span
                                                                    key={`${technology.trim()}-${techIndex}`}
                                                                >
                                                                    {technology.trim()}
                                                                </span>
                                                            )
                                                        )
                                                    }
                                                </div>
                                            )}

                                            {/* PROJECT LINKS */}
                                            <div className="project-actions">

                                                {project.github &&
                                                project.github !== 'Confidential' ? (
                                                    <a
                                                        href={project.github}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="project-link github-link"
                                                    >
                                                        <span>View Code</span>
                                                        <span aria-hidden="true">↗</span>
                                                    </a>
                                                ) : (
                                                    <span className="project-unavailable">
                                                        Code Not Public
                                                    </span>
                                                )}

                                                {project.link &&
                                                project.link !== 'Confidential' ? (
                                                    <a
                                                        href={project.link}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="project-link demo-link"
                                                    >
                                                        <span>Explore Live Project</span>
                                                        <span aria-hidden="true">↗</span>
                                                    </a>
                                                ) : (
                                                    <span className="project-unavailable">
                                                        Demo Not Available
                                                    </span>
                                                )}

                                            </div>
                                        </div>
                                    </motion.article>
                                ))
                            ) : (
                                <motion.div
                                    className="projects-empty"
                                    key="empty"
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                >
                                    <span className="empty-icon">✦</span>
                                    <h3>No projects found</h3>
                                    <p>
                                        There are currently no projects in this
                                        category. Select another category to
                                        explore more work.
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>

                </div>
            </section>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

                .projects-premium {
                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    overflow: hidden;
                    padding: 105px 24px 115px;
                    background:
                        radial-gradient(ellipse at 8% 12%, rgba(183, 197, 255, 0.30), transparent 36%),
                        radial-gradient(ellipse at 92% 65%, rgba(208, 190, 255, 0.25), transparent 35%),
                        linear-gradient(135deg, #f8faff 0%, #f0f4ff 48%, #fbf9ff 100%);
                    font-family: 'DM Sans', sans-serif;
                    color: #17233e;
                }

                .projects-premium *,
                .projects-premium *::before,
                .projects-premium *::after {
                    box-sizing: border-box;
                }

                .projects-background-glow {
                    position: absolute;
                    z-index: -1;
                    width: 390px;
                    height: 390px;
                    border-radius: 50%;
                    filter: blur(90px);
                    opacity: 0.35;
                    pointer-events: none;
                    animation: projectGlow 12s ease-in-out infinite alternate;
                }

                .glow-one {
                    top: 8%;
                    left: -220px;
                    background: #a9c8ff;
                }

                .glow-two {
                    right: -220px;
                    bottom: 4%;
                    background: #c9adff;
                    animation-delay: -5s;
                }

                .projects-container {
                    position: relative;
                    z-index: 1;
                    width: 100%;
                    max-width: 1320px;
                    margin: 0 auto;
                }

                /* HEADER */

                .projects-header {
                    max-width: 850px;
                    margin: 0 auto;
                    text-align: center;
                }

                .projects-eyebrow {
                    display: inline-flex;
                    align-items: center;
                    gap: 9px;
                    margin-bottom: 20px;
                    padding: 9px 16px;
                    border: 1px solid rgba(89, 108, 220, 0.17);
                    border-radius: 50px;
                    background: rgba(255, 255, 255, 0.75);
                    color: #5969d8;
                    font-size: 11px;
                    font-weight: 800;
                    letter-spacing: 2px;
                }

                .projects-eyebrow::before {
                    content: '';
                    width: 7px;
                    height: 7px;
                    flex-shrink: 0;
                    border-radius: 50%;
                    background: #6b71ed;
                    box-shadow: 0 0 0 4px rgba(107, 113, 237, 0.12);
                }

                .projects-main-title {
                    position: relative;
                    display: inline-block;
                    margin: 0 0 20px;
                    color: #17233e;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(42px, 5.5vw, 66px);
                    font-weight: 800;
                    letter-spacing: -2.5px;
                    line-height: 1.15;
                }

                .title-decoration {
                    position: absolute;
                    width: 54px;
                    height: 5px;
                    bottom: -12px;
                    left: 50%;
                    transform: translateX(-50%);
                    border-radius: 20px;
                    background: linear-gradient(90deg, #398ce9, #8c62ee);
                }

                .projects-subtitle {
                    margin: 28px 0 15px;
                    background: linear-gradient(100deg, #397fe0, #765be4, #a15fce);
                    background-clip: text;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(21px, 3vw, 35px);
                    font-weight: 800;
                    letter-spacing: -0.8px;
                    line-height: 1.4;
                }

                .projects-intro {
                    max-width: 760px;
                    margin: 0 auto;
                    color: #68758e;
                    font-size: 15px;
                    font-weight: 500;
                    line-height: 1.9;
                }

                /* FILTERS */

                .projects-filter {
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: center;
                    gap: 13px;
                    margin: 48px 0 42px;
                }

                .project-filter-btn {
                    position: relative;
                    min-width: 150px;
                    padding: 15px 23px;
                    overflow: hidden;
                    border: 1px solid #dfe5f5;
                    border-radius: 13px;
                    background: rgba(255, 255, 255, 0.85);
                    color: #56627c;
                    font-family: 'DM Sans', sans-serif;
                    font-size: 13px;
                    font-weight: 800;
                    cursor: pointer;
                    box-shadow: 0 5px 18px rgba(49, 68, 116, 0.055);
                    transition:
                        color 0.3s ease,
                        background 0.3s ease,
                        border-color 0.3s ease,
                        transform 0.3s ease,
                        box-shadow 0.3s ease;
                }

                .project-filter-btn:hover {
                    transform: translateY(-3px);
                    border-color: #aab9f6;
                    color: #4d61d6;
                    box-shadow: 0 12px 25px rgba(74, 96, 190, 0.12);
                }

                .project-filter-btn.active {
                    border-color: transparent;
                    background: linear-gradient(110deg, #398ee8, #6865e8 58%, #8b5fe4);
                    color: #fff;
                    box-shadow: 0 10px 25px rgba(86, 105, 220, 0.27);
                }

                /* TOOLBAR */

                .projects-toolbar {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 16px;
                    margin: 0 5px 23px;
                }

                .projects-category-title {
                    margin: 0;
                    color: #202d49;
                    font-family: 'Manrope', sans-serif;
                    font-size: 23px;
                    font-weight: 800;
                    letter-spacing: -0.5px;
                }

                .projects-total {
                    color: #8a94a9;
                    font-size: 13px;
                    font-weight: 600;
                }

                .projects-total strong {
                    color: #5969d8;
                    font-weight: 800;
                }

                /* PROJECT GRID */

                .projects-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 27px;
                    align-items: stretch;
                }

                .project-card {
                    position: relative;
                    display: flex;
                    flex-direction: column;
                    min-width: 0;
                    overflow: hidden;
                    border: 1px solid rgba(219, 226, 244, 0.95);
                    border-radius: 22px;
                    background: rgba(255, 255, 255, 0.94);
                    box-shadow:
                        0 12px 35px rgba(46, 62, 110, 0.075),
                        0 2px 7px rgba(46, 62, 110, 0.025);
                    transition:
                        transform 0.35s ease,
                        box-shadow 0.35s ease,
                        border-color 0.35s ease;
                }

                .project-card:hover {
                    transform: translateY(-7px);
                    border-color: rgba(133, 145, 235, 0.55);
                    box-shadow:
                        0 22px 48px rgba(59, 76, 143, 0.13),
                        0 5px 12px rgba(59, 76, 143, 0.05);
                }

                /* IMAGE */

                .project-image-wrapper {
                    position: relative;
                    width: 100%;
                    height: 225px;
                    overflow: hidden;
                    background: linear-gradient(135deg, #eaf0ff, #f4edff);
                }

                .project-image {
                    display: block;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transition: transform 0.7s ease;
                }

                .project-card:hover .project-image {
                    transform: scale(1.045);
                }

                .project-image-action {
                    position: absolute;
                    right: 15px;
                    bottom: 15px;
                    display: flex;
                    align-items: center;
                    gap: 9px;
                    padding: 11px 15px;
                    border: 1px solid rgba(255,255,255,0.7);
                    border-radius: 10px;
                    background: rgba(255,255,255,0.95);
                    color: #4e5fc9;
                    font-family: 'DM Sans', sans-serif;
                    font-size: 12px;
                    font-weight: 800;
                    cursor: pointer;
                    box-shadow: 0 5px 18px rgba(22, 35, 68, 0.12);
                    transition: transform 0.25s ease;
                }

                .project-image-action:hover {
                    transform: translateY(-3px);
                }

                /* CONTENT */

                .project-content {
                    display: flex;
                    flex: 1;
                    flex-direction: column;
                    padding: 27px 28px 25px;
                }

                .project-card-top {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 17px;
                }

                .project-number {
                    color: #7886d8;
                    font-size: 10px;
                    font-weight: 800;
                    letter-spacing: 1.8px;
                }

                .project-dot {
                    width: 9px;
                    height: 9px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #4d9bec, #9870ec);
                    box-shadow: 0 0 0 5px rgba(105, 119, 224, 0.10);
                }

                .project-title {
                    margin: 0 0 13px;
                    color: #1b2946;
                    font-family: 'Manrope', sans-serif;
                    font-size: 22px;
                    font-weight: 800;
                    letter-spacing: -0.45px;
                    line-height: 1.4;
                    overflow-wrap: anywhere;
                }

                .project-description {
                    margin: 0 0 23px;
                    color: #68758c;
                    font-size: 14px;
                    font-weight: 500;
                    line-height: 1.85;
                }

                /* PROJECT CONTEXT & TECHNOLOGY TAGS */

                .project-detail-label {
                    display: block;
                    margin: 0 0 8px;
                    color: #7786d8;
                    font-size: 9px;
                    font-weight: 800;
                    letter-spacing: 1.7px;
                }

                .project-tech {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                    margin: auto 0 24px;
                }

                .project-tech span {
                    display: inline-flex;
                    align-items: center;
                    padding: 7px 11px;
                    border: 1px solid #e1e7fb;
                    border-radius: 7px;
                    background: #f2f5ff;
                    color: #5266bd;
                    font-size: 11px;
                    font-weight: 800;
                    line-height: 1.4;
                    transition: all 0.25s ease;
                }

                .project-tech span:hover {
                    transform: translateY(-2px);
                    border-color: #b8c4f5;
                    background: #e9edff;
                }

                /* ACTIONS */

                .project-actions {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    gap: 11px;
                    padding-top: 19px;
                    border-top: 1px solid #edf0f8;
                }

                .project-link {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                    min-height: 42px;
                    padding: 10px 16px;
                    border: 1px solid transparent;
                    border-radius: 10px;
                    text-decoration: none;
                    font-size: 12px;
                    font-weight: 800;
                    transition:
                        transform 0.25s ease,
                        box-shadow 0.25s ease,
                        background 0.25s ease;
                }

                .project-link:hover {
                    transform: translateY(-3px);
                }

                .github-link {
                    border-color: #e0e5f1;
                    background: #f5f7fc;
                    color: #34415e;
                }

                .github-link:hover {
                    background: #eaf0ff;
                    box-shadow: 0 6px 15px rgba(65, 85, 150, 0.10);
                }

                .demo-link {
                    background: linear-gradient(110deg, #398ee8, #7162e7);
                    color: #fff;
                    box-shadow: 0 5px 14px rgba(83, 105, 210, 0.19);
                }

                .demo-link:hover {
                    box-shadow: 0 9px 20px rgba(83, 105, 210, 0.30);
                }

                .project-unavailable {
                    color: #9aa3b5;
                    font-size: 11px;
                    font-weight: 700;
                }

                /* EMPTY STATE */

                .projects-empty {
                    grid-column: 1 / -1;
                    padding: 55px 25px;
                    border: 1px dashed #cdd6f0;
                    border-radius: 20px;
                    background: rgba(255, 255, 255, 0.7);
                    text-align: center;
                }

                .empty-icon {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    width: 48px;
                    height: 48px;
                    margin-bottom: 13px;
                    border-radius: 15px;
                    background: #edf0ff;
                    color: #6a70dc;
                    font-size: 24px;
                }

                .projects-empty h3 {
                    margin: 0 0 9px;
                    color: #263452;
                    font-size: 19px;
                    font-weight: 800;
                }

                .projects-empty p {
                    max-width: 430px;
                    margin: 0 auto;
                    color: #78849b;
                    font-size: 13px;
                    line-height: 1.8;
                }

                /* ANIMATION */

                @keyframes projectGlow {
                    from {
                        transform: translate3d(0, 0, 0) scale(1);
                    }
                    to {
                        transform: translate3d(30px, -25px, 0) scale(1.12);
                    }
                }

                /* TABLET */

                @media (max-width: 900px) {
                    .projects-premium {
                        padding: 85px 22px 90px;
                    }

                    .projects-grid {
                        gap: 20px;
                    }

                    .project-content {
                        padding: 23px 21px;
                    }
                }

                /* MOBILE */

                @media (max-width: 680px) {
                    .projects-premium {
                        padding: 72px 17px 75px;
                    }

                    .projects-main-title {
                        font-size: 45px;
                        letter-spacing: -1.8px;
                    }

                    .projects-subtitle {
                        font-size: 24px;
                    }

                    .projects-intro {
                        font-size: 13px;
                    }

                    .projects-filter {
                        gap: 9px;
                        margin: 34px 0;
                    }

                    .project-filter-btn {
                        min-width: 0;
                        padding: 12px 15px;
                        font-size: 11px;
                    }

                    .projects-grid {
                        grid-template-columns: 1fr;
                        gap: 20px;
                    }

                    .projects-toolbar {
                        margin-bottom: 19px;
                    }

                    .projects-category-title {
                        font-size: 20px;
                    }

                    .project-image-wrapper {
                        height: 205px;
                    }
                }

                @media (max-width: 400px) {
                    .projects-premium {
                        padding-right: 13px;
                        padding-left: 13px;
                    }

                    .projects-main-title {
                        font-size: 39px;
                    }

                    .projects-subtitle {
                        font-size: 21px;
                    }

                    .project-filter-btn {
                        padding: 11px 12px;
                        font-size: 10px;
                    }

                    .project-content {
                        padding: 21px 17px;
                    }

                    .project-title {
                        font-size: 20px;
                    }

                    .project-actions {
                        gap: 8px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .projects-premium *,
                    .projects-premium *::before,
                    .projects-premium *::after {
                        animation: none !important;
                        transition: none !important;
                        scroll-behavior: auto !important;
                    }
                }
            `}</style>
        </>
    );
};

export default Projects;
