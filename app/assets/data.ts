export const accordion = [
	{
		title: 'What services does Stained Fruit offer?',
		content: 'Stained Fruit is a full-service creative agency specializing in brand identity design, website development, visual design, and digital strategy. We help businesses transform their brand presence through comprehensive design solutions including logo design, brand guidelines, responsive websites, user experience design, and creative direction across all digital and print touchpoints.'
	},
	{
		title: 'How long does a typical project take?',
		content: 'Project timelines vary depending on scope and complexity. A brand identity project typically takes 4-8 weeks, while website development can range from 6-12 weeks depending on the size and features required. We provide detailed timelines during our initial consultation and keep you updated throughout the process with regular check-ins and milestone reviews.'
	},
	{
		title: 'What is your design process like?',
		content: 'Our process begins with a deep discovery phase where we learn about your business, target audience, and goals. We then move into strategy and concept development, followed by design iterations with your feedback. We refine the work through collaborative revisions until we achieve the perfect solution. Finally, we deliver all assets and provide guidance on implementation to ensure your brand is ready to make an impact.'
	},
	{
		title: 'How do you handle revisions and feedback?',
		content: 'We believe in collaborative partnerships and include multiple rounds of revisions in our project scope. We use structured feedback sessions and clear communication channels to ensure your vision is realized. Our team is responsive and dedicated to refining the work until it exceeds your expectations, with revision rounds clearly outlined in each project proposal.'
	},
	{
		title: 'What deliverables will I receive at the end of the project?',
		content: 'Deliverables vary by project type but typically include all source files, brand guidelines documentation, web assets, and any additional materials specified in your project scope. For branding projects, you\'ll receive logo files in multiple formats, color palettes, typography guidelines, and usage instructions. For websites, you\'ll receive a fully functional, responsive site with all necessary files and documentation.'
	},
	{
		title: 'Do you work with businesses of all sizes?',
		content: 'Yes! Stained Fruit works with startups, growing businesses, and established organizations across various industries. Whether you\'re launching a new brand or refreshing an existing one, we tailor our approach to meet your specific needs, budget, and timeline. We\'ve successfully delivered projects for everything from innovative startups to established enterprises.'
	},
	{
		title: 'How do I get started with a project?',
		content: 'Getting started is easy! Simply reach out through our contact form or email, and we\'ll schedule an initial consultation to discuss your project goals, timeline, and budget. We\'ll then provide a detailed proposal outlining the scope, process, and investment. Once approved, we\'ll kick off the project with a discovery session to dive deep into your brand and objectives.'
	}
]

export const reviews = [
	{
		content: "Working with Stained Fruit transformed our brand identity completely. Their attention to detail and creative vision exceeded all expectations. The team's ability to capture our essence and translate it into a stunning visual language was remarkable.",
		author: "Akosua Mensah",
		position: "CEO",
		company: "Horizon Tech"
	},
	{
		content: "Stained Fruit delivered a website that not only looks incredible but performs flawlessly. Their technical expertise combined with artistic sensibility resulted in a platform that has significantly increased our online conversions.",
		author: "Kwame Boateng",
		position: "Head of Marketing",
		company: "Verde Collective"
	},
	{
		content: "The branding work Stained Fruit created for us has been a game-changer. Every touchpoint they designed resonates with our audience and stands out in a crowded market. Truly exceptional work from a world-class team.",
		author: "Adwoa Asante",
		position: "Founder & Creative Director",
		company: "Luna Studios"
	}
]

export interface Service {
	slug: string
	title: string
	image: string
	video?: string
	description: string
	gallery?: string[]
}

export const services: Service[] = [
	{
		slug: 'marketing-research-and-strategy',
		title: 'Marketing Research and Strategy',
		image: '/services/mark.webp',
		description: `Understanding your market, audience, and competitive landscape is the foundation of every successful campaign. At Stained Fruit, we conduct comprehensive marketing research and develop strategic frameworks that guide your brand toward sustainable growth and market leadership.
		
		Our research and strategy services include market analysis and competitive intelligence, consumer behavior studies and audience segmentation, brand positioning and messaging strategy, customer journey mapping, pricing strategy and market entry planning, and data-driven insights and recommendations.
		
		We dive deep into your industry, analyze trends, and identify opportunities that others miss. Through rigorous research methodologies and strategic thinking, we provide you with actionable insights that inform every marketing decision and ensure your brand stays ahead of the curve.`
	},
	{
		slug: 'branding',
		title: 'Branding',
		image: '/services/branding.webp',
		description: `Your brand is the emotional connection between your business and your audience. At Stained Fruit, we transform your vision into a compelling brand identity that captures hearts, minds, and market share through strategic design and authentic storytelling.
		
		Our branding services encompass comprehensive brand strategy and positioning, logo design and visual identity systems, brand guidelines and style documentation, typography and color palette development, packaging and print design, brand voice and messaging frameworks, and brand activation across all touchpoints.
		
		We work as an extension of your team to understand your unique value proposition, market position, and long-term goals. Through collaborative workshops and iterative design processes, we create brands that not only look exceptional but resonate deeply with your target audience and drive meaningful engagement.`
	},
	{
		slug: 'photography-and-videography',
		title: 'Photography and Videography',
		image: '/services/videography-poster.webp',
		video: '/services/videography.webm',
		description: `Visual storytelling is one of the most powerful ways to connect with your audience and showcase your brand's personality. At Stained Fruit, we create stunning photography and videography that captures your essence, tells your story, and elevates your brand presence across all platforms.

		Our photography and videography services include professional product photography and lifestyle shoots, brand photography and corporate headshots, event coverage and documentary-style content, commercial video production and brand films, social media content creation and short-form videos, drone photography and aerial videography, and post-production editing and color grading.

		We combine technical expertise with creative vision to produce visuals that stand out in crowded feeds and leave lasting impressions. Whether you need content for your website, social media, advertising campaigns, or brand documentation, we deliver high-quality visuals that align with your brand identity and marketing objectives.`,
		gallery: ['/gallery/photography/0.webp', '/gallery/photography/1.webp', '/gallery/photography/2.webp', '/gallery/photography/3.webp', '/gallery/photography/4.webp', '/gallery/photography/5.webp', '/gallery/photography/6.webp']
	},
	{
		slug: 'web-development-and-management',
		title: 'Web development and management',
		image: '/services/web-dev.webp',
		description: `At Stained Fruit, our web development services are designed to elevate your brand and create seamless digital experiences. From bespoke website design and development to interactive web applications, we turn ideas into high-performing, visually engaging platforms.
		
		Our services include responsive website and UI/UX design, custom web development (Nuxt.js, Vue.js), e-commerce solutions, web animation and microinteractions, performance optimization, content management systems, and third-party API integrations.
		
		We collaborate closely throughout every stage, from wireframes and prototyping to final deployment and ongoing support. Whether you're launching a new product or reinventing your digital presence, Stained Fruit delivers web solutions that are scalable, user-friendly, and future-ready.`
	},
	{
		slug: 'ai',
		title: 'AI',
		image: '/services/ai.webp',
		description: `Artificial intelligence is revolutionizing how businesses operate, engage with customers, and make decisions. At Stained Fruit, we help you harness the power of AI to automate processes, enhance user experiences, and unlock new opportunities for growth and innovation.
		
		Our AI integration services include custom chatbot development and conversational AI, machine learning model integration, AI-powered content generation and personalization, intelligent search and recommendation systems, predictive analytics and data insights, automated workflow optimization, and AI-enhanced customer service solutions.
		
		We take a strategic approach to AI implementation, ensuring that technology serves your business objectives and enhances rather than replaces the human touch. From consultation and planning to development and deployment, we guide you through every step of your AI transformation journey, delivering solutions that are practical, scalable, and aligned with your brand values.`
	},
]

export interface PhotographyPackage {
	tab: string
	name: string
	description?: string
	price?: string
}

export const photographyTabs = [
	{ id: 'birthday', label: 'Birthday' },
	{ id: 'portrait', label: 'Portrait' },
	{ id: 'weddings', label: 'Weddings' },
	{ id: 'event', label: 'Event' },
	{ id: 'business', label: 'Business' },
]

/**
 * Package copy lives here now that bookings are no longer sourced from Wix.
 * Fill in `description` and `price` per package — they render when present.
 */
export const photographyPackages: PhotographyPackage[] = [
	{ tab: 'birthday', name: 'Birthday Session' },
	{ tab: 'portrait', name: 'Basic Portrait Package' },
	{ tab: 'portrait', name: 'Premium Portrait Package' },
	{ tab: 'weddings', name: 'Basic Wedding Package' },
	{ tab: 'weddings', name: 'Deluxe Wedding Package' },
	{ tab: 'event', name: 'Event Photography' },
	{ tab: 'business', name: 'Business & Branding Photography' },
]

export interface StudioPhoto {
	src: string
	alt: string
	categories: string[]
	width: number
	height: number
}

export const studioPhotos: StudioPhoto[] = [
	{
		src: '/gallery/photography/0.webp',
		alt: 'Photographer in a Stained Fruit tee holding a camera',
		categories: ['portrait', 'business'],
		width: 1024,
		height: 1536
	},
	{
		src: '/gallery/photography/1.webp',
		alt: 'Stained Fruit team handing out branded business cards',
		categories: ['business'],
		width: 1024,
		height: 1024
	},
	{
		src: '/gallery/photography/2.webp',
		alt: 'Creative team reviewing a shoot around the studio table',
		categories: ['business'],
		width: 1024,
		height: 1024
	},
	{
		src: '/gallery/photography/3.webp',
		alt: 'Production team color grading photos in the studio',
		categories: ['business'],
		width: 1024,
		height: 1024
	},
	{
		src: '/gallery/photography/4.webp',
		alt: 'Close-up of a Stained Fruit business card',
		categories: ['business'],
		width: 1536,
		height: 1024
	},
	{
		src: '/gallery/photography/5.webp',
		alt: 'Photographer checking his camera in the studio',
		categories: ['portrait', 'business'],
		width: 1024,
		height: 1024
	},
	{
		src: '/gallery/photography/6.webp',
		alt: 'Team collaborating around a laptop',
		categories: ['business'],
		width: 1024,
		height: 1536
	},
	{
		src: '/home-slider/1.webp',
		alt: 'Designer working at a studio desk',
		categories: ['business'],
		width: 1248,
		height: 832
	},
	{
		src: '/home-slider/2.webp',
		alt: 'Editor color grading video footage',
		categories: ['business'],
		width: 1248,
		height: 832
	},
	{
		src: '/home-slider/3.webp',
		alt: 'Portrait of a photographer holding her camera',
		categories: ['portrait'],
		width: 1248,
		height: 832
	},
	{
		src: '/home-slider/4.webp',
		alt: 'Portrait of a creative in his studio',
		categories: ['portrait'],
		width: 1248,
		height: 832
	},
	{
		src: '/home-slider/5.webp',
		alt: 'Strategist reviewing analytics on a laptop',
		categories: ['business'],
		width: 1248,
		height: 832
	},
	{
		src: '/home-slider/6.webp',
		alt: 'Team member sharing ideas in the studio',
		categories: ['business'],
		width: 1248,
		height: 832
	},
	{
		src: '/home-slider/7.webp',
		alt: 'Video editor reviewing footage at night',
		categories: ['business'],
		width: 1248,
		height: 832
	},
]

export interface TeamMember {
	name: string
	role: string
	image: string
	paragraphs: string[]
	closing: string
	note?: string
	links: { label: string; href: string }[]
}

export const teamMembers: TeamMember[] = [
	{
		name: 'Terrick Nii Obodai Torgbor',
		role: 'Co-Founder | Director of Strategy & Growth',
		image: '/team/terrick.webp',
		paragraphs: [
			"I was born and raised in Ghana, where culture, enterprise and storytelling are part of everyday life. I began my career in Ghana's advertising and creative industry through the Advertising Association of Ghana, which sparked my interest in how marketing creates value for brands.",
			"Since then, I've led sales, marketing and business development across fashion, hospitality, facility services, education and consulting. Highlights include securing eight commercial contracts worth $400,000 in annual revenue and growing inbound service inquiries by 240%.",
			"My studies took me from Brands and Communications Management at the University of Professional Studies, Accra (UPSA) to a Master's in Global Health Policy and Management at Brandeis University's Heller School, here in Massachusetts. That journey sharpened how I think about people, data and impact.",
			'Along the way, I noticed something: every business has real value to offer, but not every business knows how to communicate it.',
			"That's why I co-founded Stained Fruit. From Boston, I lead strategy, brand development, marketing and growth, helping entrepreneurs and established businesses define who they are, show what makes them different, and connect with the people they want to reach."
		],
		closing: "Because being seen isn't enough. Brands need to be understood, remembered and chosen.",
		links: [
			{ label: 'Book a strategy call', href: '/contact' }
		]
	},
	{
		name: 'Donald Germain',
		role: 'Co-Founder | Director of Photography & Videography',
		image: '/team/donald.webp',
		paragraphs: [
			"I was born and raised in Haiti, surrounded by vivid color, music and a culture where every celebration is felt deeply. At 16, I moved to the United States, and I brought that way of seeing the world with me.",
			"For seven years, I've photographed weddings, portraits, families and milestone celebrations across New England. Along the way, I realized I didn't just want to capture emotion. I wanted to give it color and depth, so people don't just see an image, they feel it.",
			"That's what led me to co-found Stained Fruit, where I lead all photography and videography. Today I bring the same eye to businesses and brands, because every company has a personality, and every brand has a story worth telling well.",
			"Whether it's a brand campaign, a product launch or a milestone celebration, my goal is the same: give emotion a color, and every story its own identity."
		],
		closing: "I don't just want you to see my work. I want you to feel it.",
		note: 'I work in English, Haitian Creole and French. M pale kreyòl ak franse. · Je parle créole et français.',
		links: [
			{ label: "See Donald's work", href: '/studio' },
			{ label: 'Book a session', href: '/contact' }
		]
	},
]

export const footer_links = [
	{
		title: 'Services',
		links: [
			{
				title: 'Marketing',
				href: '/services/marketing-research-and-strategy'
			},
			{
				title: 'Branding',
				href: '/services/branding'
			},
			{
				title: 'Studio',
				href: '/studio'
			},
			{
				title: 'Web Development',
				href: '/services/web-development-and-management'
			},
			{
				title: 'AI Integration',
				href: '/services/ai'
			},
		]
	},
	{
		title: 'Socials',
		links: [
			{
				title: 'Instagram',
				href: 'https://www.instagram.com/stainedfruit_/'
			},
			{
				title: 'LinkedIn',
				href: 'https://www.linkedin.com/company/stainedfruit-marketing/'
			},
		]
	},
]