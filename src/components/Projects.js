```jsx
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
            transition: { duration: 0.45, ease: 'easeOut' }
        },
        exit: {
            opacity: 0,
            y: 12,
            transition: { duration: 0.2 }
        }
    };

    return (
        <>
            <section className="projects-premium" id="projects">
                <div className="projects-container">

                    {/* HEADING */}
                    <motion.div
                        className="projects-header"
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="projects-heading-small">
                            Projects
                        </span>

                        <h2 className="projects-main-title">
                            Checkout some of my best{' '}
                            <span>projects</span>
                        </h2>

                        <p className="projects-intro">
                            A selection of web applications and development
                            projects showcasing my work with frontend
                            technologies, APIs, databases, and Firebase.
                        </p>
                    </motion.div>

                    {/* FILTERS */}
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
                            Total Projects: <strong>{projects.length}</strong>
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
                                        {/* PROJECT INFORMATION */}
                                        <div className="project-content">
                                            <div className="project-card-top">
                                                <span className="project-number">
                                                    PROJECT {String(index + 1).padStart(2, '0')}
                                                </span>
                                            </div>

                                            <h3 className="project-title">
                                                {project.title}
                                            </h3>

                                            <p className="project-description">
                                                {project.description}
                                            </p>

                                            {/* TECHNOLOGIES */}
                                            {project.tech && (
                                                <div className="project-tech">
                                                    {Array.isArray(project.tech)
                                                        ? project.tech.map(
                                                            (technology, techIndex) => (
                                                                <span key={`${technology}-${techIndex}`}>
                                                                    {technology}
                                                                </span>
                                                            )
                                                        )
                                                        : project.tech.split('/').map(
                                                            (technology, techIndex) => (
                                                                <span key={`${technology.trim()}-${techIndex}`}>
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
                                                        GitHub <span>↗</span>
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
                                                        Live Demo <span>↗</span>
                                                    </a>
                                                ) : (
                                                    <span className="project-unavailable">
                                                        Demo Not Available
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {/* PROJECT IMAGE */}
                                        {project.img && (
                                            <div className="project-image-wrapper">
                                                <button
                                                    type="button"
                                                    className="project-image-button"
                                                    onClick={() =>
                                                        project.fullSnap &&
                                                        handleImageModal(project.fullSnap)
                                                    }
                                                    disabled={!project.fullSnap}
                                                    aria-label={`View ${project.title} preview`}
                                                >
                                                    <img
                                                        src={project.img}
                                                        alt={`${project.title} project preview`}
                                                        className="project-image"
                                                        loading="lazy"
                                                    />

                                                    {project.fullSnap && (
                                                        <span className="project-image-overlay">
                                                            View Image ↗
                                                        </span>
                                                    )}
                                                </button>
                                                <span className="project-image-caption">
                                                    Click to enlarge image
                                                </span>
                                            </div>
                                        )}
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
                                    <h3>No projects found</h3>
                                    <p>
                                        Select another category to explore more projects.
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
                    --project-bg: #001632;
                    --project-panel: #001127;
                    --project-panel-hover: #031d3d;
                    --project-cyan: #20b8e5;
                    --project-gold: #f2ad00;
                    --project-white: #f4f7fc;
                    --project-muted: #b3c1d3;

                    position: relative;
                    width: 100%;
                    padding: 95px 24px 110px;
                    overflow: hidden;
                    isolation: isolate;
                    background: var(--project-bg);
                    color: var(--project-white);
                    font-family: 'DM Sans', sans-serif;
                }

                .projects-premium *,
                .projects-premium *::before,
                .projects-premium *::after {
                    box-sizing: border-box;
                }

                .projects-container {
                    width: 100%;
                    max-width: 1320px;
                    margin: 0 auto;
                }

                /* HEADING */

                .projects-header {
                    max-width: 800px;
                    margin: 0 auto;
                    text-align: center;
                }

                .projects-heading-small {
                    display: block;
                    margin-bottom: 17px;
                    color: #ffffff;
                    font-family: 'Manrope', sans-serif;
                    font-size: 21px;
                    font-weight: 600;
                }

                .projects-main-title {
                    margin: 0;
                    color: #ffffff;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(27px, 3.5vw, 40px);
                    font-weight: 700;
                    letter-spacing: -1.3px;
                    line-height: 1.35;
                }

                .projects-main-title span {
                    color: var(--project-cyan);
                }

                .projects-intro {
                    max-width: 700px;
                    margin: 17px auto 0;
                    color: var(--project-muted);
                    font-size: 14px;
                    line-height: 1.8;
                }

                /* FILTER BUTTONS */

                .projects-filter {
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: center;
                    gap: 15px;
                    margin: 46px 0 34px;
                }

                .project-filter-btn {
                    min-width: 125px;
                    padding: 12px 19px;
                    border: 1px solid var(--project-gold);
                    border-radius: 0;
                    background: transparent;
                    color: #ffffff;
                    font-family: 'DM Sans', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }

                .project-filter-btn:hover {
                    background: rgba(242, 173, 0, 0.13);
                    color: var(--project-gold);
                    transform: translateY(-3px);
                }

                .project-filter-btn.active {
                    background: var(--project-gold);
                    border-color: var(--project-gold);
                    color: #ffffff;
                    box-shadow: 0 5px 18px rgba(242, 173, 0, 0.16);
                }

                /* TOOLBAR */

                .projects-toolbar {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 15px;
                    margin: 0 0 16px;
                }

                .projects-category-title {
                    margin: 0;
                    color: #ffffff;
                    font-size: 19px;
                    font-weight: 500;
                }

                .projects-total {
                    color: #b7c5d7;
                    font-size: 12px;
                }

                .projects-total strong {
                    color: var(--project-cyan);
                    font-weight: 800;
                }

                /* PROJECT GRID */

                .projects-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 15px;
                    align-items: stretch;
                }

                .project-card {
                    display: grid;
                    grid-template-columns: minmax(0, 1fr) 142px;
                    align-items: center;
                    gap: 17px;
                    min-width: 0;
                    min-height: 245px;
                    padding: 19px 16px;
                    border: 1px solid rgba(35, 80, 125, 0.15);
                    border-radius: 3px;
                    background: var(--project-panel);
                    transition:
                        background 0.3s ease,
                        border-color 0.3s ease,
                        transform 0.3s ease;
                }

                .project-card:hover {
                    background: var(--project-panel-hover);
                    border-color: rgba(32, 184, 229, 0.4);
                    transform: translateY(-3px);
                }

                /* PROJECT CONTENT */

                .project-content {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    min-width: 0;
                    height: 100%;
                }

                .project-card-top {
                    margin-bottom: 9px;
                }

                .project-number {
                    color: var(--project-cyan);
                    font-size: 9px;
                    font-weight: 700;
                    letter-spacing: 1.5px;
                }

                .project-title {
                    margin: 0 0 10px;
                    color: #ffffff;
                    font-family: 'Manrope', sans-serif;
                    font-size: 19px;
                    font-weight: 700;
                    line-height: 1.35;
                    overflow-wrap: anywhere;
                }

                .project-description {
                    margin: 0 0 13px;
                    color: #b9c6d7;
                    font-size: 12px;
                    line-height: 1.7;
                }

                /* TECHNOLOGIES */

                .project-tech {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 5px 8px;
                    margin: auto 0 15px;
                    color: var(--project-cyan);
                    font-size: 11px;
                    font-weight: 600;
                    line-height: 1.6;
                }

                .project-tech span:not(:last-child)::after {
                    content: '/';
                    margin-left: 8px;
                    color: #6e8ba7;
                }

                /* PROJECT BUTTONS */

                .project-actions {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    gap: 7px;
                    margin-top: 2px;
                }

                .project-link {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    min-height: 34px;
                    padding: 8px 12px;
                    border: 1px solid var(--project-gold);
                    border-radius: 0;
                    color: #ffffff;
                    font-size: 10px;
                    font-weight: 700;
                    text-decoration: none;
                    transition: all 0.25s ease;
                }

                .project-link:hover {
                    transform: translateY(-2px);
                    background: var(--project-gold);
                    color: #ffffff;
                }

                .project-link span {
                    font-size: 13px;
                }

                .demo-link {
                    background: var(--project-gold);
                    color: #ffffff;
                }

                .demo-link:hover {
                    background: #ffc229;
                    border-color: #ffc229;
                }

                .github-link {
                    background: transparent;
                }

                .github-link:hover {
                    background: var(--project-gold);
                }

                .project-unavailable {
                    display: inline-flex;
                    align-items: center;
                    min-height: 34px;
                    padding: 7px 10px;
                    border: 1px solid rgba(242, 173, 0, 0.65);
                    color: #cbd5e1;
                    font-size: 10px;
                    font-weight: 600;
                }

                /* PROJECT IMAGE */

                .project-image-wrapper {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    width: 100%;
                    min-width: 0;
                }

                .project-image-button {
                    position: relative;
                    display: block;
                    width: 100%;
                    height: 105px;
                    padding: 0;
                    overflow: hidden;
                    border: 0;
                    border-radius: 0;
                    background: #071e38;
                    cursor: pointer;
                }

                .project-image-button:disabled {
                    cursor: default;
                }

                .project-image {
                    display: block;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transition: transform 0.45s ease;
                }

                .project-card:hover .project-image {
                    transform: scale(1.07);
                }

                .project-image-overlay {
                    position: absolute;
                    inset: 0;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: rgba(0, 19, 43, 0.78);
                    color: #ffffff;
                    font-size: 11px;
                    font-weight: 700;
                    opacity: 0;
                    transition: opacity 0.3s ease;
                }

                .project-image-button:hover .project-image-overlay {
                    opacity: 1;
                }

                .project-image-caption {
                    margin-top: 6px;
                    color: var(--project-cyan);
                    font-size: 10px;
                    text-align: center;
                }

                /* EMPTY STATE */

                .projects-empty {
                    grid-column: 1 / -1;
                    padding: 55px 20px;
                    background: var(--project-panel);
                    text-align: center;
                }

                .projects-empty h3 {
                    color: #ffffff;
                    font-size: 21px;
                }

                .projects-empty p {
                    color: var(--project-muted);
                    font-size: 13px;
                }

                /* TABLET */

                @media (max-width: 1050px) {
                    .projects-grid {
                        grid-template-columns: 1fr;
                    }

                    .project-card {
                        grid-template-columns: minmax(0, 1fr) 180px;
                        min-height: 220px;
                    }

                    .project-image-button {
                        height: 125px;
                    }
                }

                /* MOBILE */

                @media (max-width: 600px) {
                    .projects-premium {
                        padding: 70px 16px 80px;
                    }

                    .projects-heading-small {
                        font-size: 19px;
                    }

                    .projects-main-title {
                        font-size: 27px;
                    }

                    .projects-intro {
                        font-size: 12px;
                    }

                    .projects-filter {
                        gap: 9px;
                        margin: 32px 0;
                    }

                    .project-filter-btn {
                        min-width: 0;
                        padding: 11px 13px;
                        font-size: 10px;
                    }

                    .projects-category-title {
                        font-size: 16px;
                    }

                    .projects-total {
                        font-size: 10px;
                    }

                    .projects-grid {
                        grid-template-columns: 1fr;
                        gap: 14px;
                    }

                    .project-card {
                        grid-template-columns: minmax(0, 1fr) 110px;
                        gap: 12px;
                        min-height: 0;
                        padding: 15px 12px;
                    }

                    .project-title {
                        font-size: 16px;
                    }

                    .project-description {
                        font-size: 11px;
                    }

                    .project-tech {
                        font-size: 10px;
                    }

                    .project-image-button {
                        height: 90px;
                    }

                    .project-image-caption {
                        font-size: 9px;
                    }

                    .project-link {
                        min-height: 31px;
                        padding: 7px 9px;
                        font-size: 9px;
                    }

                    .project-unavailable {
                        min-height: 31px;
                        padding: 6px 8px;
                        font-size: 9px;
                    }
                }

                @media (max-width: 380px) {
                    .project-card {
                        grid-template-columns: 1fr;
                    }

                    .project-image-wrapper {
                        grid-row: 1;
                        margin-bottom: 5px;
                    }

                    .project-image-button {
                        height: 165px;
                    }

                    .project-content {
                        grid-row: 2;
                    }

                    .projects-main-title {
                        font-size: 24px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .projects-premium *,
                    .projects-premium *::before,
                    .projects-premium *::after {
                        animation: none !important;
                        transition: none !important;
                    }
                }
            `}</style>
        </>
    );
};

export default Projects;
```
