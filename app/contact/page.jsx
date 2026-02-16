// app/contact/page.jsx
export default function Contact() {
  return (
    <section className="py-24 px-10 max-w-4xl mx-auto text-center">
      <h1 className="text-4xl font-bold text-yellow-500 mb-8">
        Contact Us
      </h1>

      <p className="text-gray-300 mb-6">
        For investment inquiries and partnerships, please contact our corporate office.
      </p>

      <a
        href="mailto:info@dulshagroup.com"
        className="bg-yellow-500 text-black px-8 py-3 font-semibold inline-block"
      >
        Email Our Team
      </a>
    </section>
  );
}
