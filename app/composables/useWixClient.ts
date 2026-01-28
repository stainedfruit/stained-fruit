import { createClient, OAuthStrategy } from '@wix/sdk'
import { availabilityCalendar, bookings } from '@wix/bookings'

let wixClientInstance: ReturnType<typeof createClient> | null = null

export const useWixClient = () => {
  const config = useRuntimeConfig()

  if (!wixClientInstance) {
    wixClientInstance = createClient({
      modules: {
        availabilityCalendar,
        bookings,
      },
      auth: OAuthStrategy({
        clientId: config.public.wixClientId,
      }),
    })
  }

  return wixClientInstance
}
