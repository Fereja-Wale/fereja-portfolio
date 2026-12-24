
import React from 'react';

export const Hero = () => {
    return (
        <section className="hero-reference" id="home">

            <div className="hero-title-content">

                {/* YOUR NAME */}
                <h1 className="hero-name">
                    FEREJA <span>WALE.</span>
                </h1>

                {/* GLOWING 3D PROFESSIONAL TITLE */}
                <div className="hero-3d-scene">
                    <div className="hero-3d-text">
                        <span className="hero-3d-line">
                            DevOps,
                        </span>

                        <span className="hero-3d-line">
                            Systems &
                        </span>

                        <span className="hero-3d-line hero-3d-highlight">
                            Full-Stack Engineer.
                        </span>
                    </div>
                </div>

            </div>

            <style>{`

                .hero-reference {
                    width: 100%;
                    min-height: 520px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 65px 12px;
                    box-sizing: border-box;
                    overflow: hidden;

                    background:
                        radial-gradient(
                            circle at 85% 50%,
                            rgba(0, 140, 255, .16),
                            transparent 40%
                        ),
                        linear-gradient(
                            115deg,
                            #06152f,
                            #0b2855 65%,
                            #123d75
                        );
                }

                .hero-title-content {
                    width: 100%;
                    max-width: 1250px;
                    margin: 0 auto;
                    padding: 0 20px;
                    box-sizing: border-box;
                }

                /* NAME */

                .hero-name {
                    margin: 0 0 30px;

                    color: #f8fbff;
                    font-family: 'Raleway', sans-serif;
                    font-size: clamp(3rem, 8vw, 6rem);
                    font-weight: 950;
                    line-height: 1.05;
                    letter-spacing: -3px;
                }

                .hero-name span {
                    background: linear-gradient(
                        105deg,
                        #ffad79,
                        #f4c18e 45%,
                        #54e6d2
                    );

                    -webkit-background-clip: text;
                    background-clip: text;
                    color: transparent;
                }

                /* 3D GLOWING TITLE */

                .hero-3d-scene {
                    display: inline-block;
                    max-width: 100%;
                    perspective: 1000px;
                }

                .hero-3d-text {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    gap: 2px;

                    transform-style: preserve-3d;
                    transform-origin: center center;

                    animation: heroWobble 7s ease-in-out infinite;
                }

                .hero-3d-line {
                    display: block;

                    color: #080808;
                    -webkit-text-fill-color: #080808;

                    font-family: 'Raleway', sans-serif;
                    font-size: clamp(2.5rem, 5.2vw, 4.2rem);
                    font-weight: 950;
                    line-height: 1.16;
                    letter-spacing: -2px;

                    transform: translateZ(20px);

                    text-shadow:
                        1px 1px 0 #26200b,
                        2px 2px 0 #1c1708,
                        3px 3px 0 #100d04,
                        4px 4px 0 #080703,
                        0 0 5px #ffd900,
                        0 0 12px #ffdf00,
                        0 0 25px #ffd000,
                        0 0 45px rgba(255, 204, 0, .9);

                    animation: heroGlow 3s ease-in-out infinite alternate;
                }

                .hero-3d-line:nth-child(2) {
                    animation-delay: .5s;
                }

                .hero-3d-line:nth-child(3) {
                    animation-delay: 1s;
                }

                .hero-3d-highlight {
                    text-shadow:
                        1px 1px 0 #302607,
                        2px 2px 0 #211a06,
                        3px 3px 0 #130f03,
                        4px 4px 0 #080703,
                        0 0 8px #ffe600,
                        0 0 18px #ffdc00,
                        0 0 35px #ffcc00,
                        0 0 55px rgba(255, 204, 0, 1);
                }

                /* 3D ROTATION */

                @keyframes heroWobble {
                    0%, 100% {
                        transform: rotate3d(1, -1, 0, 0deg);
                    }

                    25% {
                        transform: rotate3d(1, -1, 0, 4deg);
                    }

                    50% {
                        transform: rotate3d(-1, 1, 0, 0deg);
                    }

                    75% {
                        transform: rotate3d(-1, -1, 0, -3deg);
                    }
                }

                /* GOLDEN GLOW */

                @keyframes heroGlow {
                    from {
                        text-shadow:
                            1px 1px 0 #26200b,
                            2px 2px 0 #1c1708,
                            3px 3px 0 #100d04,
                            4px 4px 0 #080703,
                            0 0 4px #d9a900,
                            0 0 10px #d9a900,
                            0 0 20px rgba(255, 204, 0, .65);
                    }

                    to {
                        text-shadow:
                            1px 1px 0 #302607,
                            2px 2px 0 #211a06,
                            3px 3px 0 #130f03,
                            4px 4px 0 #080703,
                            0 0 8px #fff000,
                            0 0 18px #ffe000,
                            0 0 35px #ffcc00,
                            0 0 60px rgba(255, 204, 0, 1);
                    }
                }

                /* MOBILE */

                @media (max-width: 760px) {
                    .hero-reference {
                        min-height: 420px;
                        padding: 55px 8px;
                    }

                    .hero-name {
                        font-size: clamp(2.8rem, 10vw, 4rem);
                        letter-spacing: -2px;
                    }

                    .hero-3d-line {
                        font-size: clamp(2rem, 7.2vw, 3rem);
                        letter-spacing: -1px;
                    }
                }

                @media (max-width: 430px) {
                    .hero-reference {
                        min-height: 380px;
                    }

                    .hero-name {
                        font-size: 2.55rem;
                    }

                    .hero-3d-line {
                        font-size: 1.85rem;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .hero-3d-text,
                    .hero-3d-line {
                        animation: none !important;
                    }
                }

            `}</style>

        </section>
    );
};

export default Hero;
