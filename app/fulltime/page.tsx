export default function FullTime() {
  return (
    <main className="min-h-screen bg-black text-white px-6 md:px-20 py-20">

      <div className="mb-16">

        <p className="text-purple-400 uppercase tracking-[5px] mb-4">
          Full Time Experience
        </p>

        <h1 className="text-6xl md:text-8xl font-black leading-none mb-6">
          Full Time <br />

          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
            Work
          </span>
        </h1>

      </div>

      <div className="space-y-8 max-w-4xl">

        {/* Maritime */}
        <div className="bg-white/5 border border-white/10 rounded-[35px] p-8">

          <h2 className="text-4xl font-black mb-4">
            Maritime Business Academy
          </h2>

          <p className="text-gray-400 mb-6">
            Managed Instagram growth and paid advertising campaigns.
          </p>

          <div className="flex flex-wrap gap-3 mb-6">

            <div className="bg-black/40 border border-white/10 px-5 py-3 rounded-2xl text-sm">
              Instagram Handling
            </div>

            <div className="bg-black/40 border border-white/10 px-5 py-3 rounded-2xl text-sm">
              Paid Ads
            </div>

          </div>

          <a
            href="https://www.instagram.com/maritimebusinessacademy?igsh=MTdxdzluY3ZhdzQ4Ng=="
            target="_blank"
            className="bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-3 rounded-2xl inline-block"
          >
            View Instagram
          </a>

        </div>

        {/* RA Construction */}
        <div className="bg-white/5 border border-white/10 rounded-[35px] p-8">

          <h2 className="text-4xl font-black mb-4">
            RA Construction
          </h2>

          <p className="text-gray-400 mb-6">
            Managed Meta advertising campaigns and Instagram growth.
          </p>

          <div className="flex flex-wrap gap-3 mb-6">

            <div className="bg-black/40 border border-white/10 px-5 py-3 rounded-2xl text-sm">
              Meta Ads
            </div>

            <div className="bg-black/40 border border-white/10 px-5 py-3 rounded-2xl text-sm">
              ROI 4.9%
            </div>

          </div>

          <a
            href="https://www.instagram.com/raconstructionofficial?igsh=am4wZnk4bGtkcHRw"
            target="_blank"
            className="bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-3 rounded-2xl inline-block"
          >
            View Instagram
          </a>

        </div>

      </div>

    </main>
  );
}