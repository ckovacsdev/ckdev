import { ProjectCard, type ProjectCardProps } from '../../components/project-card/project-card';
import { Section } from '../../components/section/section';
import { AiDocDetails } from '../../components/case-study/ai-doc-details';
import { PlatformDetails } from '../../components/case-study/platform-details';
import { ShowcaseCard, type ShowcaseCardProps } from '../../components/showcase-card/showcase-card';
import aczDesktop from '../../assets/aczapan/desktop.jpg';
import aczMobile from '../../assets/aczapan/mobile.jpg';
import ckdevDesktop from '../../assets/ckdev/desktop.jpg';
import ckdevMobile from '../../assets/ckdev/mobile.jpg';
import { REPO_URL } from '../../data/links';
import './projects.css';

const PROJECTS: ProjectCardProps[] = [
    {
        tech: 'React | TypeScript',
        title: 'Document Analysis Platform',
        summary: "Configurable LLM document analysis platform.  Users define rule sets, evaluate uploaded PDFs against them, and review results in a PDF viewer that matches and highlights the exact source passage behind each pass or fail.",
        stats: [
            { value: '96–98%', label: 'Source text match coverage, up from ~10%' },
            { value: '1,000+', label: 'Page documents analyzed in under a minute' },
            { value: '400', label: 'Documents analyzed weekly' },
        ],
        children: <AiDocDetails />,
    },
    {
        tech: 'React | TypeScript | Go | GraphQL',
        title: 'Internal Developer Platform',
        summary: "TCW's central developer automation platform.  Provisioned templated GitLab repositories across 12 tech stacks with standardized CI/CD, along with automated Snowflake, Okta, Key Vault, and RabbitMQ resource requests.",
        stats: [
            { value: '20 sec', label: 'To a production-ready repo, down from 35 min' },
            { value: '12', label: 'Templated tech stacks, up from 2' },
            { value: '50', label: 'Manual tickets eliminated monthly' },
        ],
        children: <PlatformDetails />,
    },
];

const SIDE_PROJECTS: ShowcaseCardProps[] = [
    {
        title: 'Anna Cuciurean-Zapan Portfolio',
        tech: 'React | TypeScript | Motion',
        liveUrl: 'https://aczapan.com',
        repoUrl: 'https://github.com/ckovacsdev/acz',
        preview: { desktop: aczDesktop, mobile: aczMobile },
    },
    {
        title: 'ckovacs.dev (this site)',
        tech: 'React | TypeScript | Cloudflare Workers',
        liveUrl: 'https://ckovacs.dev',
        repoUrl: REPO_URL,
        preview: { desktop: ckdevDesktop, mobile: ckdevMobile },
    },
];

export const Projects = () => (
    <Section id='work' title='Work'>
        <div className='projects-group'>
            <h3 className='projects-group-title'>Professional Projects</h3>
            <div className='projects-list'>
                {PROJECTS.map((project) => <ProjectCard key={project.title} {...project} />)}
            </div>
        </div>

        <div className='projects-group'>
            <h3 className='projects-group-title'>Projects</h3>
            <div className='projects-list'>
                {SIDE_PROJECTS.map((project) => <ShowcaseCard key={project.title} {...project} />)}
            </div>
        </div>
    </Section>
);
