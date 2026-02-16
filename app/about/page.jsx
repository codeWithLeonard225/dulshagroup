export default function About() {
  return (
    <section className="bg-[#0B0F19] text-white py-24 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">

        {/* Page Header */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-yellow-500 mb-6">
            About Dulsha Group SL
          </h1>

          <p className="text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
            Dulsha Group SL is a diversified investment and development
            company headquartered in Freetown, Sierra Leone. The Group
            operates across strategic sectors including mining,
            agriculture, recycling, energy, real estate, and social impact
            initiatives — positioning itself as a long-term driver of
            sustainable economic transformation.
          </p>
        </div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div className="border border-gray-800 p-8 rounded-xl hover:border-yellow-500 transition">
            <h2 className="text-2xl font-semibold text-yellow-500 mb-4">
              Our Vision
            </h2>
            <p className="text-gray-300 leading-relaxed">
              To become a leading multi-sector investment group in West
              Africa, recognized for responsible resource management,
              infrastructure development, and long-term wealth creation.
            </p>
          </div>

          <div className="border border-gray-800 p-8 rounded-xl hover:border-yellow-500 transition">
            <h2 className="text-2xl font-semibold text-yellow-500 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-300 leading-relaxed">
              To strategically invest in high-impact industries,
              responsibly harness natural resources, and develop
              sustainable infrastructure that contributes to national
              growth and investor value.
            </p>
          </div>
        </div>

        {/* Strategic Objectives */}
        <div className="mb-20">
          <h2 className="text-3xl font-semibold text-yellow-500 mb-8">
            Strategic Objectives
          </h2>

          <ul className="grid md:grid-cols-2 gap-6 text-gray-300">
            <li className="border border-gray-800 p-6 rounded-lg">
              Diversify revenue streams across multiple high-growth sectors.
            </li>
            <li className="border border-gray-800 p-6 rounded-lg">
              Promote responsible and compliant resource extraction.
            </li>
            <li className="border border-gray-800 p-6 rounded-lg">
              Strengthen local supply chains and import substitution.
            </li>
            <li className="border border-gray-800 p-6 rounded-lg">
              Expand export capacity and regional trade partnerships.
            </li>
            <li className="border border-gray-800 p-6 rounded-lg">
              Integrate ESG (Environmental, Social, Governance) standards
              across all subsidiaries.
            </li>
            <li className="border border-gray-800 p-6 rounded-lg">
              Deliver long-term returns for investors and stakeholders.
            </li>
          </ul>
        </div>

        {/* Governance & Compliance */}
        <div className="mb-20">
          <h2 className="text-3xl font-semibold text-yellow-500 mb-6">
            Governance & Compliance
          </h2>

          <p className="text-gray-300 leading-relaxed max-w-4xl">
            Dulsha Group SL operates under a structured governance
            framework designed to ensure transparency, accountability,
            regulatory compliance, and responsible corporate conduct.
            The Group is committed to aligning its operations with
            internationally recognized best practices in environmental
            stewardship, operational integrity, and stakeholder
            engagement.
          </p>
        </div>

        {/* Corporate Structure */}
        <div>
          <h2 className="text-3xl font-semibold text-yellow-500 mb-6">
            Corporate Structure
          </h2>

          <p className="text-gray-300 leading-relaxed max-w-4xl mb-6">
            The Group operates through specialized subsidiaries,
            each focused on a core sector:
          </p>

          <ul className="grid md:grid-cols-2 gap-4 text-gray-300">
            <li className="border border-gray-800 p-4 rounded-lg">
              Dulsha Mining & Minerals
            </li>
            <li className="border border-gray-800 p-4 rounded-lg">
              Dulsha Recycle
            </li>
            <li className="border border-gray-800 p-4 rounded-lg">
              Dulsha Luxury Homes SL
            </li>
            <li className="border border-gray-800 p-4 rounded-lg">
              Dulsha Agriculture
            </li>
            <li className="border border-gray-800 p-4 rounded-lg">
              Dulsha Energy
            </li>
            <li className="border border-gray-800 p-4 rounded-lg">
              Dulsha Childhood Foundation
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
}
