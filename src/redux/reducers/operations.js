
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
                'Developed a CRM dashboard that helps organizations manage donor information and donor portal operations through an organized interface.',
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
                'A donation management platform that allows users to support campaigns, track donations, create recurring contributions, follow charities, and download donation receipts.',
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
                'An e-commerce platform for discovering and purchasing technology and lifestyle products, featuring product browsing and a streamlined shopping experience.',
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
                'Designed and developed responsive HTML email templates with structured layouts and reusable CSS styling.',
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
                'Recreated a modern administrative dashboard using React and CSS, focusing on layout consistency and reusable interface components.',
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
                'Converted a PSD design into a responsive website using HTML and CSS, translating design specifications into a functional interface.',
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
                'Developed a pharmacy website interface using React and CSS, translating a provided design into reusable frontend components.',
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
                'Developed the landing page and authentication flows for an online exhibition platform, including signup and login interfaces.',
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
                'Converted a PSD design into a website using HTML and CSS, focusing on responsive layouts and structured page styling.',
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
                'Built a job search website landing page using React and CSS, creating a clean interface for presenting job search services.',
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
                'Developed a book listing application that connects to an API and allows users to retrieve and create book records.',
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
                'Converted a travel agency design into a React website, building structured page layouts and reusable interface components.',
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
                'Developed a website homepage as part of practical frontend training, using HTML and CSS to implement the provided design.',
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
                'Built an e-commerce application with user registration, product purchasing, Firebase integration, and payment options through Stripe or cash on delivery.',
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
                'Developed a dashboard that allows users to explore COVID-19 statistics for Asian countries using external API data.',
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
                'Built a space travel web application using live SpaceX API data, allowing users to explore commercial and scientific space travel services.',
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
