export default function SaddleUpSwingWebsite() {
  return (
    <div className="min-h-screen bg-[#f6f1e7] text-[#2f241c]">

      {/* HEADER */}
      <header className="text-center py-16 border-b border-[#d8cdbd]">
        <h1 className="text-5xl font-bold tracking-wide">
          Saddle Up Swing
        </h1>

        <p className="mt-3 text-lg text-[#5d4b3d]">
          Lynden, WA
        </p>
      </header>

      {/* HERO */}
      <section className="text-center py-20 px-6">
        <p className="text-sm uppercase tracking-widest text-[#8b5e3c] mb-4">
          Country Swing Dancing
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mb-6 max-w-3xl mx-auto leading-tight">
          Swing on by for some country dancing — no experience needed.
        </h2>

        <p className="text-lg text-[#5d4b3d] max-w-2xl mx-auto">
          A welcoming space to learn, dance, and meet new people every Friday night.
        </p>
      </section>

      {/* SCHEDULE */}
      <section className="px-6 pb-20">
        <div className="max-w-3xl mx-auto">

          <h3 className="text-2xl font-bold mb-8 text-center">
            Friday Night Schedule
          </h3>

          <div className="space-y-4">

            <div className="border border-[#d8cdbd] rounded-2xl p-6 bg-white/40">
              <p className="font-semibold text-lg">7:00 PM</p>
              <p className="text-[#5d4b3d]">Beginner Lesson (all levels welcome)</p>
            </div>

            <div className="border border-[#d8cdbd] rounded-2xl p-6 bg-white/40">
              <p className="font-semibold text-lg">7:30 PM – 11:00 PM</p>
              <p className="text-[#5d4b3d]">Social Dancing</p>
            </div>

          </div>
        </div>
      </section>

      {/* INFO */}
      <section className="bg-[#efe7da] py-16 px-6 text-center">
        <h3 className="text-2xl font-bold mb-4">Good to Know</h3>

        <p className="max-w-2xl mx-auto text-[#5d4b3d] leading-relaxed">
          No partner needed. No experience required. Just show up ready to have fun.
          We rotate partners and keep things beginner-friendly all night.
        </p>
      </section>

      {/* CONTACT */}
      <section className="py-16 px-6 text-center">
        <h3 className="text-2xl font-bold mb-4">Contact</h3>

        <p className="text-[#5d4b3d]">
          Email: hello@saddleupswing.com
        </p>

        <p className="text-[#5d4b3d] mt-2">
          Instagram: @saddleupswing
        </p>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-8 text-sm text-[#7a6652] border-t border-[#d8cdbd]">
        Saddle Up Swing • Lynden, WA
      </footer>

    </div>
  )
}