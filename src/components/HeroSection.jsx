export default function HeroSection() {
  return (
    <section
      className="relative h-screen w-full bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1587392568439-5d647cbaf6ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBidWlsZGluZyUyMHNreWxpbmV8ZW58MXx8fHwxNzU2NjQ0ODc3fDA&ixlib=rb-4.1.0&q=80&w=1080')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center text-center px-4">
        <div className="max-w-4xl">
          <span className="inline-block mb-4 rounded-full bg-green-700/90 px-4 py-1 text-sm text-white">
            Abundance Real Estate Portfolio
          </span>

          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            Creating Abundance Through{' '}
            <span className="text-yellow-400">Strategic Real Estate</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-gray-200">
            Professional property portfolio management powered by innovative
            technology. Streamlined tenant management and analytics for optimal
            investment performance.
          </p>

          <div className="mt-8">
            <button className="rounded-lg bg-green-700 px-8 py-3 text-white font-semibold hover:bg-green-800 transition">
              Explore Portfolio
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
