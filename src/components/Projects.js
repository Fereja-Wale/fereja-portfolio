import React, { useState } from 'react';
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
    const [showAllProjects, setShowAllProjects] = useState(false);

    const { projects = [], active = 'All' } =
        useSelector(state => state.operationsReducer || {});

    const visibleProjects =
        active === 'All' && !showAllProjects
            ? projects.slice(0, 3)
            : projects;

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

    const handleImageModal = img => {
        if (!img) return;

        if (setImgModal) setImgModal(true);
        if (setProjectImg) setProjectImg(img);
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
            y: 15,
            transition: { duration: 0.2 }
        }
    };

    return (
        <>
            <section className="projects-showcase" id="projects">
                <div className="projects-light projects-light-one" />
                <div className="projects-light projects-light-two" />

                <div className="projects-inner">

                    <motion.header
                        className="projects-heading"
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="projects-heading-small">
                            My Work
                        </span>

                        <h2>
                            Selected <span>Projects</span>
                        </h2>

                        <p>
                            A collection of web applications and development
                            projects showcasing my experience with frontend
                            development, full-stack applications, APIs and
                            Firebase.
                        </p>
                    </motion.header>

                    <motion.div
                        className="projects-filters"
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        {categories.map(category => (
                            <button
                                key={category.value}
                                type="button"
                                onClick={() => {
                                    setShowAllProjects(false);
                                    category.action();
                                }}
                                className={`projects-filter-button ${
                                    active === category.value ? 'active' : ''
                                }`}
                            >
                                {category.label}
                            </button>
                        ))}
                    </motion.div>

                    <div className="projects-toolbar">
                        <h3>
                            {categories.find(
                                category => category.value === active
                            )?.label || 'All Projects'}
                        </h3>

                        <span>
                            Total Projects: <strong>{projects.length}</strong>
                        </span>
                    </div>

                    <motion.div className="projects-grid" layout>
                        <AnimatePresence mode="popLayout">
                            {visibleProjects.length > 0 ? (
                                visibleProjects.map((project, index) => (
                                    <motion.article
                                        key={project.id || project.title}
                                        className="project-item"
                                        variants={cardVariants}
                                        initial="hidden"
                                        animate="visible"
                                        exit="exit"
                                        layout
                                    >
                                        <div className="project-item-content">
                                            <span className="project-item-number">
                                                PROJECT {String(index + 1).padStart(2, '0')}
                                            </span>

                                            <h3 className="project-item-title">
                                                {project.title}
                                            </h3>

                                            <p className="project-item-description">
                                                {project.description}
                                            </p>

                                            {project.tech && (
                                                <div className="project-item-tech">
                                                    {Array.isArray(project.tech)
                                                        ? project.tech.map((technology, techIndex) => (
                                                            <span key={`${technology}-${techIndex}`}>
                                                                {technology}
                                                            </span>
                                                        ))
                                                        : project.tech.split('/').map((technology, techIndex) => (
                                                            <span key={`${technology.trim()}-${techIndex}`}>
                                                                {technology.trim()}
                                                            </span>
                                                        ))
                                                    }
                                                </div>
                                            )}

                                            <div className="project-item-actions">
                                                {project.github &&
                                                project.github !== 'Confidential' ? (
                                                    <a
                                                        href={project.github}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="project-action code-action"
                                                    >
                                                        View Code <span>↗</span>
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
                                                        className="project-action live-action"
                                                    >
                                                        Live Project <span>↗</span>
                                                    </a>
                                                ) : (
                                                    <span className="project-unavailable">
                                                        Demo Unavailable
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {project.img && (
                                            <div className="project-item-image">
                                                <img
                                                    src={project.img}
                                                    alt={`${project.title} preview`}
                                                    loading="lazy"
                                                />

                                                {project.fullSnap && (
                                                    <button
                                                        type="button"
                                                        className="project-preview-button"
                                                        onClick={() =>
                                                            handleImageModal(project.fullSnap)
                                                        }
                                                    >
                                                        View Image <span>↗</span>
                                                    </button>
                                                )}
                                            </div>
                                        )}
                                    </motion.article>
                                ))
                            ) : (
                                <motion.div
                                    className="projects-empty"
                                    key="empty"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                >
                                    <h3>No projects found</h3>
                                    <p>
                                        There are no projects in this category.
                                        Please select another filter.
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>

                    {active === 'All' && projects.length > 3 && (
                        <motion.div
                            className="projects-view-all-wrap"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.35 }}
                        >
                            <button
                                type="button"
                                className="projects-view-all-button"
                                onClick={() =>
                                    setShowAllProjects(current => !current)
                                }
                                aria-expanded={showAllProjects}
                            >
                                {showAllProjects
                                    ? 'Show Featured Projects'
                                    : 'View All Projects'}

                                <span aria-hidden="true">
                                    {showAllProjects ? '↑' : '↗'}
                                </span>
                            </button>

                            <p>
                                Explore the complete collection of projects and
                                development work.
                            </p>
                        </motion.div>
                    )}
                </div>
            </section>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

                .projects-showcase {
                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    padding: 90px 5% 110px;
                    overflow: hidden;
                    background: #031936;
                    color: #f4f8ff;
                    font-family: 'DM Sans', sans-serif;
                }

                .projects-showcase *,
                .projects-showcase *::before,
                .projects-showcase *::after {
                    box-sizing: border-box;
                }

                .projects-light {
                    position: absolute;
                    z-index: -1;
                    width: 420px;
                    height: 420px;
                    border-radius: 50%;
                    filter: blur(110px);
                    opacity: 0.16;
                    pointer-events: none;
                }

                .projects-light-one {
                    top: -180px;
                    left: -180px;
                    background: #08bce9;
                }

                .projects-light-two {
                    right: -190px;
                    bottom: -180px;
                    background: #1764d8;
                }

                .projects-inner {
                    position: relative;
                    width: 100%;
                    max-width: 1250px;
                    margin: 0 auto;
                }

                .projects-heading {
                    max-width: 760px;
                    margin: 0 auto;
                    text-align: center;
                }

                .projects-heading-small {
                    display: block;
                    margin-bottom: 13px;
                    color: #21b9e8;
                    font-size: 17px;
                    font-weight: 600;
                }

                .projects-heading h2 {
                    margin: 0;
                    color: #ffffff;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(34px, 4vw, 48px);
                    font-weight: 800;
                    letter-spacing: -1.8px;
                }

                .projects-heading h2 span {
                    color: #20b8e5;
                }

                .projects-heading p {
                    max-width: 680px;
                    margin: 18px auto 0;
                    color: #bdcce0;
                    font-size: 14px;
                    line-height: 1.9;
                }

                .projects-filters {
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: center;
                    gap: 16px;
                    margin: 48px 0 35px;
                }

                .projects-filter-button {
                    min-width: 125px;
                    padding: 12px 19px;
                    border: 1px solid #eab000;
                    border-radius: 0;
                    background: transparent;
                    color: #f4f7fc;
                    font-family: 'DM Sans', sans-serif;
                    font-size: 12px;
                    font-weight: 700;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }

                .projects-filter-button:hover {
                    background: rgba(235, 176, 0, 0.12);
                    transform: translateY(-3px);
                }

                .projects-filter-button.active {
                    border-color: #f0ae00;
                    background: #f0ae00;
                    color: #ffffff;
                    box-shadow: 0 6px 20px rgba(240, 174, 0, 0.18);
                }

                .projects-toolbar {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 15px;
                    margin: 0 0 17px;
                }

                .projects-toolbar h3 {
                    margin: 0;
                    color: #e9f2ff;
                    font-family: 'Manrope', sans-serif;
                    font-size: 19px;
                    font-weight: 600;
                }

                .projects-toolbar > span {
                    color: #bdcce0;
                    font-size: 12px;
                }

                .projects-toolbar strong {
                    color: #20b8e5;
                }

                .projects-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 16px;
                    align-items: stretch;
                }

                .project-item {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 18px;
                    min-width: 0;
                    min-height: 235px;
                    padding: 23px;
                    overflow: hidden;
                    border: 1px solid rgba(32, 184, 229, 0.09);
                    border-radius: 3px;
                    background: #001329;
                    transition: border-color .3s ease,
                        background .3s ease,
                        transform .3s ease,
                        box-shadow .3s ease;
                }

                .project-item:hover {
                    transform: translateY(-4px);
                    border-color: rgba(32, 184, 229, 0.55);
                    background: #041e3b;
                    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
                }

                .project-item-content {
                    display: flex;
                    flex: 1;
                    flex-direction: column;
                    align-items: flex-start;
                    min-width: 0;
                }

                .project-item-number {
                    margin-bottom: 10px;
                    color: #20b8e5;
                    font-size: 9px;
                    font-weight: 800;
                    letter-spacing: 1.6px;
                }

                .project-item-title {
                    margin: 0 0 10px;
                    color: #ffffff;
                    font-family: 'Manrope', sans-serif;
                    font-size: 19px;
                    font-weight: 700;
                    line-height: 1.35;
                    overflow-wrap: anywhere;
                }

                .project-item-description {
                    margin: 0 0 16px;
                    color: #b9c8dc;
                    font-size: 12px;
                    line-height: 1.75;
                }

                .project-item-tech {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 6px;
                    margin-bottom: 16px;
                }

                .project-item-tech span {
                    color: #22b9e6;
                    font-size: 11px;
                    font-weight: 600;
                    line-height: 1.5;
                }

                .project-item-tech span:not(:last-child)::after {
                    content: '/';
                    margin-left: 6px;
                    color: #7187a4;
                }

                .project-item-image {
                    position: relative;
                    flex: 0 0 34%;
                    width: 34%;
                    max-width: 175px;
                    min-width: 115px;
                    height: 145px;
                    overflow: hidden;
                    background: #0a2545;
                }

                .project-item-image img {
                    display: block;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transition: transform .5s ease;
                }

                .project-item:hover .project-item-image img {
                    transform: scale(1.06);
                }

                .project-preview-button {
                    position: absolute;
                    right: 5px;
                    bottom: 5px;
                    left: 5px;
                    padding: 8px 5px;
                    border: 1px solid rgba(255, 255, 255, .2);
                    background: rgba(0, 15, 34, .88);
                    color: #28c4ed;
                    font-family: 'DM Sans', sans-serif;
                    font-size: 10px;
                    font-weight: 700;
                    cursor: pointer;
                    opacity: 0;
                    transform: translateY(5px);
                    transition: all .25s ease;
                }

                .project-item:hover .project-preview-button,
                .project-preview-button:focus-visible {
                    opacity: 1;
                    transform: translateY(0);
                }

                .project-item-actions {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    gap: 8px;
                    margin-top: auto;
                }

                .project-action {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    min-height: 34px;
                    padding: 8px 12px;
                    border: 1px solid #eab000;
                    color: #ffffff;
                    text-decoration: none;
                    font-size: 10px;
                    font-weight: 700;
                    transition: all .25s ease;
                }

                .code-action {
                    background: transparent;
                }

                .code-action:hover {
                    background: rgba(234, 176, 0, .12);
                }

                .live-action {
                    border-color: #f0ae00;
                    background: #f0ae00;
                    color: #06172c;
                }

                .live-action:hover {
                    background: #ffc629;
                    border-color: #ffc629;
                    transform: translateY(-2px);
                }

                .project-unavailable {
                    color: #8295af;
                    font-size: 10px;
                    font-weight: 600;
                }

                .projects-view-all-wrap {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 10px;
                    margin-top: 34px;
                    text-align: center;
                }

                .projects-view-all-button {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    min-height: 46px;
                    padding: 0 22px;
                    border: 1px solid #20b8e5;
                    border-radius: 2px;
                    background: #20b8e5;
                    color: #031936;
                    font: 700 12px 'DM Sans', sans-serif;
                    letter-spacing: .2px;
                    cursor: pointer;
                    transition: transform .25s ease,
                        background .25s ease,
                        box-shadow .25s ease;
                }

                .projects-view-all-button:hover {
                    transform: translateY(-2px);
                    background: #53d0f2;
                    box-shadow: 0 9px 24px rgba(32, 184, 229, .18);
                }

                .projects-view-all-button span {
                    font-size: 16px;
                    line-height: 1;
                }

                .projects-view-all-wrap p {
                    margin: 0;
                    color: #91a8c4;
                    font-size: 11px;
                    line-height: 1.6;
                }

                .projects-empty {
                    grid-column: 1 / -1;
                    padding: 55px 20px;
                    background: #001329;
                    text-align: center;
                }

                .projects-empty h3 {
                    margin: 0 0 10px;
                    color: #ffffff;
                }

                .projects-empty p {
                    color: #b9c8dc;
                    font-size: 13px;
                }

                @media (max-width: 950px) {
                    .projects-showcase {
                        padding: 80px 4% 90px;
                    }

                    .projects-grid {
                        grid-template-columns: 1fr;
                    }

                    .project-item {
                        min-height: 220px;
                    }

                    .project-item-image {
                        max-width: 220px;
                        height: 150px;
                    }
                }

                @media (max-width: 560px) {
                    .projects-showcase {
                        padding: 65px 17px 75px;
                    }

                    .projects-heading h2 {
                        font-size: 34px;
                    }

                    .projects-heading p {
                        font-size: 12px;
                    }

                    .projects-filters {
                        gap: 9px;
                        margin: 32px 0;
                    }

                    .projects-filter-button {
                        min-width: 0;
                        padding: 11px 12px;
                        font-size: 10px;
                    }

                    .projects-toolbar h3 {
                        font-size: 16px;
                    }

                    .project-item {
                        flex-direction: column-reverse;
                        align-items: stretch;
                        gap: 18px;
                        padding: 17px;
                    }

                    .project-item-image {
                        width: 100%;
                        max-width: none;
                        height: 190px;
                    }

                    .project-preview-button {
                        opacity: 1;
                        transform: none;
                    }

                    .project-item-title {
                        font-size: 19px;
                    }

                    .project-item-description {
                        font-size: 12px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .projects-showcase *,
                    .projects-showcase *::before,
                    .projects-showcase *::after {
                        animation: none !important;
                        transition: none !important;
                    }
                }
            `}</style>
        </>
    );
};

export default Projects;
