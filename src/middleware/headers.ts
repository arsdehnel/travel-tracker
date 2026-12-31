import type { RequestInfo } from 'rwsdk/worker';

export function headersMiddleware({ response, rw: { nonce } }: RequestInfo): void {
	const cspClaims: Record<string, string> = {
		'default-src': `'self'`,
		'script-src': `'self' 'unsafe-eval' 'nonce-${nonce}' https://challenges.cloudflare.com`,
		'style-src': `'self' 'unsafe-inline' https://fonts.googleapis.com`,
		'font-src': `'self' https://fonts.gstatic.com`,
		'frame-ancestors': `'self'`,
		'frame-src': `'self' https://challenges.cloudflare.com`,
		'object-src': `'none'`,
		'connect-src': `'self' https://cdn.jsdelivr.net https://raw.githubusercontent.com${import.meta.env.VITE_IS_DEV_SERVER ? ' http://localhost:*' : ''}`,
	};

	const csp = Object.entries(cspClaims)
		.map(([directive, value]) => `${directive} ${value}`)
		.join('; ');

	if (!import.meta.env.VITE_IS_DEV_SERVER) {
		response.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
	}

	response.headers.set('X-Content-Type-Options', 'nosniff');
	response.headers.set('Referrer-Policy', 'no-referrer');
	response.headers.set('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
	response.headers.set('Content-Security-Policy', csp);
}
