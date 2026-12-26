export default function () {
	const menu = useState("menu", () => [
		{
			name: "Home",
			href: "/",
		},
		{
			name: "The Team",
			href: "/about",
		},
		{
			name: "Services",
			href: "/services",
			children: [
				{
					name: "Marketing",
					href: "/services/marketing-research-and-strategy",
				},
				{
					name: "Branding",
					href: "/services/branding",
				},
				{
					name: "Studio",
					href: "/studio",
				},
				{
					name: "Web Development",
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