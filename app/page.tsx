export default function Portfolio() {
  return (
    <main className="min-h-screen bg-black text-white px-6 md:px-20 py-16 overflow-hidden">

      {/* Hero Section */}
      <section className="flex flex-col justify-center min-h-[90vh] relative">

        {/* Background Glow */}
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-purple-500/20 blur-[120px] rounded-full"></div>

        <p className="text-purple-400 uppercase tracking-[5px] mb-4">
          Instagram Manager & Ad Specialist
        </p>

        <h1 className="text-6xl md:text-8xl font-black leading-none mb-6">
          Aaryan <br />

          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
            Ramola
          </span>
        </h1>

        <p className="text-gray-400 text-lg max-w-2xl leading-relaxed mb-10">
          I’m Aaryan Ramola, a Social Media Manager and Paid Advertising Specialist
          with 3 years of experience in Instagram handling, Meta ads,
          audience growth, lead generation, and brand scaling strategies.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-5">

          {/* See Work */}
          <div className="relative">

            <details className="group">

              <summary className="list-none cursor-pointer bg-gradient-to-r from-purple-600 to-pink-500 px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition duration-300 shadow-2xl shadow-purple-500/30">
                See Work
              </summary>

              {/* Dropdown */}
              <div className="mt-4 bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden w-[260px] shadow-2xl">

                {/* Full Time */}
                <a
                  href="/fulltime"
                  className="block px-6 py-5 hover:bg-white/5 transition"
                >
                  Full Time
                </a>

                {/* Divider */}
                <div className="h-[1px] bg-white/10"></div>

                {/* Freelancing */}
                <a
                  href="/freelancing"
                  className="block px-6 py-5 hover:bg-white/5 transition"
                >
                  Freelancing
                </a>

                {/* Divider */}
                <div className="h-[1px] bg-white/10"></div>

                {/* Personal Page */}
                <a
                  href="/personal"
                  className="block px-6 py-5 hover:bg-white/5 transition"
                >
                  Personal Page
                </a>

              </div>

            </details>

          </div>

        </div>

      </section>

      {/* About */}
      <section className="py-20 border-t border-white/10">

        <h2 className="text-5xl font-black mb-12">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Experience */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-8 hover:border-purple-500 transition">

            <h3 className="text-3xl font-bold mb-6 text-purple-400">
              Experience
            </h3>

            <p className="text-gray-400 leading-relaxed text-lg">
              3 Years of experience in social media management,
              Instagram growth strategies, paid advertising,
              content planning, audience engagement, and brand scaling.
            </p>

          </div>

          {/* Work */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-8 hover:border-pink-500 transition">

            <h3 className="text-3xl font-bold mb-6 text-pink-400">
              Work Experience
            </h3>

            <p className="text-gray-400 leading-relaxed text-lg">
              Worked with brands, creators, businesses,
              and startups in both Full-Time and Freelancing roles.
            </p>

          </div>

        </div>

      </section>

      {/* Services */}
      <section className="py-20">

        <h2 className="text-5xl font-black mb-12">
          Services
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {/* Service 1 */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-8 hover:border-purple-500 hover:-translate-y-2 transition duration-300">

            <div className="text-5xl mb-6">
              📱
            </div>

            <h3 className="text-2xl font-bold mb-4">
              Instagram Management
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Daily posting, audience engagement,
              content planning and profile optimization.
            </p>

          </div>

          {/* Service 2 */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-8 hover:border-pink-500 hover:-translate-y-2 transition duration-300">

            <div className="text-5xl mb-6">
              🎯
            </div>

            <h3 className="text-2xl font-bold mb-4">
              Paid Advertising
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Meta ads, Instagram ads, lead generation campaigns
              and conversion-focused strategies.
            </p>

          </div>

          {/* Service 3 */}
          <div className="bg-white/5 border border-white/10 rounded-[30px] p-8 hover:border-purple-500 hover:-translate-y-2 transition duration-300">

            <div className="text-5xl mb-6">
              🚀
            </div>

            <h3 className="text-2xl font-bold mb-4">
              Brand Growth
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Helping brands scale online with
              creative content and audience targeting.
            </p>

          </div>

        </div>

      </section>

      {/* Contact */}
      <section className="py-20 border-t border-white/10">

        <h2 className="text-5xl font-black mb-6">
          Contact
        </h2>

        <p className="text-gray-400 text-lg mb-10">
          Let’s work together and grow your brand online.
        </p>

        <div className="flex flex-wrap gap-5">

          {/* Call */}
          <a
            href="tel:+917818081481"
            className="bg-gradient-to-r from-purple-600 to-pink-500 px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition"
          >
            Call: +91 7818081481
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/917818081481"
            target="_blank"
            className="border border-green-500/20 hover:border-green-500 hover:bg-green-500/10 px-8 py-4 rounded-2xl font-semibold transition"
          >
            WhatsApp
          </a>

          {/* Email */}
          <a
            href="mailto:aaryanramola.2000@gmail.com"
            className="border border-white/10 hover:border-purple-500 hover:bg-purple-500/10 px-8 py-4 rounded-2xl font-semibold transition"
          >
            Email
          </a>

        </div>

      </section>

    </main>
  );
}