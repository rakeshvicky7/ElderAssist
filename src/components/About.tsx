export default function About() {
  return (
    <section className="py-24 px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-5xl font-bold text-gray-900">
            About ElderAssist
          </h2>

          <p className="mt-8 text-lg text-gray-600 leading-9">
            ElderAssist helps families support their elderly parents remotely
            by connecting them with trusted local helpers for daily assistance,
            emergency support, medical help, and household services.
          </p>
        </div>

        <div className="bg-blue-100 rounded-3xl h-87.5"></div>
      </div>
    </section>
  )
}