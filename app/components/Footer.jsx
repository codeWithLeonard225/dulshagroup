export default function Footer() {
  return (
    <footer className="border-t border-gray-800 mt-1 px-10 py-10">
      <div className="grid md:grid-cols-3 gap-8 text-gray-400">
        <div>
          <h2 className="text-yellow-500 font-bold mb-4">
            DULSHA GROUP SL
          </h2>
          <p>
            A diversified enterprise focused on Mining, Recycling,
            Agriculture and Luxury Real Estate Development.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>Home</li>
            <li>About</li>
            <li>Services</li>
            <li>Gallery</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Contact</h3>
          <p>Freetown, Sierra Leone</p>
          <p>Email: info@dulshagroup.com</p>
          <p>Phone: +232 XXX XXXX</p>
        </div>
      </div>

      <p className="text-center text-gray-600 mt-10 text-sm">
        © {new Date().getFullYear()} Dulsha Group SL
      </p>
    </footer>
  );
}
