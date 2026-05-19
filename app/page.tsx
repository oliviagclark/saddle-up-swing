export default function SaddleUpSwingWebsite() {
  return (
    <div className="min-h-screen bg-[#f6f1e7] text-[#2f241c] font-sans">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#d8cdbd] bg-[#f6f1e7]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-bold tracking-[0.2em] uppercase">
              Saddle Up Swing
            </h1>
            <p className="text-xs tracking-[0.3em] uppercase text-[#7a6652]">
              Country Swing Dance
            </p>
          </div>

          <nav className="hidden gap-8 text-sm uppercase tracking-widest md:flex">
            <a href="#home" className="hover:text-[#8b5e3c] transition">
              Home
            </a>
            <a href="#schedule" className="hover:text-[#8b5e3c] transition">
              Schedule
            </a>
            <a href="#faq" className="hover:text-[#8b5e3c] transition">
              FAQ
            </a>
            <a href="#contact" className="hover:text-[#8b5e3c] transition">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="relative overflow-hidden border-b border-[#d8cdbd]"
      >
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center" />

        <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#8b5e3c]">
              Western Swing Dance Community
            </p>

            <h2 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">
              Learn. Dance. <br /> Saddle Up.
            </h2>

            <p className="mb-8 max-w-lg text-lg leading-relaxed text-[#5d4b3d]">
              Beginner-friendly country swing lessons, social dance nights,
              and a welcoming western dance community.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#schedule"
                className="rounded-2xl bg-[#3e2d20] px-6 py-3 text-sm uppercase tracking-widest text-[#f6f1e7] shadow-lg transition hover:translate-y-[-2px]"
              >
                View Schedule
              </a>

              <a
                href="#contact"
                className="rounded-2xl border border-[#3e2d20] px-6 py-3 text-sm uppercase tracking-widest transition hover:bg-[#3e2d20] hover:text-[#f6f1e7]"
              >
                Contact Us
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-[#d8cdbd] bg-white/40 p-4 shadow-2xl backdrop-blur-sm">
            <img
              src="https://images.unsplash.com/photo-1515169067868-5387ec356754?q=80&w=1974&auto=format&fit=crop"
              alt="Country swing dancers"
              className="h-[500px] w-full rounded-[1.5rem] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Schedule */}
      <section id="schedule" className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-[#8b5e3c]">
            Weekly Schedule
          </p>

          <h3 className="text-4xl font-bold">Dance With Us</h3>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'Beginner Swing',
              day: 'Mondays',
              time: '7:00 PM',
              details: 'Perfect for first-timers and new dancers.',
            },
            {
              title: 'Social Dance Night',
              day: 'Fridays',
              time: '8:00 PM',
              details: 'Open dancing, music, and community.',
            },
            {
              title: 'Private Lessons',
              day: 'By Appointment',
              time: 'Flexible',
              details: 'One-on-one coaching for all skill levels.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-[2rem] border border-[#d8cdbd] bg-white/50 p-8 shadow-sm backdrop-blur"
            >
              <p className="mb-3 text-sm uppercase tracking-[0.25em] text-[#8b5e3c]">
                {item.day}
              </p>

              <h4 className="mb-4 text-2xl font-semibold">{item.title}</h4>

              <p className="mb-6 text-lg font-medium">{item.time}</p>

              <p className="leading-relaxed text-[#5d4b3d]">{item.details}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="border-y border-[#d8cdbd] bg-[#efe7da]"
      >
        <div className="mx-auto max-w-4xl px-6 py-24">
          <div className="mb-14 text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.35em] text-[#8b5e3c]">
              Info & FAQ
            </p>

            <h3 className="text-4xl font-bold">Questions?</h3>
          </div>

          <div className="space-y-6">
            {[
              {
                q: 'Do I need a partner?',
                a: 'Nope! Most people come solo and rotate partners throughout class.',
              },
              {
                q: 'Are beginners welcome?',
                a: 'Absolutely. Beginner lessons are designed for people with zero experience.',
              },
              {
                q: 'What should I wear?',
                a: 'Comfortable clothes and shoes you can move in. Boots are welcome but not required.',
              },
              {
                q: 'What ages can attend?',
                a: 'Our classes are primarily geared toward teens and adults, depending on the event.',
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="rounded-[1.5rem] border border-[#d8cdbd] bg-[#f6f1e7] p-6"
              >
                <h4 className="mb-3 text-xl font-semibold">{faq.q}</h4>
                <p className="leading-relaxed text-[#5d4b3d]">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-4xl px-6 py-24">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-[#8b5e3c]">
            Contact
          </p>

          <h3 className="text-4xl font-bold">Get In Touch</h3>
        </div>

        <div className="rounded-[2rem] border border-[#d8cdbd] bg-white/50 p-10 shadow-sm">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h4 className="mb-4 text-2xl font-semibold">
                Saddle Up Swing
              </h4>

              <p className="mb-4 leading-relaxed text-[#5d4b3d]">
                Follow along for dance nights, lessons, and western swing
                community events.
              </p>

              <div className="space-y-2 text-[#5d4b3d]">
                <p>Instagram: @saddleupswing</p>
                <p>Email: hello@saddleupswing.com</p>
                <p>Location: Your City Here</p>
              </div>
            </div>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Name"
                className="w-full rounded-xl border border-[#cdbca7] bg-[#fdfaf5] px-4 py-3 outline-none transition focus:border-[#8b5e3c]"
              />

              <input
                type="email"
                placeholder="Email"
                className="w-full rounded-xl border border-[#cdbca7] bg-[#fdfaf5] px-4 py-3 outline-none transition focus:border-[#8b5e3c]"
              />

              <textarea
                placeholder="Message"
                rows={5}
                className="w-full rounded-xl border border-[#cdbca7] bg-[#fdfaf5] px-4 py-3 outline-none transition focus:border-[#8b5e3c]"
              />

              <button
                type="submit"
                className="rounded-2xl bg-[#3e2d20] px-6 py-3 text-sm uppercase tracking-widest text-[#f6f1e7] transition hover:translate-y-[-2px]"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#d8cdbd] px-6 py-8 text-center text-sm uppercase tracking-[0.25em] text-[#7a6652]">
        Saddle Up Swing • Country Swing Dance Community
      </footer>
    </div>
  )
}
