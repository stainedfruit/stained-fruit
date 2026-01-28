<script setup lang="ts">
import type { TimeSlot } from '~/composables/useBooking'

const route = useRoute()
const settings = useSettings()
const { 
	isLoading, 
	error, 
	availableSlots, 
	fetchAvailability, 
	createBooking, 
	getDayRange,
	getMonthRange,
	formatSlotTime 
} = useBooking()

const slug = computed(() => route.params.slug as string)

// Package names and Wix Service IDs mapping
// TODO: Replace these with your actual Wix Bookings Service IDs
const serviceConfig: Record<string, { name: string; serviceId: string }> = {
	'birthday-session': { name: 'Birthday Session', serviceId: 'YOUR_BIRTHDAY_SESSION_SERVICE_ID' },
	'basic-portrait': { name: 'Basic Portrait Package', serviceId: 'YOUR_BASIC_PORTRAIT_SERVICE_ID' },
	'premium-portrait': { name: 'Premium Portrait Package', serviceId: 'YOUR_PREMIUM_PORTRAIT_SERVICE_ID' },
	'basic-wedding': { name: 'Basic Wedding Package', serviceId: 'YOUR_BASIC_WEDDING_SERVICE_ID' },
	'deluxe-wedding': { name: 'Deluxe Wedding Package', serviceId: 'YOUR_DELUXE_WEDDING_SERVICE_ID' },
	'event-photography': { name: 'Event Photography', serviceId: 'YOUR_EVENT_PHOTOGRAPHY_SERVICE_ID' },
	'business-branding': { name: 'Business & Branding Photography', serviceId: 'YOUR_BUSINESS_BRANDING_SERVICE_ID' },
}

const currentService = computed(() => serviceConfig[slug.value] || { name: 'Photography Session', serviceId: '' })
const serviceName = computed(() => currentService.value.name)
const serviceId = computed(() => currentService.value.serviceId)

useHead({
	title: () => `Book ${serviceName.value} - ${settings.value.siteName}`,
	meta: [
		{
			name: 'description',
			content: `Schedule your ${serviceName.value} with Stained Fruit Photography.`
		},
	],
})

// Staff members
const staffMembers = [
	{ id: 'any', name: 'Any staff member' },
	{ id: 'terrick', name: 'Terrick Nii Obodai' },
	{ id: 'donald', name: 'Donald' },
]

const selectedStaff = ref('any')
const filterStaff = ref('all')
const showMoreDetails = ref(false)
const isBooking = ref(false)
const bookingError = ref<string | null>(null)

// Calendar state
const currentDate = ref(new Date())
const selectedDate = ref<Date | null>(new Date())

const currentMonth = computed(() => currentDate.value.getMonth())
const currentYear = computed(() => currentDate.value.getFullYear())

const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const formattedMonth = computed(() => `${monthNames[currentMonth.value]} ${currentYear.value}`)

const formattedSelectedDate = computed(() => {
	if (!selectedDate.value) return ''
	const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
	const day = days[selectedDate.value.getDay()]
	const month = monthNames[selectedDate.value.getMonth()]
	const date = selectedDate.value.getDate()
	return `${day}, ${month} ${date}`
})

// Track which days have availability (fetched from Wix)
const monthAvailability = ref<Set<number>>(new Set())

// Fetch month availability when month changes
const fetchMonthAvailability = async () => {
	if (!serviceId.value) return
	
	const dateRange = getMonthRange(currentYear.value, currentMonth.value)
	const staffFilter = filterStaff.value !== 'all' ? filterStaff.value : undefined
	
	const slots = await fetchAvailability(serviceId.value, dateRange, staffFilter)
	
	// Extract unique days that have availability
	const daysWithSlots = new Set<number>()
	slots.forEach((slot) => {
		const slotDate = new Date(slot.startDate)
		if (slotDate.getMonth() === currentMonth.value && slotDate.getFullYear() === currentYear.value) {
			daysWithSlots.add(slotDate.getDate())
		}
	})
	monthAvailability.value = daysWithSlots
}

// Generate calendar days
const calendarDays = computed(() => {
	const year = currentYear.value
	const month = currentMonth.value
	const firstDay = new Date(year, month, 1).getDay()
	const daysInMonth = new Date(year, month + 1, 0).getDate()
	
	const days: { date: number | null; isToday: boolean; hasAvailability: boolean }[] = []
	
	// Empty slots before first day
	for (let i = 0; i < firstDay; i++) {
		days.push({ date: null, isToday: false, hasAvailability: false })
	}
	
	const today = new Date()
	
	// Days of the month
	for (let i = 1; i <= daysInMonth; i++) {
		const isToday = today.getDate() === i && today.getMonth() === month && today.getFullYear() === year
		const dateObj = new Date(year, month, i)
		const isPastDate = dateObj < new Date(today.getFullYear(), today.getMonth(), today.getDate())
		// Use real availability from Wix, or fallback to future dates if not loaded yet
		const hasAvailability = !isPastDate && (monthAvailability.value.size === 0 || monthAvailability.value.has(i))
		days.push({ date: i, isToday, hasAvailability })
	}
	
	return days
})

// Time slots from Wix availability
const timeSlots = computed(() => {
	if (!selectedDate.value) return []
	
	// Filter slots for the selected date
	return availableSlots.value.filter((slot) => {
		const slotDate = new Date(slot.startDate)
		return slotDate.toDateString() === selectedDate.value?.toDateString()
	})
})

// Formatted time slots for display
const formattedTimeSlots = computed(() => {
	return timeSlots.value.map((slot) => ({
		...slot,
		displayTime: formatSlotTime(slot.startDate),
	}))
})

const selectedTimeSlot = ref<TimeSlot | null>(null)

// Fetch availability when date is selected
const fetchDayAvailability = async () => {
	if (!selectedDate.value || !serviceId.value) return
	
	const dateRange = getDayRange(selectedDate.value)
	const staffFilter = selectedStaff.value !== 'any' ? selectedStaff.value : undefined
	
	await fetchAvailability(serviceId.value, dateRange, staffFilter)
}

// Navigation
const prevMonth = () => {
	currentDate.value = new Date(currentYear.value, currentMonth.value - 1, 1)
}

const nextMonth = () => {
	currentDate.value = new Date(currentYear.value, currentMonth.value + 1, 1)
}

const selectDate = (day: number | null) => {
	if (day) {
		selectedDate.value = new Date(currentYear.value, currentMonth.value, day)
		selectedTimeSlot.value = null
	}
}

const isSelectedDate = (day: number | null) => {
	if (!day || !selectedDate.value) return false
	return selectedDate.value.getDate() === day && 
		selectedDate.value.getMonth() === currentMonth.value && 
		selectedDate.value.getFullYear() === currentYear.value
}

const selectTime = (slot: TimeSlot) => {
	selectedTimeSlot.value = slot
}

// Watch for changes and refetch availability
watch([currentMonth, currentYear, filterStaff], () => {
	fetchMonthAvailability()
})

watch([selectedDate, selectedStaff], () => {
	fetchDayAvailability()
})

// Form submission - navigate to contact form with booking details
const handleNext = () => {
	if (selectedDate.value && selectedTimeSlot.value) {
		// Store booking details and navigate to contact/confirmation
		// You can use useState or query params to pass the data
		const bookingData = {
			serviceId: serviceId.value,
			serviceName: serviceName.value,
			slot: selectedTimeSlot.value,
			staffId: selectedStaff.value,
			date: selectedDate.value.toISOString(),
		}
		
		// Option 1: Use query params
		navigateTo({
			path: '/contact',
			query: {
				booking: encodeURIComponent(JSON.stringify(bookingData)),
			},
		})
	}
}

// Confirm booking directly (alternative to navigating to contact page)
const handleConfirmBooking = async (contactDetails: { firstName: string; lastName: string; email: string; phone?: string }) => {
	if (!selectedTimeSlot.value || !serviceId.value) return
	
	isBooking.value = true
	bookingError.value = null
	
	try {
		const result = await createBooking(selectedTimeSlot.value, serviceId.value, contactDetails)
		
		// Navigate to success page or show confirmation
		navigateTo({
			path: '/booking-confirmation',
			query: { bookingId: result.booking?._id },
		})
	} catch (err) {
		bookingError.value = err instanceof Error ? err.message : 'Failed to create booking'
	} finally {
		isBooking.value = false
	}
}

// Initial fetch on mount
onMounted(() => {
	fetchMonthAvailability()
	if (selectedDate.value) {
		fetchDayAvailability()
	}
})
</script>

<template lang="pug">
div(class="pt-40 pb-0 lg:pt-40 lg:pb-0 bg-brand-black text-white")
	//- Header
	.header(class="px-4 lg:px-16 py-6")
		button(@click="navigateTo('/photography/packages')" class="flex items-center gap-2 text-white hover:text-brand-yellow transition-colors")
			svg(xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor")
				path(stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7")
			span Back

	//- Main Content
	.main-content(class="px-4 lg:px-16 pb-20")
		//- Title Section
		.title-section(class="mb-8")
			h1(class="font-outfit text-3xl lg:text-4xl font-light mb-4") Schedule your service
			p(class="text-zinc-400 mb-6") Check out our availability and book the date and time that works for you
			.divider(class="border-t border-zinc-700")

		//- Filter
		.filter-section(class="mb-8")
			.filter-row(class="flex items-center gap-4")
				span(class="text-zinc-400 text-sm") Filter by:
				.dropdown(class="relative")
					select(v-model="filterStaff" class="bg-transparent border-none text-white appearance-none cursor-pointer pr-6 focus:outline-none")
						option(value="all" class="bg-brand-black") Staff Member (All)
						option(value="terrick" class="bg-brand-black") Terrick Nii Obodai
						option(value="donald" class="bg-brand-black") Donald
					svg(class="absolute right-0 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor")
						path(stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7")

		//- Calendar and Time Grid
		.booking-grid(class="grid grid-cols-1 lg:grid-cols-[1fr_1fr_300px] gap-8 lg:gap-12")
			//- Calendar Section
			.calendar-section
				h2(class="font-outfit text-xl mb-6") Select a Date and Time
				.divider(class="border-t border-zinc-700 mb-6")
				
				//- Month Navigation
				.month-nav(class="flex items-center gap-4 mb-6")
					button(@click="prevMonth" class="p-2 hover:bg-zinc-800 rounded transition-colors")
						svg(xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor")
							path(stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7")
					span(class="font-outfit text-lg") {{ formattedMonth }}
					button(@click="nextMonth" class="p-2 hover:bg-zinc-800 rounded transition-colors")
						svg(xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor")
							path(stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7")
				
				//- Day Names
				.day-names(class="grid grid-cols-7 gap-1 mb-2")
					span(v-for="day in dayNames" :key="day" class="text-center text-sm text-zinc-500 py-2") {{ day }}
				
				//- Calendar Grid
				.calendar-grid(class="grid grid-cols-7 gap-1")
					.calendar-day(
						v-for="(day, index) in calendarDays"
						:key="index"
						@click="day.date && day.hasAvailability ? selectDate(day.date) : null"
						:class="[ \
							'relative aspect-square flex flex-col items-center justify-center text-sm rounded transition-all', \
							day.date ? 'cursor-pointer' : '', \
							day.hasAvailability && day.date ? 'hover:bg-zinc-800' : '', \
							!day.hasAvailability && day.date ? 'text-zinc-600 cursor-not-allowed' : '', \
							isSelectedDate(day.date) ? 'bg-white text-black' : '', \
							day.isToday && !isSelectedDate(day.date) ? 'border border-white' : '' \
						]"
					)
						span(v-if="day.date") {{ day.date }}
						span(v-if="day.hasAvailability && day.date && !isSelectedDate(day.date)" class="absolute bottom-1 w-1 h-1 bg-white rounded-full")

			//- Time Slots Section
			.time-section
				.time-header(class="flex items-center justify-between mb-6")
					h3(class="text-zinc-400 text-sm") Availability for {{ formattedSelectedDate }}
					.timezone(class="flex items-center gap-1 text-zinc-400 text-sm")
						span Time zone: Eastern Standard Time (EST)
						svg(class="h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor")
							path(stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7")
				
				//- Loading State
				.loading-state(v-if="isLoading" class="flex items-center justify-center py-8")
					svg(class="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24")
						circle(class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4")
						path(class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z")
				
				//- Error State
				.error-state(v-else-if="error" class="text-red-400 text-sm py-4")
					p {{ error }}
				
				//- No Slots Available
				.no-slots(v-else-if="formattedTimeSlots.length === 0" class="text-zinc-400 text-sm py-4")
					p No available time slots for this date.
				
				//- Time Slots Grid
				.time-slots(v-else class="grid grid-cols-2 gap-3")
					button(
						v-for="slot in formattedTimeSlots"
						:key="slot.startDate"
						@click="selectTime(slot)"
						:class="[ \
							'py-3 px-4 border rounded text-center transition-all', \
							selectedTimeSlot?.startDate === slot.startDate ? 'bg-white text-black border-white' : 'border-zinc-600 hover:border-white' \
						]"
					) {{ slot.displayTime }}

			//- Preferences Section
			.preferences-section
				h3(class="font-outfit text-xl mb-4") Preferences
				.divider(class="border-t border-zinc-700 mb-6")
				
				//- Staff Member Select
				.form-group(class="mb-8")
					label(class="block text-sm mb-2") Staff Member *
					.select-wrapper(class="relative")
						select(v-model="selectedStaff" class="w-full bg-transparent border border-zinc-600 rounded px-4 py-3 appearance-none cursor-pointer focus:outline-none focus:border-white")
							option(v-for="staff in staffMembers" :key="staff.id" :value="staff.id" class="bg-brand-black") {{ staff.name }}
						svg(class="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor")
							path(stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7")
				
				//- Service Details
				h3(class="font-outfit text-xl mb-4") Service Details
				.divider(class="border-t border-zinc-700 mb-6")
				
				.service-info(class="mb-4")
					.service-row(class="flex items-center justify-between")
						span {{ serviceName }}
						button(class="flex items-center gap-1 text-sm hover:text-brand-yellow transition-colors")
							svg(xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor")
								path(stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z")
							span Edit
				
				button(@click="showMoreDetails = !showMoreDetails" class="flex items-center justify-between w-full text-sm text-zinc-400 hover:text-white transition-colors mb-8")
					span More details
					svg(:class="['h-4 w-4 transition-transform', showMoreDetails ? 'rotate-180' : '']" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor")
						path(stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7")
				
				.more-details(v-show="showMoreDetails" class="mb-8 text-sm text-zinc-400")
					p Professional photography session tailored to your needs.
				
				//- Booking Error
				.booking-error(v-if="bookingError" class="mb-4 p-3 bg-red-900/30 border border-red-500 rounded text-red-400 text-sm")
					p {{ bookingError }}
				
				//- Next Button
				button(
					@click="handleNext"
					:disabled="!selectedDate || !selectedTimeSlot || isBooking"
					:class="[ \
						'w-full py-3 rounded font-medium transition-all flex items-center justify-center gap-2', \
						selectedDate && selectedTimeSlot && !isBooking ? 'bg-white text-black hover:bg-zinc-200' : 'bg-zinc-700 text-zinc-500 cursor-not-allowed' \
					]"
				)
					svg(v-if="isBooking" class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24")
						circle(class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4")
						path(class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z")
					span {{ isBooking ? 'Processing...' : 'Next' }}
</template>
