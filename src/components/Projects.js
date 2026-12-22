
/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import '../components/css/Projects.css';

import {
    uiDevelopment,
    reactDevelopment,
    firebaseDevelopment,
    allDevelopment
} from '../redux/actions';

export const Projects = ({ setImgModal, setProjectImg }) => {

    const handleImageModal = (img) => {
        if (!img) return;

        setImgModal(true);
        setProjectImg(img);
    };

    const state = useSelector((state) => state.operationsReducer);
    const dispatch = useDispatch();

    const projects = state.projects || [];

    return (
        <>
            {projects.length > 0 && (
                <div className='section-box'>

                    <h3 className='section-heading'>Projects</h3>

                    <h2 className='tagline'>
                        Selected Projects & Engineering
                        <span className='color'> Solutions</span>
                    </h2>

                    <p className='info'>
                        A selection of projects showcasing my experience
                        in frontend development, full-stack applications,
                        API integrations, database-driven solutions, and
                        software delivery.
                    </p>

                    {/* Project Categories */}
                    <div className='categories-btns-div'>

                        <button
                            onClick={() => dispatch(allDevelopment('All'))}
                            className={
                                state.active === 'All'
                                    ? 'categories-btns active'
                                    : 'categories-btns'
                            }
                        >
                            All
                        </button>

                        <button
                            onClick={() => dispatch(uiDevelopment('UI-Development'))}
                            className={
                                state.active === 'UI-Development'
                                    ? 'categories-btns active'
                                    : 'categories-btns'
                            }
                        >
                            UI Development
                        </button>

                        <button
                            onClick={() => dispatch(reactDevelopment('React-JS'))}
                            className={
                                state.active === 'React-JS'
                                    ? 'categories-btns active'
                                    : 'categories-btns'
                            }
                        >
                            React & Full-Stack
                        </button>

                        <button
                            onClick={() => dispatch(firebaseDevelopment('Firebase'))}
                            className={
                                state.active === 'Firebase'
                                    ? 'categories-btns active'
                                    : 'categories-btns'
                            }
                        >
                            Firebase
                        </button>

                    </div>

                    {/* Project Information */}
                    <div className='projects-info'>
                        <h4>{state.active}</h4>
                        <span>Total Projects: {projects.length}</span>
                    </div>

                    {/* Projects Grid */}
                    <div className='projects-wrapper'>

                        {projects.map((project) => (

                            <div className='project-card' key={project.id}>

                                <div className='project-content'>

                                    <h4 className='title'>
                                        {project.title}
                                    </h4>

                                    <p className='description'>
                                        {project.description}
                                    </p>

                                    <div className='tech'>
                                        {project.tech}
                                    </div>

                                    <div className='project-btns-group'>

                                        {/* GitHub Link */}
                                        {project.github &&
                                        project.github !== 'Confidential' ? (
                                            <a
                                                className='github-btn'
                                                href={project.github}
                                                target='_blank'
                                                rel='noopener noreferrer'
                                            >
                                                GitHub
                                            </a>
                                        ) : (
                                            <span className='github-btn not-available'>
                                                {project.github === 'Confidential'
                                                    ? 'Confidential'
                                                    : 'GitHub Unavailable'}
                                            </span>
                                        )}

                                        {/* Live Project Link */}
                                        {project.link &&
                                        project.link !== 'Confidential' ? (
                                            <a
                                                className='live-link-btn'
                                                href={project.link}
                                                target='_blank'
                                                rel='noopener noreferrer'
                                            >
                                                Live Demo
                                            </a>
                                        ) : (
                                            <span className='live-link-btn not-available'>
                                                {project.link === 'Confidential'
                                                    ? 'Confidential'
                                                    : 'Live Demo Unavailable'}
                                            </span>
                                        )}

                                    </div>

                                </div>

                                {/* Project Image */}
                                <div className='project-img'>

                                    <img
                                        src={project.img}
                                        alt={`${project.title} project screenshot`}
                                        loading='lazy'
                                    />

                                    {project.fullSnap && (
                                        <span
                                            role='button'
                                            tabIndex={0}
                                            onClick={() => handleImageModal(project.fullSnap)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' || e.key === ' ') {
                                                    e.preventDefault();
                                                    handleImageModal(project.fullSnap);
                                                }
                                            }}
                                        >
                                            Click to enlarge image
                                        </span>
                                    )}

                                </div>

                            </div>

                        ))}

                    </div>

                </div>
            )}
        </>
    );
};
