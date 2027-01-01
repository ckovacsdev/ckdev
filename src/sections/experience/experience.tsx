import TCWLogo from '../../assets/tcw.svg';
import NYULogo from '../../assets/NYU-Logo.png';
import { Disclosure } from '../../components/disclosure/disclosure';
import { Section } from '../../components/section/section';
import './experience.css';

type Role = {
    title: string;
    dates: string;
    // Starts expanded; every other role starts closed
    open?: boolean;
    highlights: string[];
};

type Entry = {
    org: string;
    logo: string;
    roles: Role[];
};

const HISTORY: Entry[] = [
    {
        org: 'TCW Group',
        logo: TCWLogo,
        roles: [
            {
                title: 'Software Engineer, Platform Engineering',
                dates: 'Jan. 2023 – Present',
                open: true,
                highlights: [
                    'Built and own the self-service developer platform, the standard provisioning path for every new service at TCW, cutting setup from 35 minutes of manual work to a 20-second automated request.',
                    'Grew the platform from 2 to 12 tech stacks, each producing a production-ready GitLab repository with templated code and standardized CI/CD.',
                    'Automated Key Vault, AMQP, and Snowflake provisioning and, with the security team, Okta app registration, eliminating 50 manual tickets a month.',
                    "Shipped the React and TypeScript frontend for TCW's AI document analysis system, with live job tracking over Server-Sent Events and a PDF viewer that highlights the exact text behind each AI finding.",
                    'Developed a config-driven Claude skill builder that scans input for PII and secrets, drafts the skill with AI, and delivers it as a zip file and a GitLab repository.',
                    "Integrated Zenity into TCW's AI security workflow with pre-hook boundaries that block specific agent behaviors, enforcing guardrails for every AI user.",
                    'Ran a recurring Git, GitLab, and CI/CD talk series for groups of 40 to 70 engineers, and mentored platform interns across two summers.',
                ],
            },
            {
                title: 'Platform Engineering Intern',
                dates: 'Jun. 2022 – Dec. 2022',
                highlights: [
                    'Founding engineer on the internal developer platform, building the React and TypeScript application from scratch.',
                    'Delivered self-service repository provisioning, giving developers production-ready repositories in under 20 seconds.',
                    'Raised unit test coverage on the GitLab-integrated .NET service to 80% before launch.',
                ],
            },
        ],
    },
    {
        org: 'New York University',
        logo: NYULogo,
        roles: [
            {
                title: 'BA, Computer Science',
                dates: 'Dec. 2022',
                highlights: [
                    'Core coursework in Data Structures, Algorithms, Operating Systems, and Computer Systems Organization.',
                    'Applied coursework in Software Engineering, Applied Internet Technology, and Natural Language Processing.',
                    'Fenced saber for the NYU fencing team.',
                ],
            },
        ],
    },
];

export const Experience = () => (
    <Section id='experience' title='Experience & Education'>
        <div className='experience-list'>
            {HISTORY.map(({ org, logo, roles }) => (
                <div key={org} className='experience-org'>
                    <div className='experience-org-head'>
                        <img src={logo} alt='' className='experience-logo' width={32} height={32} />
                        <h3 className='experience-org-name'>{org}</h3>
                    </div>

                    <ol className='experience-roles'>
                        {roles.map(({ title, dates, open, highlights }) => (
                            <li key={title} className='experience-role'>
                                <Disclosure
                                    className='experience-role-disclosure'
                                    defaultOpen={open}
                                    summary={
                                        <span className='experience-role-summary'>
                                            <span className='experience-role-title'>{title}</span>
                                            <span className='experience-role-dates'>{dates}</span>
                                        </span>
                                    }
                                >
                                    <ul className='experience-highlights'>
                                        {highlights.map((h) => <li key={h}>{h}</li>)}
                                    </ul>
                                </Disclosure>
                            </li>
                        ))}
                    </ol>
                </div>
            ))}
        </div>
    </Section>
);
