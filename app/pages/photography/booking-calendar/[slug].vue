<script setup lang="ts">
const route = useRoute()
const settings = useSettings()

const slug = computed(() => route.params.slug as string)

// Package names mapping
const packageNames: Record<string, string> = {
	'birthday-session': 'Birthday Session',
	'basic-portrait': 'Basic Portrait Package',
	'premium-portrait': 'Premium Portrait Package',
	'basic-wedding': 'Basic Wedding Package',
	'deluxe-wedding': 'Deluxe Wedding Package',
	'event-photography': 'Event Photography',
	'business-branding': 'Business & Branding Photography',
}

const serviceName = computed(() => packageNames[slug.value] || 'Photography Session')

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
		// Simulate availability (dates after today have availability)
		const dateObj = new Date(year, month, i)
		const hasAvailability = dateObj >= new Date(today.getFullYear(), today.getMonth(), today.getDate())
		days.push({ date: i, isToday, hasAvailability })
	}
	
	return days
})

// Time slots
const timeSlots = computed(() => {
	if (!selectedDate.value) return []
	// Generate time slots from 3:00 PM to 6:00 PM
	return [
		'3:00 pm', '3:30 pm',
		'4:00 pm', '4:30 pm',
		'5:00 pm', '5:30 pm',
		'6:00 pm'
	]
})

const selectedTimeSlot = ref<string | null>(null)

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

const selectTime = (time: string) => {
	selectedTimeSlot.value = time
}

// Form submission
const handleNext = () => {
	if (selectedDate.value && selectedTimeSlot.value) {
		// Navigate to contact or confirmation page
		navigateTo('/contact')
	}
}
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
				
				.time-slots(class="grid grid-cols-2 gap-3")
					button(
						v-for="time in timeSlots"
						:key="time"
						@click="selectTime(time)"
						:class="[ \
							'py-3 px-4 border rounded text-center transition-all', \
							selectedTimeSlot === time ? 'bg-white text-black border-white' : 'border-zinc-600 hover:border-white' \
						]"
					) {{ time }}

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
				
				//- Next Button
				button(
					@click="handleNext"
					:disabled="!selectedDate || !selectedTimeSlot"
					:class="[ \
						'w-full py-3 rounded font-medium transition-all', \
						selectedDate && selectedTimeSlot ? 'bg-white text-black hover:bg-zinc-200' : 'bg-zinc-700 text-zinc-500 cursor-not-allowed' \
					]"
				) Next
</template>
