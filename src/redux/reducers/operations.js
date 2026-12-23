
/* Project screenshots */
import metronic from '../../images/projects/metronic.jpeg';
import azeel from '../../images/projects/azeel.PNG';
import simplex from '../../images/projects/simplex.PNG';
import VE from '../../images/projects/VE.PNG';
import ummah from '../../images/projects/ummah.PNG';
import jobya from '../../images/projects/jobya.PNG';
import bookstore from '../../images/projects/bookstore.PNG';
import travel from '../../images/projects/travel.PNG';
import saylani from '../../images/projects/saylani.PNG';
import ecommerce from '../../images/projects/ecommerce.png';
import covidstats from '../../images/projects/covidstats.PNG';
import space from '../../images/projects/space.PNG';
import donateNowDashboard from '../../images/projects/donor-portal.jpg';
import crm from '../../images/projects/crm.jpg';
import donateNowDesktop from '../../images/FullSnaps/donateNowDesktop.jpg';
import fiverrGig from '../../images/projects/fiverrGig.png';
import trademate from '../../images/projects/TRADEMATE-Home-V1.0.png';

/* Project full screenshots */
import azeelFull from '../../images/FullSnaps/azeelFull.jpg';
import jobyaFull from '../../images/FullSnaps/jobyaFull.PNG';
import saylaniFull from '../../images/FullSnaps/saylaniFull.PNG';
import travelFull from '../../images/FullSnaps/travelFull.PNG';
import ummahFull from '../../images/FullSnaps/ummahFull.PNG';
import simplexFull from '../../images/FullSnaps/simplexFull.PNG';
import VE_Full from '../../images/FullSnaps/VE_Full.PNG';
import trademateFull from '../../images/FullSnaps/TRADEMATE-1.png';
import emailTemplateFull from '../../images/FullSnaps/PasswordSuccessFullyChanged.png';

import {
    ALL_DEVELOPMENT,
    FIREBASE_DEVELOPMENT,
    REACT_DEVELOPMENT,
    UI_DEVELOPMENT
} from '../actions';


const initialState = {
    active: 'All',

    projects: [

        {
            id: 0,
            title: 'CRM Dashboard',
            category: 'React-JS',
            description:
                'Developed a donor management dashboard that brings organizational donor information and portal operations into one interface. Focused on structured data presentation, frontend state management, and integration with a Laravel API.',
            tech: 'React / CSS / Redux Toolkit / Laravel API',
            github: 'Confidential',
            link: 'Confidential',
            img: crm,
            fullSnap: crm
        },

        {
            id: 1,
            title: 'DonateNOW',
            category: 'React-JS',
            description:
                'Developed a donation management platform that connects donors with charitable campaigns. Implemented experiences for campaign discovery, donations, recurring contributions, charity following, donation tracking, and receipt downloads, with backend integration through a Laravel API.',
            tech: 'React / CSS / Redux / Laravel API',
            github: 'Confidential',
            link: 'Confidential',
            img: donateNowDesktop,
            fullSnap: donateNowDashboard
        },

        {
            id: 2,
            title: 'TRADEMATE',
            category: 'React-JS',
            description:
                'Built an e-commerce experience for browsing and purchasing technology and lifestyle products. Focused on product discovery, organized product presentation, and a streamlined shopping interface using React and Redux Toolkit.',
            tech: 'React / Redux Toolkit',
            github: '',
            link: 'https://trademate-e9bdc.web.app/',
            img: trademate,
            fullSnap: trademateFull
        },

        {
            id: 3,
            title: 'Email Templates',
            category: 'UI-Development',
            description:
                'Designed and developed HTML email templates with structured layouts and reusable CSS styling. Focused on presenting information clearly and creating consistent email interfaces for common user communications.',
            tech: 'HTML / CSS',
            github: '',
            link: '',
            img: fiverrGig,
            fullSnap: emailTemplateFull
        },

        {
            id: 4,
            title: 'Metronic Dashboard',
            category: 'UI-Development',
            description:
                'Recreated an administrative dashboard interface with React and CSS. Translated an established dashboard design into reusable components, organized page layouts, and consistent interface elements.',
            tech: 'React / CSS',
            github: 'https://github.com/Fereja-Wale/metronic-dashboard-main',
            link: 'https://metronic-dashboard-5d523.web.app/',
            img: metronic,
            fullSnap: metronic
        },

        {
            id: 5,
            title: 'Azeel Solutions',
            category: 'UI-Development',
            description:
                'Transformed a PSD design into a functional website using HTML and CSS. Converted visual design specifications into structured page layouts and a responsive frontend experience.',
            tech: 'HTML / CSS',
            github: '',
            link: 'https://azeelsolutions.web.app/',
            img: azeel,
            fullSnap: azeelFull
        },

        {
            id: 6,
            title: 'Simplex Pharmacy',
            category: 'UI-Development',
            description:
                'Developed a pharmacy website interface using React and CSS. Focused on translating the supplied design into reusable frontend components and a clear, organized user experience.',
            tech: 'React / CSS',
            github: 'https://github.com/Fereja-Wale/simplex-pharmacy-',
            link: 'https://github.com/Fereja-Wale/simplex-pharmacy-',
            img: simplex,
            fullSnap: simplexFull
        },

        {
            id: 7,
            title: 'Virtual Exhibition',
            category: 'UI-Development',
            description:
                'Developed the landing page and user authentication interfaces for an online exhibition platform. Implemented signup and login experiences and translated the platform design into reusable React components.',
            tech: 'React / CSS',
            github: '',
            link: 'https://virtualexhibitionwithevents.web.app/',
            img: VE,
            fullSnap: VE_Full
        },

        {
            id: 8,
            title: 'Build My Ummah',
            category: 'UI-Development',
            description:
                'Converted a PSD design into a complete website interface using HTML and CSS. Focused on responsive page structure, visual consistency, and translating design requirements into a working frontend.',
            tech: 'HTML / CSS',
            github: 'https://github.com/Fereja-Wale/Ummah-website',
            link: 'https://github.com/Fereja-Wale/Ummah-website',
            img: ummah,
            fullSnap: ummahFull
        },

        {
            id: 9,
            title: 'Jobya',
            category: 'UI-Development',
            description:
                'Built a job search service landing page using React and CSS. Organized the interface to present the service clearly, guide visitors through its content, and create an accessible user experience.',
            tech: 'React / CSS',
            github: 'https://github.com/Fereja-Wale/JOBYA-fere',
            link: '',
            img: jobya,
            fullSnap: jobyaFull
        },

        {
            id: 10,
            title: 'Book Store',
            category: 'React-JS',
            description:
                'Developed an API-connected book management application. Implemented book listing and data operations for retrieving and creating book records, demonstrating frontend state management and REST API integration.',
            tech: 'React / Redux / REST API',
            github: 'https://github.com/Fereja-Wale/book-store',
            link: '',
            img: bookstore,
            fullSnap: bookstore
        },

        {
            id: 11,
            title: 'Travel Agency',
            category: 'UI-Development',
            description:
                'Converted a travel agency design into a React website, building structured page layouts and reusable interface components. Focused on presenting travel-related information through a clear and organized website experience.',
            tech: 'React / CSS',
            github: 'https://github.com/Fereja-Wale/Travel-agency',
            link: 'https://reactsite-483eb.web.app/',
            img: travel,
            fullSnap: travelFull
        },

        {
            id: 12,
            title: 'Saylani Home Page',
            category: 'UI-Development',
            description:
                'Implemented a website homepage as part of practical frontend development work. Translated the provided design into a structured HTML and CSS interface, focusing on layout, styling, and visual consistency.',
            tech: 'HTML / CSS',
            github: 'https://github.com/Fereja-Wale/Saylani-homepage',
            link: 'https://saylani-template.web.app/',
            img: saylani,
            fullSnap: saylaniFull
        },

        {
            id: 13,
            title: 'E-commerce Application',
            category: 'Firebase',
            description:
                'Built a full-stack e-commerce application with user registration, product purchasing, and Firebase integration. Connected the frontend with backend functionality and implemented payment options through Stripe and cash on delivery.',
            tech: 'React / Firebase / Node.js / Stripe',
            github: 'https://github.com/Fereja-Wale/e-commerce-app',
            link: 'https://ecommerce-app-with-react-hooks.herokuapp.com/',
            img: ecommerce,
            fullSnap: ecommerce
        },

        {
            id: 14,
            title: 'COVID Statistics',
            category: 'React-JS',
            description:
                'Developed a data-driven dashboard that retrieves COVID-19 statistics through an external REST API. Used React and Redux to organize application data and present statistics for countries across Asia.',
            tech: 'React / Redux / REST API',
            github: 'https://github.com/Fereja-Wale/covid-stats-dev',
            link: 'https://covid-stats-debc3.web.app/',
            img: covidstats,
            fullSnap: covidstats
        },

        {
            id: 15,
            title: 'Space Travelers Hub',
            category: 'React-JS',
            description:
                'Built a space travel web application powered by SpaceX API data. Integrated external data into a React and Redux application to let users explore commercial and scientific space travel services.',
            tech: 'React / Redux / SpaceX API',
            github: 'https://github.com/Fereja-Wale/space-traveler-hub',
            link: 'https://space-travelers-s-hub.web.app/',
            img: space,
            fullSnap: space
        }

    ]
};


// Redux operations reducer
const operationsReducer = (state = initialState, action) => {

    const projects = initialState.projects;

    switch (action.type) {

        case UI_DEVELOPMENT:
            return {
                ...state,
                active: action.payload,
                projects: projects.filter(
                    (project) => project.category === action.payload
                )
            };

        case REACT_DEVELOPMENT:
            return {
                ...state,
                active: action.payload,
                projects: projects.filter(
                    (project) => project.category === action.payload
                )
            };

        case FIREBASE_DEVELOPMENT:
            return {
                ...state,
                active: action.payload,
                projects: projects.filter(
                    (project) => project.category === action.payload
                )
            };

        case ALL_DEVELOPMENT:
            return {
                ...state,
                active: action.payload,
                projects: projects
            };

        default:
            return state;
    }
};

export default operationsReducer;
