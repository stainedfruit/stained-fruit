export default function () {
	const menu = useState("menu", () => [
		{
			name: "Home",
			href: "/",
		},
		{
			name: "Our Agency",
			href: "/about",
		},
		{
			name: "Services",
			href: "/services",
			children: [
				{
					name: "Marketing Research and Strategy",
					href: "/services/marketing-research-and-strategy",
				},
				{
					name: "Branding",
					href: "/services/branding",
				},
				{
					name: "Photography and Videography",
					href: "/services/photography-and-videography",
				},
				{
					name: "Web development and management",
					href: "/services/web-development-and-management",
				},
				{
					name: "AI Integration",
					href: "/services/ai",
				},
			]
		},
		{
			name: "Contact",
			href: "/contact",
		}
	])

	return menu
}