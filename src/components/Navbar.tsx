interface NavbarProps {
  onNavigate: (page: string) => void
}

export default function Navbar({
  onNavigate,
}: NavbarProps) {
  function scrollToSection(
    id: string
  ) {
    document
      .getElementById(id)
      ?.scrollIntoView({
        behavior: 'smooth',
      })
  }

  return (
    <nav className="flex items-center justify-between px-12 py-6 bg-white shadow-sm">

      <h1 className="text-3xl font-bold text-blue-600">
        ElderAssist
      </h1>

      <div className="flex items-center gap-8 text-gray-700 font-medium">

        <button
          onClick={() => onNavigate('home')}
          className="hover:text-blue-600"
        >
          Home
        </button>

        <button
          onClick={() =>
            scrollToSection('services')
          }
          className="hover:text-blue-600"
        >
          Services
        </button>

        <button
          onClick={() =>
            scrollToSection('contact')
          }
          className="hover:text-blue-600"
        >
          Contact
        </button>

        <button
          onClick={() => onNavigate('login')}
          className="hover:text-blue-600"
        >
          Login
        </button>

        <button
          onClick={() => onNavigate('register')}
          className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Register
        </button>

      </div>

    </nav>
  )
}
