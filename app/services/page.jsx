export default function Services() {
  const services = [
    {
      title: "Dulsha Mining & Minerals",
      description:
        "Focused on responsible extraction of gold, diamonds and iron ore to maximize national value creation and export potential.",
      points: [
        "Gold, diamond and iron ore development",
        "Strict regulatory & environmental compliance",
        "Export-oriented growth strategy",
        "Alignment with international mining standards",
      ],
    },
    {
      title: "Dulsha Recycle",
      description:
        "Transforming waste into economic opportunity through modern recycling and ESG-aligned operations.",
      points: [
        "Plastic recycling & waste recovery systems",
        "Scrap metal processing",
        "Environmental sustainability initiatives",
        "ESG integration across operations",
      ],
    },
    {
      title: "Dulsha Luxury Homes SL",
      description:
        "Premium real estate development targeting diaspora investors and high-end local buyers.",
      points: [
        "Smart gated community estates",
        "High-return rental investment models",
        "Secure infrastructure & modern design",
        "Long-term asset appreciation strategy",
      ],
    },
    {
      title: "Dulsha Agriculture",
      description:
        "Large-scale farming and agro-processing focused on food security and export competitiveness.",
      points: [
        "Rice, palm oil and cassava production",
        "Agro-processing facilities",
        "Import substitution strategy",
        "Regional export expansion plan",
      ],
    },
    {
      title: "Dulsha Energy",
      description:
        "Strategic investment in renewable and conventional energy infrastructure to support industrial and national development.",
      points: [
        "Solar & renewable energy projects",
        "Industrial power solutions",
        "Energy infrastructure partnerships",
        "Long-term grid expansion support",
      ],
    },
    {
      title: "Dulsha Childhood Foundation",
      description:
        "A social impact initiative focused on education, healthcare and empowerment for underprivileged children.",
      points: [
        "Access to quality education",
        "Community healthcare initiatives",
        "Youth empowerment programs",
        "Structured CSR framework",
      ],
    },
  ];

  return (
    <section className="relative py-28 px-6 md:px-16 bg-[#0B0F19] text-white overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 w-[1000px] h-[1000px] bg-yellow-500/5 blur-[180px] -translate-x-1/2 -z-10"></div>

      {/* Header */}
      <div className="text-center max-w-4xl mx-auto mb-24">
        <h1 className="text-4xl md:text-6xl font-bold text-yellow-500 mb-6">
          Our Strategic Business Sectors
        </h1>

        <p className="text-gray-300 leading-relaxed text-lg">
          Dulsha Group SL operates across six high-impact industries,
          strategically positioned to drive sustainable growth,
          industrial development and long-term investor value in
          Sierra Leone and the West African region.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <div
            key={index}
            className="border border-gray-800 p-10 rounded-2xl hover:border-yellow-500 hover:shadow-[0_0_40px_rgba(234,179,8,0.08)] transition duration-500"
          >
            <h2 className="text-2xl md:text-3xl font-semibold text-yellow-500 mb-5">
              {service.title}
            </h2>

            <p className="text-gray-300 mb-8 leading-relaxed">
              {service.description}
            </p>

            <ul className="space-y-3 text-gray-400 text-sm">
              {service.points.map((point, i) => (
                <li key={i} className="flex items-start">
                  <span className="text-yellow-500 mr-3">•</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom Statement */}
      <div className="mt-28 text-center max-w-3xl mx-auto">
        <p className="text-gray-400 text-lg leading-relaxed">
          Through strategic diversification, responsible governance,
          and ESG-aligned operations, Dulsha Group SL is building a
          resilient multi-sector platform designed for long-term
          sustainability and investor confidence.
        </p>
      </div>

    </section>
  );
}
