
/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';

import {
    uiDevelopment,
    reactDevelopment,
    firebaseDevelopment,
    allDevelopment
} from '../redux/actions';

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12
        }
    }
};

const cardVariants = {
    hidden: {
        opacity: 0,
        y: 30
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1]
        }
    },
    exit: {
        opacity: 0,
        y: 15,
        transition: { duration: 0.2 }
    }
};

export const Projects = ({ setImgModal, setProjectImg }) => {

    const state = useSelector((state) => state.operationsReducer);
    const dispatch = useDispatch();

    const projects = state.projects || [];
    const activeCategory = state.active || 'All';

    const handleImageModal = (img) => {
        if (!img) return;

        setProjectImg(img);
        setImgModal(true);
    };

    const categories = [
        {
            label: 'All Projects',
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

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

                .projects-premium {
                    --project-primary: #596fe4;
                    --project-secondary: #956be7;
                    --project-heading: #1c2946;
                    --project-muted: #71809a;

                    position: relative;
                    isolation: isolate;
                    width: 100%;
                    padding: 100px 6% 110px;
                    overflow: hidden;
                    box-sizing: border-box;

                    background:
                        radial-gradient(ellipse at 5% 12%, rgba(117, 151, 255, .15), transparent 36%),
                        radial-gradient(ellipse at 95% 35%, rgba(180, 143, 255, .14), transparent 35%),
                        radial-gradient(ellipse at 50% 100%, rgba(105, 193, 241, .12), transparent 42%),
                        linear-gradient(135deg, #fbfcff 0%, #f1f4ff 52%, #faf8ff 100%);

                    font-family: 'Inter', sans-serif;
                }

                .projects-premium *,
                .projects-premium *::before,
                .projects-premium *::after {
                    box-sizing: border-box;
                }

                .projects-premium::before,
                .projects-premium::after {
                    content: "";
                    position: absolute;
                    z-index: -1;
                    width: 380px;
                    height: 380px;
                    border-radius: 50%;
                    filter: blur(90px);
                    pointer-events: none;
                    animation: projectsAurora 14s ease-in-out infinite alternate;
                }

                .projects-premium::before {
                    top: 8%;
                    left: -230px;
                    background: rgba(104, 146, 255, .17);
                }

                .projects-premium::after {
                    right: -230px;
                    bottom: 5%;
                    background: rgba(173, 130, 255, .16);
                    animation-delay: -6s;
                }

                @keyframes projectsAurora {
                    from { transform: translate(0, 0) scale(1); }
                    to { transform: translate(45px, 40px) scale(1.15); }
                }

                .projects-premium .projects-container {
                    position: relative;
                    z-index: 1;
                    width: 100%;
                    max-width: 1250px;
                    margin: 0 auto;
                }

                /* SECTION INTRO */

                .projects-premium .projects-header {
                    max-width: 850px;
                    margin: 0 auto;
                    text-align: center;
                }

                .projects-premium .projects-eyebrow {
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: 18px;
                    color: #6277dc;
                    font-size: 11px;
                    font-weight: 800;
                    letter-spacing: 2.3px;
                    text-transform: uppercase;
                }

                .projects-premium .projects-eyebrow::before,
                .projects-premium .projects-eyebrow::after {
                    content: "";
                    width: 23px;
                    height: 2px;
                    border-radius: 5px;
                    background: linear-gradient(90deg, #536de5, #a17ce9);
                }

                .projects-premium .section-heading {
                    margin: 0 0 15px;
                    color: #1c2946;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(34px, 4vw, 47px);
                    font-weight: 800;
                    letter-spacing: -1.7px;
                }

                .projects-premium .tagline {
                    margin: 0;
                    color: #263553;
                    font-family: 'Manrope', sans-serif;
                    font-size: clamp(21px, 2.7vw, 30px);
                    font-weight: 750;
                    line-height: 1.4;
                    letter-spacing: -.8px;
                }

                .projects-premium .tagline .color {
                    background: linear-gradient(100deg, #536de5, #956be7, #429bdc);
                    background-clip: text;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }

                .projects-premium .info {
                    max-width: 720px;
                    margin: 19px auto 0;
                    color: #74819a;
                    font-size: 14px;
                    line-height: 1.9;
                }

                /* FILTER BUTTONS */

                .projects-premium .categories-btns-div {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 11px;
                    margin: 40px auto 30px;
                }

                .projects-premium .categories-btns {
                    position: relative;
                    min-height: 43px;
                    padding: 0 19px;
                    border: 1px solid rgba(94, 112, 197, .17);
                    border-radius: 50px;

                    background: rgba(255, 255, 255, .78);
                    color: #66738c;

                    font-family: 'Inter', sans-serif;
                    font-size: 12px;
                    font-weight: 700;

                    cursor: pointer;
                    box-shadow: 0 4px 13px rgba(55, 71, 135, .04);
                    transition: all .3s ease;
                }

                .projects-premium .categories-btns:hover {
                    color: #536de5;
                    border-color: rgba(83, 109, 229, .4);
                    background: #fff;
                    transform: translateY(-2px);
                }

                .projects-premium .categories-btns.active {
                    color: #fff;
                    border-color: transparent;
                    background: linear-gradient(110deg, #536de5, #8967e5);
                    box-shadow: 0 7px 18px rgba(83, 104, 232, .22);
                }

                .projects-premium .categories-btns:focus-visible,
                .projects-premium a:focus-visible,
                .projects-premium .project-img span:focus-visible {
                    outline: 3px solid rgba(83, 109, 229, .45);
                    outline-offset: 4px;
                }

                /* PROJECT SUMMARY */

                .projects-premium .projects-info {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 15px;
                    margin: 0 0 20px;
                    padding: 15px 19px;

                    border: 1px solid rgba(94, 112, 197, .13);
                    border-radius: 13px;
                    background: rgba(255, 255, 255, .65);
                }

                .projects-premium .projects-info h4 {
                    margin: 0;
                    color: #344568;
                    font-family: 'Manrope', sans-serif;
                    font-size: 14px;
                    font-weight: 800;
                }

                .projects-premium .projects-info span {
                    color: #8290a8;
                    font-size: 11px;
                    font-weight: 700;
                }

                /* PROJECT GRID */

                .projects-premium .projects-wrapper {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 25px;
                }

                /* PROJECT CARD */

                .projects-premium .project-card {
                    display: flex;
                    flex-direction: column;
                    min-width: 0;
                    overflow: hidden;

                    background: rgba(255, 255, 255, .91);
                    border: 1px solid rgba(91, 112, 210, .14);
                    border-radius: 20px;

                    box-shadow: 0 12px 35px rgba(56, 72, 140, .07);

                    transition:
                        border-color .35s ease,
                        box-shadow .35s ease,
                        transform .35s ease;
                }

                .projects-premium .project-card:hover {
                    border-color: rgba(83, 104, 232, .3);
                    box-shadow: 0 22px 45px rgba(56, 72, 140, .13);
                    transform: translateY(-5px);
                }

                .projects-premium .project-content {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    flex: 1;
                    padding: 25px 25px 20px;
                }

                .projects-premium .project-content .title {
                    margin: 0 0 12px;
                    color: #253553;
                    font-family: 'Manrope', sans-serif;
                    font-size: 19px;
                    font-weight: 800;
                    line-height: 1.45;
                    letter-spacing: -.5px;
                }

                .projects-premium .project-content .description {
                    margin: 0;
                    color: #73819a;
                    font-size: 13px;
                    line-height: 1.85;
                }

                .projects-premium .tech {
                    display: inline-flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 7px;
                    margin-top: 17px;
                    padding: 8px 12px;
                    border: 1px solid rgba(83, 109, 229, .12);
                    border-radius: 8px;
                    background: #f2f4ff;
                    color: #596bc0;
                    font-size: 11px;
                    font-weight: 700;
                    line-height: 1.6;
                }

                /* PROJECT BUTTONS */

                .projects-premium .project-btns-group {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 10px;
                    margin-top: 22px;
                }

                .projects-premium .project-btns-group a,
                .projects-premium .project-btns-group span {
                    display: inline-flex;
                    justify-content: center;
                    align-items: center;
                    min-width: 112px;
                    min-height: 40px;
                    padding: 0 16px;
                    border: 1px solid transparent;
                    border-radius: 10px;

                    font-size: 11px;
                    font-weight: 800;
                    text-decoration: none;
                    transition: all .3s ease;
                }

                .projects-premium .github-btn {
                    color: #fff;
                    background: linear-gradient(110deg, #536de5, #8068df);
                    box-shadow: 0 5px 13px rgba(83, 104, 232, .16);
                }

                .projects-premium .github-btn:hover {
                    color: #fff;
                    transform: translateY(-3px);
                    box-shadow: 0 9px 20px rgba(83, 104, 232, .25);
                }

                .projects-premium .live-link-btn {
                    color: #3975b9;
                    background: #edf5ff;
                    border-color: rgba(69, 137, 205, .2) !important;
                }

                .projects-premium .live-link-btn:hover {
                    color: #fff;
                    background: linear-gradient(110deg, #3988d3, #5c9fe8);
                    transform: translateY(-3px);
                }

                .projects-premium .not-available {
                    opacity: .58;
                    cursor: not-allowed;
                    box-shadow: none !important;
                    transform: none !important;
                }

                /* PROJECT IMAGE */

                .projects-premium .project-img {
                    position: relative;
                    width: 100%;
                    aspect-ratio: 16 / 9;
                    overflow: hidden;
                    background: #eef1fa;
                    border-top: 1px solid rgba(91, 112, 210, .12);
                }

                .projects-premium .project-img img {
                    display: block;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: center;
                    transition: transform .65s cubic-bezier(.2, .7, .2, 1);
                }

                .projects-premium .project-card:hover .project-img img {
                    transform: scale(1.045);
                }

                .projects-premium .project-img span {
                    position: absolute;
                    right: 13px;
                    bottom: 13px;
                    display: inline-flex;
                    justify-content: center;
                    align-items: center;
                    min-height: 34px;
                    padding: 0 13px;
                    border: 1px solid rgba(255,255,255,.65);
                    border-radius: 8px;
                    background: rgba(29, 42, 77, .78);
                    color: #fff;
                    font-size: 10px;
                    font-weight: 700;
                    cursor: pointer;
                    backdrop-filter: blur(10px);
                    transition: all .3s ease;
                }

                .projects-premium .project-img span:hover {
                    background: #536de5;
                    transform: translateY(-2px);
                }

                /* EMPTY STATE */

                .projects-premium .projects-empty {
                    grid-column: 1 / -1;
                    padding: 55px 20px;
                    border: 1px dashed rgba(91, 112, 210, .28);
                    border-radius: 18px;
                    background: rgba(255,255,255,.65);
                    color: #71809a;
                    text-align: center;
                }

                .projects-premium .projects-empty h3 {
                    margin: 0 0 9px;
                    color: #263553;
                    font-family: 'Manrope', sans-serif;
                    font-size: 20px;
                    font-weight: 800;
                }

                .projects-premium .projects-empty p {
                    margin: 0;
                    font-size: 13px;
                    line-height: 1.7;
                }

                /* TABLET */

                @media (max-width: 900px) {
                    .projects-premium {
                        padding: 80px 5%;
                    }

                    .projects-premium .projects-wrapper {
                        gap: 18px;
                    }

                    .projects-premium .project-content {
                        padding: 21px;
                    }
                }

                /* MOBILE */

                @media (max-width: 650px) {
                    .projects-premium {
                        padding: 70px 5% 80px;
                    }

                    .projects-premium .projects-wrapper {
                        grid-template-columns: 1fr;
                        gap: 20px;
                    }

                    .projects-premium .section-heading {
                        font-size: 34px;
                    }

                    .projects-premium .tagline {
                        font-size: 22px;
                    }

                    .projects-premium .info {
                        font-size: 13px;
                    }

                    .projects-premium .categories-btns-div {
                        gap: 9px;
                        margin-top: 30px;
                    }

                    .projects-premium .categories-btns {
                        min-height: 40px;
                        padding: 0 14px;
                        font-size: 11px;
                    }

                    .projects-premium .projects-info {
                        padding: 13px 15px;
                    }
                }

                @media (max-width: 380px) {
                    .projects-premium {
                        padding-left: 14px;
                        padding-right: 14px;
                    }

                    .projects-premium .categories-btns {
                        padding: 0 11px;
                        font-size: 10px;
                    }

                    .projects-premium .project-content {
                        padding: 19px;
                    }

                    .projects-premium .project-content .title {
                        font-size: 17px;
                    }

                    .projects-premium .project-btns-group a,
                    .projects-premium .project-btns-group span {
                        min-width: 100px;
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

            {projects.length > 0 && (
                <section className="projects-premium">
                    <div className="projects-container">

                        {/* SECTION INTRO */}

                        <motion.header
                            className="projects-header"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                            variants={containerVariants}
                        >
                            <motion.span
                                className="projects-eyebrow"
                                variants={cardVariants}
                            >
                                MY WORK & EXPERIENCE
                            </motion.span>

                            <motion.h2
                                className="section-heading"
                                variants={cardVariants}
                            >
                                Projects
                            </motion.h2>

                            <motion.h3
                                className="tagline"
                                variants={cardVariants}
                            >
                                Selected Projects & Engineering
                                <span className="color"> Solutions</span>
                            </motion.h3>

                            <motion.p
                                className="info"
                                variants={cardVariants}
                            >
                                A selection of projects showcasing my experience
                                in frontend development, full-stack applications,
                                API integrations, database-driven solutions, and
                                software delivery.
                            </motion.p>
                        </motion.header>

                        {/* PROJECT FILTERS */}

                        <div
                            className="categories-btns-div"
                            role="group"
                            aria-label="Filter projects by category"
                        >
                            {categories.map((category) => (
                                <button
                                    key={category.value}
                                    type="button"
                                    onClick={category.action}
                                    aria-pressed={activeCategory === category.value}
                                    className={
                                        activeCategory === category.value
                                            ? 'categories-btns active'
                                            : 'categories-btns'
                                    }
                                >
                                    {category.label}
                                </button>
                            ))}
                        </div>

                        {/* PROJECT COUNT */}

                        <div className="projects-info">
                            <h4>
                                {activeCategory === 'All'
                                    ? 'All Projects'
                                    : activeCategory}
                            </h4>

                            <span>
                                Total Projects: {projects.length}
                            </span>
                        </div>

                        {/* PROJECT GRID */}

                        <motion.div
                            className="projects-wrapper"
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.05 }}
                        >
                            <AnimatePresence mode="popLayout">
                                {projects.length > 0 ? (
                                    projects.map((project) => (
                                        <motion.article
                                            className="project-card"
                                            key={project.id || project.title}
                                            variants={cardVariants}
                                            initial="hidden"
                                            animate="visible"
                                            exit="exit"
                                            layout
                                        >
                                            <div className="project-content">

                                                <h3 className="title">
                                                    {project.title}
                                                </h3>

                                                <p className="description">
                                                    {project.description}
                                                </p>

                                                {project.tech && (
                                                    <div className="tech">
                                                        {project.tech}
                                                    </div>
                                                )}

                                                <div className="project-btns-group">

                                                    {project.github &&
                                                    project.github !== 'Confidential' ? (
                                                        <a
                                                            className="github-btn"
                                                            href={project.github}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            GitHub ↗
                                                        </a>
                                                    ) : (
                                                        <span className="github-btn not-available">
                                                            {project.github === 'Confidential'
                                                                ? 'Confidential'
                                                                : 'GitHub Unavailable'}
                                                        </span>
                                                    )}

                                                    {project.link &&
                                                    project.link !== 'Confidential' ? (
                                                        <a
                                                            className="live-link-btn"
                                                            href={project.link}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                        >
                                                            Live Demo ↗
                                                        </a>
                                                    ) : (
                                                        <span className="live-link-btn not-available">
                                                            {project.link === 'Confidential'
                                                                ? 'Confidential'
                                                                : 'Live Demo Unavailable'}
                                                        </span>
                                                    )}

                                                </div>
                                            </div>

                                            {project.img && (
                                                <div className="project-img">
                                                    <img
                                                        src={project.img}
                                                        alt={`${project.title} project screenshot`}
                                                        loading="lazy"
                                                    />

                                                    {project.fullSnap && (
                                                        <span
                                                            role="button"
                                                            tabIndex={0}
                                                            aria-label={`Enlarge ${project.title} screenshot`}
                                                            onClick={() =>
                                                                handleImageModal(project.fullSnap)
                                                            }
                                                            onKeyDown={(e) => {
                                                                if (
                                                                    e.key === 'Enter' ||
                                                                    e.key === ' '
                                                                ) {
                                                                    e.preventDefault();
                                                                    handleImageModal(project.fullSnap);
                                                                }
                                                            }}
                                                        >
                                                            Enlarge image ↗
                                                        </span>
                                                    )}
                                                </div>
                                            )}
                                        </motion.article>
                                    ))
                                ) : (
                                    <div className="projects-empty">
                                        <h3>No projects found</h3>
                                        <p>
                                            There are currently no projects in this category.
                                            Try selecting another filter.
                                        </p>
                                    </div>
                                )}
                            </AnimatePresence>
                        </motion.div>

                    </div>
                </section>
            )}
        </>
    );
};
