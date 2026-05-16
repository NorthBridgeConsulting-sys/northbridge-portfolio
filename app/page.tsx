export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B0F14] text-white">
      
      {/* NAVBAR */}
      <nav className="w-full border-b border-white/10 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              North Bridge Consulting
            </h1>
          </div>

          <div className="hidden gap-8 text-sm text-gray-300 md:flex">
            <a href="#" className="transition hover:text-cyan-400">
              Services
            </a>

            <a href="#" className="transition hover:text-cyan-400">
              Projects
            </a>

            <a href="#" className="transition hover:text-cyan-400">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 md:grid-cols-2 md:items-center">
          
          {/* LEFT */}
          <div>
            <div className="mb-6 inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
              Automation & Infrastructure Solutions
            </div>

            <h1 className="mb-6 text-5xl font-bold leading-tight md:text-7xl">
              Modern Systems
              <span className="block text-cyan-400">
                Built For Business
              </span>
            </h1>

            <p className="mb-8 max-w-xl text-lg leading-8 text-gray-400">
              Smart booking systems, workflow automation, infrastructure
              management and scalable digital solutions for modern businesses.
            </p>

            <div className="flex flex-wrap gap-4">
              
              <button className="rounded-xl bg-cyan-400 px-6 py-3 font-medium text-black transition hover:bg-cyan-300">
                View Projects
              </button>

              <button className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-medium transition hover:border-cyan-400/30 hover:bg-cyan-400/10">
                Book Consultation
              </button>
            </div>
          </div>

          {/* RIGHT DASHBOARD MOCKUP */}
          <div className="relative">
            
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              
              {/* TOP BAR */}
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">
                    StudioFlow Dashboard
                  </h3>

                  <p className="text-sm text-gray-400">
                    Operational Overview
                  </p>
                </div>

                <div className="rounded-full bg-cyan-400/20 px-3 py-1 text-xs text-cyan-300">
                  LIVE
                </div>
              </div>

              {/* STATS */}
              <div className="mb-6 grid grid-cols-2 gap-4">
                
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="mb-2 text-sm text-gray-400">
                    Active Bookings
                  </p>

                  <h2 className="text-3xl font-bold">
                    128
                  </h2>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="mb-2 text-sm text-gray-400">
                    Automation Tasks
                  </p>

                  <h2 className="text-3xl font-bold text-cyan-400">
                    94%
                  </h2>
                </div>
              </div>

              {/* FAKE CHART */}
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                
                <div className="mb-4 flex items-end gap-3 h-40">
                  
                  <div className="h-20 w-full rounded-t-xl bg-cyan-400/30" />
                  <div className="h-28 w-full rounded-t-xl bg-cyan-400/40" />
                  <div className="h-16 w-full rounded-t-xl bg-cyan-400/20" />
                  <div className="h-36 w-full rounded-t-xl bg-cyan-400/60" />
                  <div className="h-24 w-full rounded-t-xl bg-cyan-400/40" />
                  <div className="h-32 w-full rounded-t-xl bg-cyan-400/50" />
                </div>

                <p className="text-sm text-gray-400">
                  Weekly Operational Performance
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        
        <div className="mb-14">
          <h2 className="mb-4 text-4xl font-bold">
            Core Services
          </h2>

          <p className="max-w-2xl text-gray-400">
            Modern infrastructure and automation systems designed to improve
            operational efficiency and scalability.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          
          {/* CARD */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-cyan-400/20 hover:bg-cyan-400/5">
            <h3 className="mb-3 text-2xl font-semibold">
              Smart Booking Systems
            </h3>

            <p className="text-gray-400">
              Intelligent scheduling platforms with automation and operational
              workflows.
            </p>
          </div>

          {/* CARD */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-cyan-400/20 hover:bg-cyan-400/5">
            <h3 className="mb-3 text-2xl font-semibold">
              Workflow Automation
            </h3>

            <p className="text-gray-400">
              Automation systems for repetitive tasks, approvals and internal
              operations.
            </p>
          </div>

          {/* CARD */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-cyan-400/20 hover:bg-cyan-400/5">
            <h3 className="mb-3 text-2xl font-semibold">
              Communication Automation
            </h3>

            <p className="text-gray-400">
              Telegram, Discord and WhatsApp business workflow integrations.
            </p>
          </div>
        </div>
      </section>

    </main>
  );
}