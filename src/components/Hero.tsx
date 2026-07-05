interface HeroProps {
  onNavigate: (page: string) => void
}

export default function Hero({
  onNavigate,
}: HeroProps) {

  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gray-200 text-center px-6">

      <h1 className="text-6xl font-bold text-gray-900">
        Helping Families Care From Anywhere
      </h1>

      <p className="mt-8 text-xl text-gray-600 max-w-3xl">
        A support platform connecting families with trusted local helpers for elderly care.
      </p>

      <button
        onClick={() => onNavigate('register')}
        className="mt-10 px-8 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
      >
        Get Started
      </button>

    </section>
  )
}
