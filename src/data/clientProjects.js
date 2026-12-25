/**
 * Client & freelance project entries.
 * Numbering (01 — CLIENT PROJECT, 02 — CLIENT PROJECT, ...) is derived
 * automatically from array order in ClientWork.jsx.
 */
const clientProjects = [
    {
        id: 'i-square-spaces',
        title: 'I Square Spaces',
        clientType: 'Interior Design & Training Studio',
        badge: 'FREELANCE',
        role: 'Full-Stack Development',
        description:
            'A responsive business website developed for an interior design and training studio, featuring service showcases, an interior project portfolio, training programmes, and a custom site-visit booking system.',
        image: '/projects/isquare-spaces.webp',
        imageAlt: 'I Square Spaces interior design showcase preview',
        domainLabel: 'i-square-interiors.vercel.app',
        liveUrl: 'https://i-square-interiors.vercel.app/',
        repoUrl: 'https://github.com/Arshath-AD/ISquareInteriors',
        contributions: [
            'Frontend UI development',
            'Backend API implementation',
            'Site-visit booking workflow',
            'Form validation and input sanitisation',
            'Automated email notifications using Nodemailer and Gmail SMTP',
            'Spam protection, rate limiting, and duplicate submission protection',
            'Application architecture and deployment configuration',
        ],
        stack: [
            'React 19',
            'Vite 8',
            'React Router 7',
            'Tailwind CSS 3',
            'Node.js',
            'Nodemailer',
            'Gmail SMTP',
            'Vercel',
        ],
    },
];

export default clientProjects;
