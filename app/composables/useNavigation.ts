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
					name: "Website Development",
					href: "/services/website-development",
				},
				{
					name: "Branding",
					href: "/services/branding",
				},
				{
					name: "Marketing",
					href: "/services/marketing",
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