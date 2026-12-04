export interface TimeSlot {
  startDate: string
  endDate: string
  scheduleId?: string
  staffMemberId?: string
  resource?: {
    id?: string
    name?: string
    scheduleId?: string
  }
}

export interface ContactDetails {
  firstName: string
  lastName: string
  email: string
  phone?: string
}

export interface DateRange {
  from: Date
  to: Date
}

export const useBooking = () => {
  const wixClient = useWixClient()
  
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  const availableSlots = ref<TimeSlot[]>([])

  /**
   * Fetch availability slots for a service within a date range
   */
  const fetchAvailability = async (serviceId: string, dateRange: DateRange, staffMemberId?: string) => {
    isLoading.value = true
    error.value = null
    availableSlots.value = []

    try {
      await ensureWixTokens()

      const query = {
        filter: {
          serviceId,
          startDate: dateRange.from.toISOString(),
          endDate: dateRange.to.toISOString(),
          ...(staffMemberId && staffMemberId !== 'any' ? { resourceId: staffMemberId } : {}),
        },
      }

      const response = await wixClient.availabilityCalendar.queryAvailability(query)

      const entries = response.availabilityEntries ?? []
      if (entries.length > 0) {
        availableSlots.value = entries
          .filter((entry: (typeof entries)[number]) => entry.bookable)
          .map((entry: (typeof entries)[number]) => ({
            startDate: entry.slot?.startDate || '',
            endDate: entry.slot?.endDate || '',
            scheduleId: entry.slot?.scheduleId,
            staffMemberId: entry.slot?.resource?.id,
            resource: entry.slot?.resource,
          }))
      }

      return availableSlots.value
    } catch (err) {
      console.error('Error fetching availability:', err)
      error.value = err instanceof Error ? err.message : 'Failed to fetch availability'
      return []
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Create a booking for a selected slot
   */
  const createBooking = async (
    slot: TimeSlot,
    serviceId: string,
    contactDetails: ContactDetails
  ) => {
    isLoading.value = true
    error.value = null

    try {
      // Create a checkout for the booking
      const checkoutResponse = await wixClient.bookings.createBooking({
        booking: {
          bookedEntity: {
            slot: {
              serviceId,
              startDate: slot.startDate,
              endDate: slot.endDate,
              resource: slot.resource,
            },
          },
          contactDetails: {
            firstName: contactDetails.firstName,
            lastName: contactDetails.lastName,
            email: contactDetails.email,
            phone: contactDetails.phone,
          },
        },
      })

      return checkoutResponse
    } catch (err) {
      console.error('Error creating booking:', err)
      error.value = err instanceof Error ? err.message : 'Failed to create booking'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Create a redirect session to Wix Bookings checkout
   */
  const createCheckoutRedirect = async (
    slot: TimeSlot,
    serviceId: string,
    postFlowUrl: string,
  ): Promise<string> => {
    await ensureWixTokens()

    const response = await wixClient.redirects.createRedirectSession({
      bookingsCheckout: {
        slotAvailability: {
          slot: {
            serviceId,
            scheduleId: slot.scheduleId,
            startDate: slot.startDate,
            endDate: slot.endDate,
            resource: slot.resource,
          },
          bookable: true,
        },
        timezone: 'Africa/Accra',
      },
      callbacks: {
        postFlowUrl,
        thankYouPageUrl: postFlowUrl,
      },
    })

    const redirectUrl = response.redirectSession?.fullUrl
    if (!redirectUrl) {
      throw new Error('Failed to create checkout redirect')
    }

    return redirectUrl
  }

  /**
   * Get a date range for a specific day (start of day to end of day)
   */
  const getDayRange = (date: Date): DateRange => {
    const from = new Date(date)
    from.setHours(0, 0, 0, 0)
    
    const to = new Date(date)
    to.setHours(23, 59, 59, 999)
    
    return { from, to }
  }

  /**
   * Get a date range for a month
   */
  const getMonthRange = (year: number, month: number): DateRange => {
    const from = new Date(year, month, 1)
    const to = new Date(year, month + 1, 0, 23, 59, 59, 999)
    
    return { from, to }
  }

  /**
   * Format a slot time for display
   */
  const formatSlotTime = (isoDate: string): string => {
    const date = new Date(isoDate)
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).toLowerCase()
  }

  return {
    isLoading: readonly(isLoading),
    error: readonly(error),
    availableSlots: readonly(availableSlots),
    fetchAvailability,
    createBooking,
    createCheckoutRedirect,
    getDayRange,
    getMonthRange,
    formatSlotTime,
  }
}
