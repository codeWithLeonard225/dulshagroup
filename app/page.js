export default function Home() {
  return (
    <section className="relative h-screen w-full flex flex-col justify-center items-center text-center px-6 bg-[#0B0F19] text-white overflow-hidden">

      {/* Floating Particles */}
      <div className="particle w-6 h-6 top-[20%] left-[15%]"></div>
      <div className="particle w-8 h-8 top-[60%] left-[70%]" style={{ animationDelay: "2s" }}></div>
      <div className="particle w-4 h-4 top-[40%] left-[50%]" style={{ animationDelay: "4s" }}></div>
      <div className="particle w-10 h-10 top-[75%] left-[30%]" style={{ animationDelay: "1s" }}></div>
      <div className="particle w-5 h-5 top-[15%] left-[80%]" style={{ animationDelay: "3s" }}></div>

      {/* Soft Background Glow */}
      <div className="absolute top-0 left-1/2 w-[900px] h-[900px] bg-yellow-500/10 blur-[160px] -translate-x-1/2 -z-10"></div>

      {/* Content */}
     <div className="mb-4 inline-block px-3 py-1 border border-yellow-500/20 rounded-full bg-yellow-500/5">
           <span className="text-[10px] tracking-[0.4em] uppercase text-yellow-500 font-bold">
             Multisector Conglomerate
           </span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black max-w-6xl mx-auto leading-[0.9] tracking-tighter uppercase italic">
          Investing in <br />
          <span className="text-yellow-500">Sierra Leone's</span> Future
        </h1>
      <p className="mt-8 text-gray-400 max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed">
          Dulsha Group SL: A leader in Mining, Agriculture, Recycle, 
          Luxury Real Estate, <span className="text-white">Energy</span>, and the 
          <span className="text-white"> Dulsha Childhood Foundation</span>.
        </p>

      <div className="mt-10 flex flex-wrap justify-center gap-6">
        <a
          href="/services"
          className="bg-yellow-500 text-black px-8 py-3 font-semibold rounded-md hover:scale-105 transition-transform"
        >
          Explore Services
        </a>

        <a
          href="/contact"
          className="border border-yellow-500 px-8 py-3 font-semibold rounded-md hover:bg-yellow-500 hover:text-black transition"
        >
          Partner With Us
        </a>
      </div>
    </section>
  );
}
