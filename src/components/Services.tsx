const services = [
  {
    title: 'Medical Assistance',
    description: 'Help with hospital visits, medicines, and elderly support.',
  },
  {
    title: 'Home Maintenance',
    description: 'Plumbing, electrical repairs, and appliance servicing.',
  },
  {
    title: 'Emergency Assistance',
    description: 'Immediate support during urgent situations.',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center text-gray-900">
          Our Services
        </h2>

        <p className="text-center text-gray-600 mt-4 text-lg">
          Reliable local support for your loved ones.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-blue-50 p-8 rounded-2xl shadow-sm"
            >
              <h3 className="text-2xl font-bold text-blue-700">
                {service.title}
              </h3>

              <p className="mt-4 text-gray-600 leading-7">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
