import { createClient, OAuthStrategy } from '@wix/sdk'
import type { Tokens } from '@wix/sdk'
import { availabilityCalendar, bookings, services } from '@wix/bookings'
import { redirects } from '@wix/redirects'

type WixClient = ReturnType<typeof createClient>

const WIX_SESSION_COOKIE = 'wix_session'

let wixClientInstance: WixClient | null = null
let tokenReady: Promise<void> | null = null

export const useWixClient = (): WixClient => {
	const config = useRuntimeConfig()
	const sessionCookie = useCookie<Tokens | null>(WIX_SESSION_COOKIE, {
		maxAge: 60 * 60 * 24 * 2,
		secure: true,
		sameSite: 'lax',
	})

	if (!wixClientInstance) {
		const existingTokens = sessionCookie.value ?? undefined

		wixClientInstance = createClient({
			modules: {
				availabilityCalendar,
				bookings,
				services,
				redirects,
			},
			auth: OAuthStrategy({
				clientId: 'fb9ffc97-c897-4042-b83b-3d548e332457',
				tokens: existingTokens,
			}),
		})

		if (!existingTokens) {
			tokenReady = wixClientInstance.auth.generateVisitorTokens()
				.then((tokens: Tokens) => {
					sessionCookie.value = tokens
				})
		} else {
			tokenReady = Promise.resolve()
		}
	}

	return wixClientInstance
}

/**
 * Await this before making API calls to ensure visitor tokens are ready.
 */
export const ensureWixTokens = (): Promise<void> => tokenReady ?? Promise.resolve()
