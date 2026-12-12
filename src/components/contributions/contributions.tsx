import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { Section } from '../section/section';
import { GITHUB_URL, GITLAB_URL } from '../../data/links';
import './contributions.css';

const GITHUB_USERNAME = 'ckovacsdev';
const GITLAB_USERNAME = 'crkovacs11';
// A public, cached proxy of the GitHub contribution calendar for the last 12 months
const GITHUB_SOURCE = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;
// GitLab's calendar ({ "YYYY-MM-DD": count }), proxied by worker/index.ts because GitLab sends no CORS headers
const GITLAB_SOURCE = '/api/gitlab-contributions';

type Level = 0 | 1 | 2 | 3 | 4;
type Day = { date: string; count: number; github: number; gitlab: number; level: Level };
type Calendar = { total: number; weeks: (Day | null)[][] };
type State = { status: 'loading' } | { status: 'error' } | { status: 'ready'; calendar: Calendar };

const DAY_MS = 86_400_000;
const PLACEHOLDER_WEEKS = 53;
const MONTH = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' });
const LONG_DATE = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

const parseDate = (date: string) => new Date(`${date}T00:00:00Z`);
const isoDate = (time: number) => new Date(time).toISOString().slice(0, 10);

const getJson = <T,>(url: string, signal: AbortSignal) =>
    fetch(url, { signal }).then((res) => (res.ok ? (res.json() as Promise<T>) : Promise.reject(new Error(`${url}: ${res.status}`))));

// The last year of days, oldest first, ending today (or on GitHub's last day, which follows its own clock)
const dateRange = (githubDates: string[]) => {
    if (githubDates.length) {
        return githubDates;
    }
    const today = Date.parse(isoDate(Date.now()));
    return Array.from({ length: 365 }, (_, i) => isoDate(today - (364 - i) * DAY_MS));
};

// The two sources rate their days on different scales, so levels are drawn again from the combined counts:
// split the active days into quarters, the way GitHub does
const withLevels = (days: Omit<Day, 'level'>[]): Day[] => {
    const active = days.map((d) => d.count).filter((n) => n > 0).sort((a, b) => a - b);
    const at = (q: number) => active[Math.min(active.length - 1, Math.floor(active.length * q))] ?? 0;
    const [ q1, q2, q3 ] = [ at(0.25), at(0.5), at(0.75) ];
    return days.map((d) => ({
        ...d,
        level: (d.count === 0 ? 0 : d.count <= q1 ? 1 : d.count <= q2 ? 2 : d.count <= q3 ? 3 : 4) as Level,
    }));
};

const merge = (github: { date: string; count: number }[], gitlab: Record<string, number>) => {
    const githubCounts = new Map(github.map((d) => [ d.date, d.count ]));
    return withLevels(dateRange(github.map((d) => d.date)).map((date) => {
        const fromGithub = githubCounts.get(date) ?? 0;
        const fromGitlab = gitlab[date] ?? 0;
        return { date, count: fromGithub + fromGitlab, github: fromGithub, gitlab: fromGitlab };
    }));
};

// Lay the days out in Sunday-first week columns, padding the first and last weeks
const toWeeks = (days: Day[]) => {
    const weeks: (Day | null)[][] = [];
    if (!days.length) {
        return weeks;
    }
    let week: (Day | null)[] = Array(parseDate(days[0].date).getUTCDay()).fill(null);
    for (const day of days) {
        week.push(day);
        if (week.length === 7) {
            weeks.push(week);
            week = [];
        }
    }
    if (week.length) {
        weeks.push([ ...week, ...Array(7 - week.length).fill(null) ]);
    }
    return weeks;
};

// A month label sits over the first week that starts in that month
const monthLabels = (weeks: (Day | null)[][]) => {
    const labels: { index: number; label: string }[] = [];
    let last = -1;
    weeks.forEach((week, index) => {
        const first = week.find(Boolean);
        if (!first) {
            return;
        }
        const month = parseDate(first.date).getUTCMonth();
        if (month !== last) {
            last = month;
            // Skip a label squeezed in at the very start, before a full month begins
            if (index > 0 || parseDate(first.date).getUTCDate() <= 7) {
                labels.push({ index, label: MONTH.format(parseDate(first.date)) });
            }
        }
    });
    // Drop a label that would collide with the next one, or run past the last week and make the chart scroll
    const next = (i: number) => labels[i + 1]?.index ?? weeks.length;
    return labels.filter((l, i) => next(i) - l.index >= 3);
};

const describe = (day: Day) => {
    const when = LONG_DATE.format(parseDate(day.date));
    if (day.count === 0) {
        return `No contributions on ${when}`;
    }
    const split = day.github && day.gitlab ? ` (${day.github} GitHub, ${day.gitlab} GitLab)` : '';
    return `${day.count} contribution${day.count === 1 ? '' : 's'} on ${when}${split}`;
};

const placeholder: (Day | null)[][] = Array.from({ length: PLACEHOLDER_WEEKS }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => ({ date: isoDate(w * 7 * DAY_MS + d * DAY_MS), count: 0, github: 0, gitlab: 0, level: 0 as const })),
);

export const Contributions = () => {
    const [ state, setState ] = useState<State>({ status: 'loading' });
    const [ tip, setTip ] = useState<{ text: string; x: number; y: number } | null>(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const chartRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const controller = new AbortController();
        const { signal } = controller;
        // Either source may fail on its own; the chart shows whatever arrived
        Promise.allSettled([
            getJson<{ contributions?: { date: string; count: number }[] }>(GITHUB_SOURCE, signal),
            getJson<Record<string, number>>(GITLAB_SOURCE, signal),
        ]).then(([ github, gitlab ]) => {
            if (signal.aborted) {
                return;
            }
            for (const result of [ github, gitlab ]) {
                if (result.status === 'rejected') {
                    console.warn('Contribution calendar unavailable', result.reason);
                }
            }
            if (github.status === 'rejected' && gitlab.status === 'rejected') {
                setState({ status: 'error' });
                return;
            }
            const days = merge(
                github.status === 'fulfilled' ? github.value.contributions ?? [] : [],
                gitlab.status === 'fulfilled' ? gitlab.value : {},
            );
            const total = days.reduce((sum, d) => sum + d.count, 0);
            setState({ status: 'ready', calendar: { total, weeks: toWeeks(days) } });
        });
        return () => controller.abort();
    }, []);

    // On narrow screens the chart scrolls sideways; start at the most recent weeks
    useEffect(() => {
        const el = scrollRef.current;
        if (el && state.status === 'ready') {
            el.scrollLeft = el.scrollWidth;
        }
    }, [state.status]);

    const weeks = state.status === 'ready' ? state.calendar.weeks : placeholder;
    const labels = useMemo(() => (state.status === 'ready' ? monthLabels(weeks) : []), [state.status, weeks]);

    const showTip = (e: PointerEvent<HTMLDivElement>) => {
        const cell = (e.target as HTMLElement).closest<HTMLElement>('[data-tip]');
        const chart = chartRef.current;
        if (!cell || !chart) {
            setTip(null);
            return;
        }
        const c = cell.getBoundingClientRect();
        const box = chart.getBoundingClientRect();
        setTip({ text: cell.dataset.tip ?? '', x: c.left - box.left + c.width / 2, y: c.top - box.top });
    };

    const meta = state.status === 'ready'
        ? `${state.calendar.total.toLocaleString('en-US')} contributions in the last year`
        : state.status === 'loading' ? 'Loading…' : null;

    return (
        <Section id='activity' title='Contributions' meta={meta} className='contributions'>
            {state.status === 'error' ? (
                <p className='contributions-error'>
                    The contribution chart couldn&apos;t load right now.{' '}
                    <a href={GITHUB_URL} target='_blank' rel='noopener noreferrer'>
                        See it on GitHub <FiArrowUpRight aria-hidden='true' />
                    </a>{' '}or{' '}
                    <a href={GITLAB_URL} target='_blank' rel='noopener noreferrer'>
                        GitLab <FiArrowUpRight aria-hidden='true' />
                    </a>
                </p>
            ) : (
                <div className='contributions-chart' ref={chartRef} onPointerLeave={() => setTip(null)}>
                    <div className='contributions-scroll' ref={scrollRef}>
                        <div
                            className='contributions-grid'
                            data-loading={state.status === 'loading' || undefined}
                            style={{ '--weeks': weeks.length } as CSSProperties}
                            role='img'
                            aria-label={meta ?? 'GitHub and GitLab contributions'}
                            onPointerOver={showTip}
                        >
                            <div className='contributions-months' aria-hidden='true'>
                                {labels.map(({ index, label }) => (
                                    <span key={`${index}-${label}`} style={{ gridColumn: index + 1 }}>{label}</span>
                                ))}
                            </div>
                            {weeks.map((week, w) => (
                                <div key={w} className='contributions-week' aria-hidden='true'>
                                    {week.map((day, d) => day ? (
                                        <span
                                            key={day.date}
                                            className='contributions-day'
                                            data-level={day.level}
                                            data-tip={state.status === 'ready' ? describe(day) : undefined}
                                        />
                                    ) : (
                                        <span key={`empty-${d}`} className='contributions-day contributions-day--empty' />
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>

                    {tip && (
                        <div className='contributions-tip' style={{ left: tip.x, top: tip.y }} aria-hidden='true'>
                            {tip.text}
                        </div>
                    )}

                    <div className='contributions-foot'>
                        <div className='contributions-links'>
                            <a className='contributions-link' href={GITHUB_URL} target='_blank' rel='noopener noreferrer'>
                                GitHub @{GITHUB_USERNAME}
                            </a>
                            <a className='contributions-link' href={GITLAB_URL} target='_blank' rel='noopener noreferrer'>
                                GitLab @{GITLAB_USERNAME}
                            </a>
                        </div>
                        <div className='contributions-legend' aria-hidden='true'>
                            <span>Less</span>
                            {[ 0, 1, 2, 3, 4 ].map((level) => (
                                <span key={level} className='contributions-day' data-level={level} />
                            ))}
                            <span>More</span>
                        </div>
                    </div>
                </div>
            )}
        </Section>
    );
};
