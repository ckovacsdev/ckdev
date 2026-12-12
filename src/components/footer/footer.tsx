import { REPO_URL } from '../../data/links';
import './footer.css';

// Both come from the date of the build that deployed the site
const BUILT = new Date(__BUILD_DATE__);
const ZONE = 'America/New_York';
const BUILD_YEAR = new Intl.DateTimeFormat('en-US', { year: 'numeric', timeZone: ZONE }).format(BUILT);
const LAST_UPDATED = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: ZONE }).format(BUILT);

export const Footer = () => {
    return (
        <footer className='footer'>
            <div className='footer-inner'>
                <div className='footer-group'>
                    <span>&copy; Christian Kovacs {BUILD_YEAR}</span>
                    <span>Last Updated: {LAST_UPDATED}</span>
                </div>
                <div className='footer-group footer-group--end'>
                    <a className='footer-link' href={REPO_URL} target='_blank' rel='noreferrer'>
                        Project Repository
                    </a>
                    <span>Built with React and TypeScript</span>
                </div>
            </div>
        </footer>
    );
};
