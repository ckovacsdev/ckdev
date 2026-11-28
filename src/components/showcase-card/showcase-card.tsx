import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import './showcase-card.css';

export type ShowcaseCardProps = {
    title: string;
    tech: string;
    liveUrl: string;
    repoUrl: string;
    // Screenshots shown in a browser frame and a phone frame
    preview: { desktop: string; mobile: string };
};

export const ShowcaseCard = ({ title, tech, liveUrl, repoUrl, preview }: ShowcaseCardProps) => {
    const host = new URL(liveUrl).host;

    return (
        <article className='showcase-card'>
            <a
                className='showcase-preview'
                href={liveUrl}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={`Open ${host}`}
            >
                <div className='showcase-browser'>
                    <div className='showcase-browser-bar' aria-hidden='true'>
                        <span className='showcase-browser-dots'><i /><i /><i /></span>
                        <span className='showcase-browser-url'>{host}</span>
                    </div>
                    <img src={preview.desktop} alt='' loading='lazy' decoding='async' width={1440} height={900} />
                </div>
                <div className='showcase-phone'>
                    <img src={preview.mobile} alt='' loading='lazy' decoding='async' width={360} height={779} />
                </div>
            </a>

            <div className='showcase-foot'>
                <div>
                    <h4 className='showcase-title'>{title}</h4>
                    <p className='showcase-tech'>{tech}</p>
                </div>
                <div className='showcase-actions'>
                    <a className='chip-button chip-button--primary' href={liveUrl} target='_blank' rel='noopener noreferrer'>
                        Live site
                        <FiArrowUpRight aria-hidden='true' />
                    </a>
                    <a className='chip-button' href={repoUrl} target='_blank' rel='noopener noreferrer'>
                        <FiGithub aria-hidden='true' />
                        Code
                    </a>
                </div>
            </div>
        </article>
    );
};
