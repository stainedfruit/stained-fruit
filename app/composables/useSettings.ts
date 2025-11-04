export default function() {
	const settings = useState('settings', () => ({
	  siteName: 'Stained Fruit',
	  siteDescription: 'Creative Design & Marketing Agency',
	  siteUrl: 'https://stainedfruit.com',
	  ogSiteName: 'Creative Design & Marketing Agency'
	}))
  
	return settings
  }