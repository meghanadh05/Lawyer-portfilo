import '@fontsource-variable/manrope'
import '@fontsource/dm-mono/400.css'
import '@fontsource/dm-mono/500.css'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import './globals.css'
import './hero-intro.css'
import './sections-v2.css'
import './footer.css'
import './contact.css'
import './product-vision.css'
import './typography.css'
import './viewport.css'
import './compliance.css'
import { SITE } from '../components/config'
import Preloader from '../components/preloader/Preloader'
import '../components/preloader/preloader.css'

export const metadata = {
  title: `${SITE.name} — Professional information`,
  description: 'Professional particulars, areas of practice, and contact information.',
}

export default function RootLayout({ children }) {
  return <html lang="en"><body><noscript><style>{'.preloader,.preloader-portal{display:none!important}'}</style></noscript>{children}<Preloader /></body></html>
}
