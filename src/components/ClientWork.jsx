import React from 'react';
import { motion } from 'framer-motion';
import clientProjects from '../data/clientProjects';

const ExternalLinkIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
);

const GitHubIcon = () => (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
);

const ClientCaseStudy = ({ project, index }) => {
    const projectNumber = String(index + 1).padStart(2, '0');

    return (
        <motion.article
            className="cw-case"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
        >
            {/* Asymmetric Hero Split: Prominent Visual + Typographic Summary */}
            <div className="cw-hero-grid">
                <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cw-visual-link"
                    aria-label={`Open ${project.title} live website (opens in new tab)`}
                >
                    <figure className="cw-figure">
                        <div className="cw-media-wrap">
                            <img
                                src={project.image}
                                alt={project.imageAlt}
                                loading="lazy"
                                width="1600"
                                height="900"
                                className="cw-preview-img"
                            />
                        </div>
                        <figcaption className="cw-figure-caption">
                            <span>{project.domainLabel}</span>
                            <ExternalLinkIcon />
                        </figcaption>
                    </figure>
                </a>

                <div className="cw-summary">
                    <p className="cw-identifier">
                        {projectNumber} / FREELANCE PROJECT
                    </p>

                    <h3 className="cw-title">{project.title}</h3>

                    <p className="cw-role">
                        {project.role} &mdash; {project.clientType}
                    </p>

                    <p className="cw-description">{project.description}</p>

                    <div className="cw-actions">
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cw-action-primary"
                            aria-label={`Visit ${project.title} live website (opens in new tab)`}
                        >
                            <span>Live Website</span>
                            <ExternalLinkIcon />
                        </a>
                        <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cw-action-secondary"
                            aria-label={`View ${project.title} source code on GitHub (opens in new tab)`}
                        >
                            <GitHubIcon />
                            <span>GitHub Repository</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* Editorial Details Row: Contributions + Stack */}
            <div className="cw-details-grid">
                <div className="cw-contributions-col">
                    <h4 className="cw-detail-heading">Key Contributions</h4>
                    <ul className="cw-contributions">
                        {project.contributions.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </div>

                <div className="cw-stack-col">
                    <h4 className="cw-detail-heading">Technology Stack</h4>
                    <ul className="cw-stack" aria-label="Technology stack">
                        {project.stack.map((tech) => (
                            <li key={tech} className="cw-stack-item">
                                {tech}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </motion.article>
    );
};

const ClientWork = () => (
    <section id="client-work" className="section client-work" aria-label="Freelance and client work">
        <h2 className="section-title">Freelance &amp; Client Work</h2>
        <p className="cw-section-intro">
            Production web applications built and shipped for clients, separate from my personal experiments.
        </p>

        <div className="container">
            <div className="cw-list">
                {clientProjects.map((project, index) => (
                    <ClientCaseStudy key={project.id} project={project} index={index} />
                ))}
            </div>
        </div>
    </section>
);

export default ClientWork;
