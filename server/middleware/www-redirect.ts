const CANONICAL_HOST = 'stainedfruit.com'
const REDIRECT_HOSTS = new Set(['www.stainedfruit.com'])

export default defineEventHandler((event) => {
	const host = (getRequestHeader(event, 'host') ?? '').split(':')[0]?.toLowerCase() ?? ''

	if (!REDIRECT_HOSTS.has(host)) {
		return
	}

	const url = getRequestURL(event)

	return sendRedirect(event, `https://${CANONICAL_HOST}${url.pathname}${url.search}`, 301)
})
