import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Services from '../components/Services'
import Footer from '../components/Footer'

interface HomePageProps {
  onNavigate: (page: string) => void
}

export default function HomePage({
  onNavigate,
}: HomePageProps) {

  return (
    <main className="min-h-screen bg-gray-100">

      <Navbar onNavigate={onNavigate} />

      <Hero onNavigate={onNavigate} />

      <Services />

      <Footer />

    </main>
  )
}
