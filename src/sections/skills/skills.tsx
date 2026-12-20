import type { IconType } from 'react-icons';
import {
    TbArrowsExchange,
    TbBolt,
    TbBrandCSharp,
    TbBrandFigma,
    TbBrandGit,
    TbBrandGitlab,
    TbBrandGolang,
    TbBrandGraphql,
    TbBrandHtml5,
    TbBrandJavascript,
    TbBrandReact,
    TbBrandSnowflake,
    TbBrandTypescript,
    TbChartDonut,
    TbComponents,
    TbFileTypePdf,
    TbFingerprint,
    TbHighlight,
    TbIdBadge2,
    TbKey,
    TbLayoutDashboard,
    TbMessageChatbot,
    TbPuzzle,
    TbShieldCheck,
    TbSquareLetterN,
    TbTerminal2,
    TbTestPipe,
} from 'react-icons/tb';
import { Section } from '../../components/section/section';
import './skills.css';

type Skill = {
    name: string;
    icon: IconType;
};

type SkillGroup = {
    title: string;
    summary: string;
    skills: Skill[];
};

const SKILL_GROUPS: SkillGroup[] = [
    {
        title: 'Languages',
        summary: 'TypeScript on the frontend, Go and C# for the services behind it.',
        skills: [
            { name: 'TypeScript', icon: TbBrandTypescript },
            { name: 'JavaScript', icon: TbBrandJavascript },
            { name: 'Go', icon: TbBrandGolang },
            { name: 'C#', icon: TbBrandCSharp },
            { name: 'HTML/CSS', icon: TbBrandHtml5 },
        ],
    },
    {
        title: 'Frontend',
        summary: 'Feature-dense React apps with PDF viewers, charts, and live updates.',
        skills: [
            { name: 'React', icon: TbBrandReact },
            { name: 'Material UI', icon: TbComponents },
            { name: 'Ant Design', icon: TbLayoutDashboard },
            { name: 'react-pdf', icon: TbFileTypePdf },
            { name: 'react-chartjs-2', icon: TbChartDonut },
        ],
    },
    {
        title: 'Backend & Tooling',
        summary: 'Services, GraphQL APIs, and the pipelines that test and ship them.',
        skills: [
            { name: 'Go (Fiber)', icon: TbBrandGolang },
            { name: '.NET', icon: TbSquareLetterN },
            { name: 'Apollo GraphQL', icon: TbBrandGraphql },
            { name: 'GitLab CI/CD', icon: TbBrandGitlab },
            { name: 'Git', icon: TbBrandGit },
            { name: 'Vitest', icon: TbTestPipe },
            { name: 'Figma', icon: TbBrandFigma },
        ],
    },
    {
        title: 'Platform Integrations',
        summary: 'Self-service provisioning for identity, secrets, messaging, and data.',
        skills: [
            { name: 'Okta', icon: TbFingerprint },
            { name: 'Azure Key Vault', icon: TbKey },
            { name: 'Azure Workload Identities', icon: TbIdBadge2 },
            { name: 'Azure Functions', icon: TbBolt },
            { name: 'RabbitMQ', icon: TbArrowsExchange },
            { name: 'Snowflake', icon: TbBrandSnowflake },
        ],
    },
    {
        title: 'AI Tooling',
        summary: 'LLM-backed apps, Claude skills for engineers, and guardrails for every AI user.',
        skills: [
            { name: 'AI app development', icon: TbMessageChatbot },
            { name: 'LLM output matching', icon: TbHighlight },
            { name: 'Claude Skills', icon: TbPuzzle },
            { name: 'Claude Code', icon: TbTerminal2 },
            { name: 'Zenity', icon: TbShieldCheck },
        ],
    },
];

export const Skills = () => (
    <Section id='skills' title='Technical Skills'>
        <dl className='skills-table'>
            {SKILL_GROUPS.map(({ title, summary, skills }) => (
                <div key={title} className='skills-row'>
                    <dt className='skills-group'>
                        <span className='skills-group-title'>{title}</span>
                        <span className='skills-group-summary'>{summary}</span>
                    </dt>
                    <dd className='skills-list-wrap'>
                        <ul className='skills-list'>
                            {skills.map(({ name, icon: Icon }) => (
                                <li key={name} className='skills-item'>
                                    <Icon className='skills-item-icon' aria-hidden='true' />
                                    {name}
                                </li>
                            ))}
                        </ul>
                    </dd>
                </div>
            ))}
        </dl>
    </Section>
);
