// app/gallery/page.jsx
export default function Gallery() {
  return (
    <section className="py-24 px-10">
      <h1 className="text-4xl font-bold text-yellow-500 text-center mb-12">
        Project Gallery
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {[1,2,3,4,5,6].map((item) => (
          <div
            key={item}
            className="h-60 bg-gray-800 rounded-lg"
          ></div>
        ))}
      </div>
    </section>
  );
}
