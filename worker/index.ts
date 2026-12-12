// Serves the static site, plus one route: the GitLab contribution calendar.
// GitLab's calendar.json sends no CORS headers, so the browser can't read it directly.

const GITLAB_USERNAME = 'crkovacs11';
const GITLAB_CALENDAR = `https://gitlab.com/users/${GITLAB_USERNAME}/calendar.json`;
const CACHE_SECONDS = 3600;

type Env = { ASSETS: { fetch: (request: Request) => Promise<Response> } };
type EdgeCache = { match: (request: Request) => Promise<Response | undefined>; put: (request: Request, response: Response) => Promise<void> };
type Context = { waitUntil: (promise: Promise<unknown>) => void };

const gitlabCalendar = async (request: Request, ctx: Context) => {
    const cache = (caches as unknown as { default: EdgeCache }).default;
    const key = new Request(new URL(request.url).toString(), { method: 'GET' });
    const cached = await cache.match(key);
    if (cached) {
        return cached;
    }

    const upstream = await fetch(GITLAB_CALENDAR, { headers: { Accept: 'application/json' } });
    if (!upstream.ok) {
        return Response.json({ error: 'GitLab calendar unavailable' }, { status: 502 });
    }
    const response = new Response(await upstream.text(), {
        headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': `public, max-age=${CACHE_SECONDS}`,
        },
    });
    ctx.waitUntil(cache.put(key, response.clone()));
    return response;
};

export default {
    async fetch(request: Request, env: Env, ctx: Context) {
        const { pathname } = new URL(request.url);
        if (pathname === '/api/gitlab-contributions' && request.method === 'GET') {
            return gitlabCalendar(request, ctx);
        }
        return env.ASSETS.fetch(request);
    },
};
