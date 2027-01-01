import { useId, useState, type ReactNode } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import './disclosure.css';

type DisclosureProps = {
    summary: ReactNode;
    children: ReactNode;
    defaultOpen?: boolean;
    className?: string;
};

export const Disclosure = ({ summary, children, defaultOpen = false, className }: DisclosureProps) => {
    const [ open, setOpen ] = useState(defaultOpen);
    const panelId = useId();

    return (
        <div className={className ? `disclosure ${className}` : 'disclosure'} data-open={open || undefined}>
            <button
                type='button'
                className='disclosure-summary'
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpen((value) => !value)}
            >
                <span className='disclosure-summary-content'>{summary}</span>
                <FiChevronDown className='disclosure-chevron' aria-hidden='true' />
            </button>
            <div id={panelId} className='disclosure-panel' inert={!open}>
                <div className='disclosure-panel-inner'>{children}</div>
            </div>
        </div>
    );
};
