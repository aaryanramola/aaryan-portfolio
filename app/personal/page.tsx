export default function PersonalPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 md:px-20 py-20 overflow-hidden">

      {/* Heading */}
      <div className="mb-16">

        <p className="text-purple-400 uppercase tracking-[5px] mb-4">
          Personal Page
        </p>

        <h1 className="text-6xl md:text-8xl font-black leading-none mb-6">
          Soul <br />

          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
            Vibezz
          </span>
        </h1>

        <p className="text-gray-400 text-lg max-w-2xl">
          Personal creative page showcasing lifestyle,
          content creation and digital presence.
        </p>

      </div>

      {/* Profile Card */}
      <div className="bg-white/5 border border-white/10 rounded-[35px] p-8 hover:border-purple-500 transition duration-300 max-w-4xl">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

          <div>

            <p className="text-pink-400 uppercase tracking-[4px] text-sm mb-3">
              Personal Brand
            </p>

            <h2 className="text-4xl font-black mb-4">
              _.soul.vibezz
            </h2>

            <p className="text-gray-400 leading-relaxed text-lg mb-6">
              A personal Instagram page focused on creativity,
              lifestyle content and visual storytelling.
            </p>

            <div className="flex flex-wrap gap-3">

  <div className="bg-black/40 border border-white/10 px-5 py-3 rounded-2xl text-sm">
    Instagram Growth
  </div>

  <div className="bg-black/40 border border-white/10 px-5 py-3 rounded-2xl text-sm">
    Creative Content
  </div>

  <div className="bg-black/40 border border-white/10 px-5 py-3 rounded-2xl text-sm">
    Audience Engagement
  </div>

</div>git branch -M main

          </div>

          {/* Instagram Button */}
          <a
            href="https://www.instagram.com/_.soul.vibezz?igsh=Zjh4bWdheGJnanh3"
            target="_blank"
            className="bg-gradient-to-r from-purple-600 to-pink-500 px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition duration-300 text-center"
          >
            View Instagram
          </a>

        </div>

      </div>

    </main>
  );
}