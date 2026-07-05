export default function Contact() {
  return (
    <section className="py-24 px-8 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-5xl font-bold text-gray-900">
          Contact Us
        </h2>

        <p className="mt-6 text-lg text-gray-600">
          Reach out for support, partnerships, or inquiries.
        </p>

        <div className="mt-12 space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 border border-gray-300 rounded-xl"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-4 border border-gray-300 rounded-xl"
          />

          <textarea
            placeholder="Your Message"
            rows={5}
            className="w-full p-4 border border-gray-300 rounded-xl"
          />

          <button className="px-8 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
            Send Message
          </button>
        </div>
      </div>
    </section>
  )
}