
.projects-premium {
    position: relative !important;
    isolation: isolate;
    width: 100% !important;
    max-width: 1200px !important;
    margin: 0 auto !important;
    padding: 85px 5% 100px !important;
    overflow: hidden !important;
    background:
        radial-gradient(ellipse at 50% -25%, rgba(20, 112, 210, 0.35), transparent 55%),
        linear-gradient(115deg, #00132f 0%, #001b42 48%, #062d68 100%) !important;
    color: #ffffff !important;
    font-family: 'DM Sans', sans-serif;
    border-top: 4px solid #168fd0;
    box-shadow: 0 -10px 45px rgba(0, 128, 255, 0.08);
}

.projects-premium::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background:
        linear-gradient(90deg, transparent 49.9%, rgba(36, 158, 220, 0.035) 50%, transparent 50.1%),
        radial-gradient(circle at 90% 10%, rgba(0, 174, 255, 0.12), transparent 30%);
}

.projects-premium *,
.projects-premium *::before,
.projects-premium *::after {
    box-sizing: border-box;
}

.projects-container {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 1050px;
    margin: 0 auto;
}

/* HEADING */

.projects-header {
    max-width: 780px;
    margin: 0 auto;
    text-align: center;
}

.projects-heading-small {
    display: block;
    margin-bottom: 14px;
    color: #ffffff !important;
    font-size: 21px;
    font-weight: 600;
}

.projects-main-title {
    margin: 0;
    color: #ffffff !important;
    font-family: 'Manrope', sans-serif;
    font-size: clamp(27px, 3.5vw, 38px);
    font-weight: 600;
    letter-spacing: -1.2px;
    line-height: 1.4;
}

.projects-main-title span {
    color: #20b9e8 !important;
}

.projects-intro {
    max-width: 680px;
    margin: 17px auto 0;
    color: #bdcce0 !important;
    font-size: 13px;
    line-height: 1.8;
}

/* FILTERS */

.projects-filter {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 24px;
    margin: 48px 0 30px;
}

.project-filter-btn {
    min-width: 125px;
    padding: 11px 17px;
    border: 1px solid #e9aa00 !important;
    border-radius: 0 !important;
    background: transparent !important;
    color: #ffffff !important;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.25s ease;
}

.project-filter-btn:hover {
    background: rgba(242, 173, 0, 0.15) !important;
    color: #ffc329 !important;
    transform: translateY(-2px);
}

.project-filter-btn.active {
    background: #f0aa00 !important;
    border-color: #f0aa00 !important;
    color: #ffffff !important;
    box-shadow: 0 5px 18px rgba(240, 170, 0, 0.2);
}

/* TOOLBAR */

.projects-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 0 0 15px;
}

.projects-category-title {
    margin: 0;
    color: #ffffff !important;
    font-size: 18px;
    font-weight: 500;
}

.projects-total {
    color: #bdcce0 !important;
    font-size: 12px;
}

.projects-total strong {
    color: #20b9e8 !important;
}

/* PROJECT PANELS */

.projects-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 15px;
}

.project-card {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 142px;
    align-items: center;
    gap: 16px;
    min-width: 0;
    min-height: 225px;
    padding: 17px 13px;
    border: 1px solid rgba(24, 79, 137, 0.2) !important;
    border-radius: 0 !important;
    background: #001027 !important;
    box-shadow: none !important;
    transition: background 0.3s ease, border-color 0.3s ease;
}

.project-card:hover {
    background: #031b39 !important;
    border-color: rgba(32, 185, 232, 0.55) !important;
    transform: translateY(-2px);
}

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
    color: #20b9e8 !important;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 1.3px;
}

.project-title {
    margin: 0 0 11px;
    color: #ffffff !important;
    font-family: 'Manrope', sans-serif;
    font-size: 18px;
    font-weight: 600;
    line-height: 1.35;
}

.project-description {
    margin: 0 0 14px;
    color: #c2cbd8 !important;
    font-size: 12px;
    line-height: 1.7;
}

/* TECHNOLOGIES */

.project-tech {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 7px;
    margin: auto 0 15px;
    color: #20b9e8 !important;
    font-size: 11px;
    font-weight: 600;
    line-height: 1.6;
}

.project-tech span {
    padding: 0 !important;
    border: 0 !important;
    border-radius: 0 !important;
    background: transparent !important;
    color: #20b9e8 !important;
}

.project-tech span:not(:last-child)::after {
    content: "/";
    margin-left: 7px;
    color: #8298b5;
}

/* LINKS */

.project-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 4px;
}

.project-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    min-height: 34px;
    padding: 8px 12px;
    border: 1px solid #e9aa00 !important;
    border-radius: 0 !important;
    background: transparent !important;
    color: #ffffff !important;
    font-size: 10px;
    font-weight: 600;
    text-decoration: none;
    transition: all 0.25s ease;
}

.project-link:hover {
    background: #f0aa00 !important;
    color: #ffffff !important;
    transform: translateY(-2px);
}

.demo-link {
    background: #f0aa00 !important;
    color: #ffffff !important;
}

.demo-link:hover {
    background: #ffc329 !important;
}

.project-unavailable {
    display: inline-flex;
    align-items: center;
    min-height: 34px;
    padding: 7px 9px;
    border: 1px solid #dba300;
    border-radius: 0;
    color: #dce5f1 !important;
    font-size: 10px;
}

/* IMAGE */

.project-image-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    min-width: 0;
}

.project-image-button {
    position: relative;
    display: block;
    width: 100%;
    height: 100px;
    padding: 0;
    overflow: hidden;
    border: 0;
    border-radius: 0;
    background: #071e3b;
    cursor: pointer;
}

.project-image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
}

.project-card:hover .project-image {
    transform: scale(1.06);
}

.project-image-overlay {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(0, 15, 37, 0.8);
    color: #ffffff;
    font-size: 11px;
    opacity: 0;
    transition: opacity 0.25s ease;
}

.project-image-button:hover .project-image-overlay {
    opacity: 1;
}

.project-image-caption {
    margin-top: 6px;
    color: #20b9e8 !important;
    font-size: 10px;
    text-align: center;
}

/* EMPTY STATE */

.projects-empty {
    grid-column: 1 / -1;
    padding: 45px 20px;
    background: #001027 !important;
    text-align: center;
}

.projects-empty h3 {
    color: #ffffff !important;
}

.projects-empty p {
    color: #bdcce0 !important;
}

/* RESPONSIVE */

@media (max-width: 850px) {
    .projects-grid {
        grid-template-columns: 1fr;
    }

    .project-card {
        grid-template-columns: minmax(0, 1fr) 170px;
    }
}

@media (max-width: 600px) {
    .projects-premium {
        padding: 65px 15px 75px !important;
    }

    .projects-main-title {
        font-size: 26px;
    }

    .projects-filter {
        gap: 9px;
        margin: 32px 0;
    }

    .project-filter-btn {
        min-width: 0;
        padding: 10px 12px;
        font-size: 10px;
    }

    .project-card {
        grid-template-columns: minmax(0, 1fr) 110px;
        gap: 10px;
        padding: 13px 10px;
    }

    .project-title {
        font-size: 15px;
    }

    .project-description {
        font-size: 11px;
    }

    .project-image-button {
        height: 85px;
    }
}

@media (max-width: 380px) {
    .project-card {
        grid-template-columns: 1fr;
    }

    .project-image-wrapper {
        grid-row: 1;
    }

    .project-image-button {
        height: 160px;
    }

    .project-content {
        grid-row: 2;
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
