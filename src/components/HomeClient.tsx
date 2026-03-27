'use client';

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  ArrowRight,
  BellRing,
  Ghost,
  Plus,
  Radar,
  Search,
  ShieldAlert,
  Skull,
  Sparkles,
} from "lucide-react";
import CemeteryScene from "@/components/CemeteryScene";
import AmbientAudio from "@/components/AmbientAudio";
import { DeadApi, LifeSupportApi } from "@/types";

type HomeClientProps = {
  deadApis: DeadApi[];
  lifeSupportApis: LifeSupportApi[];
};

const formatCause = (cause: string) => cause.replace(/_/g, " ").toLowerCase();

export default function HomeClient({
  deadApis,
  lifeSupportApis,
}: HomeClientProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [hoveredApi, setHoveredApi] = useState<DeadApi | null>(deadApis[0] ?? null);

  const deathCauses = useMemo(
    () => Array.from(new Set(deadApis.map((api) => api.deathCause))),
    [deadApis]
  );

  const filteredApis = useMemo(
    () =>
      deadApis.filter((api) => {
        const query = searchTerm.toLowerCase();
        const matchesSearch =
          api.name.toLowerCase().includes(query) ||
          api.companySlug.toLowerCase().includes(query) ||
          api.category.toLowerCase().includes(query);
        const matchesFilter = activeFilter ? api.deathCause === activeFilter : true;
        return matchesSearch && matchesFilter;
      }),
    [activeFilter, deadApis, searchTerm]
  );

  const highSeverityApis = useMemo(
    () => [...deadApis].sort((a, b) => b.severityScore - a.severityScore).slice(0, 3),
    [deadApis]
  );

  const totalImpactedApps = deadApis.reduce((sum, api) => sum + api.estimatedApps, 0);
  const mostFragileApi = [...lifeSupportApis].sort(
    (a, b) => a.healthScore - b.healthScore
  )[0];

  const heroApi = hoveredApi ?? filteredApis[0] ?? deadApis[0];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--site-bg)] text-[var(--site-fg)] selection:bg-[var(--accent)] selection:text-black">
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_top,_rgba(111,162,255,0.18),_transparent_34%),radial-gradient(circle_at_80%_20%,_rgba(255,63,94,0.18),_transparent_24%),linear-gradient(180deg,_#02030a_0%,_#05060e_42%,_#040404_100%)]" />
      <div className="noise-overlay pointer-events-none fixed inset-0 z-0 opacity-[0.16]" />
      <div className="pointer-events-none fixed inset-x-0 top-0 z-0 h-48 bg-[linear-gradient(180deg,rgba(7,11,23,0.92)_0%,rgba(7,11,23,0)_100%)]" />

      <AmbientAudio />

      <header className="fixed top-0 z-40 w-full border-b border-white/8 bg-[rgba(3,5,10,0.58)] backdrop-blur-xl">
        <div className="mx-auto flex h-20 w-full max-w-[1400px] items-center justify-between px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 shadow-[0_0_30px_rgba(120,168,255,0.12)]">
              <Skull className="h-5 w-5 text-zinc-200" />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.45em] text-zinc-500">
                API Cemetery
              </p>
              <p className="text-xs text-zinc-400">Memorial intelligence for broken integrations</p>
            </div>
          </motion.div>

          <nav className="hidden items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-zinc-400 md:flex">
            <Link href="/" className="rounded-full px-4 py-2 transition-colors hover:text-white">
              Graveyard
            </Link>
            <Link
              href="/submit"
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-zinc-200 transition-all hover:border-white/25 hover:bg-white/10 hover:text-white"
            >
              <Plus className="h-3 w-3" />
              Submit Death
            </Link>
          </nav>
        </div>
      </header>

      <main className="relative z-10 pb-24 pt-20">
        <section className="hero-frame relative min-h-[calc(100svh-5rem)] overflow-hidden">
          <div className="mx-auto grid min-h-[calc(100svh-5rem)] w-full max-w-[1500px] grid-cols-1 gap-10 px-5 pb-10 pt-12 sm:px-8 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:items-end lg:gap-8">
            <div className="relative z-20 flex max-w-md flex-col justify-between py-6 lg:min-h-[78svh]">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, ease: "easeOut" }}
                className="space-y-6"
              >
                <p className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.45em] text-zinc-500">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
                  Orbital memorial archive
                </p>

                <div className="space-y-4">
                  <h1 className="max-w-sm text-5xl font-black uppercase tracking-[-0.06em] text-white sm:text-6xl lg:text-7xl">
                    Track the APIs that died and the ones about to.
                  </h1>
                  <p className="max-w-md text-base leading-7 text-zinc-300 sm:text-lg">
                    API Cemetery is part memorial, part warning system. Explore the
                    casualties, inspect why they failed, and watch the platforms already
                    drifting toward the edge.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href={heroApi ? `/memorial/${heroApi.slug}` : "/"}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-xs font-black uppercase tracking-[0.24em] text-black transition-transform hover:-translate-y-0.5"
                  >
                    Explore Featured Memorial
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/submit"
                    className="inline-flex items-center gap-2 rounded-full border border-white/12 px-5 py-3 text-xs font-black uppercase tracking-[0.24em] text-zinc-100 transition-all hover:border-white/25 hover:bg-white/6"
                  >
                    Add A Fallen API
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="mt-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 text-sm lg:grid-cols-3"
              >
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.24em] text-zinc-500">
                    Memorials
                  </p>
                  <p className="mt-2 text-3xl font-black text-white">{deadApis.length}</p>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.24em] text-zinc-500">
                    Life Support
                  </p>
                  <p className="mt-2 text-3xl font-black text-white">{lifeSupportApis.length}</p>
                </div>
                <div className="col-span-2 lg:col-span-1">
                  <p className="text-[10px] font-black uppercase tracking-[0.24em] text-zinc-500">
                    Estimated Impact
                  </p>
                  <p className="mt-2 text-3xl font-black text-white">
                    {Intl.NumberFormat("en-US", { notation: "compact" }).format(
                      totalImpactedApps
                    )}
                  </p>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative z-10 flex items-end"
            >
              <div className="relative w-full overflow-hidden rounded-[2rem] border border-white/10 bg-black/35 shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
                <div className="pointer-events-none absolute inset-0 z-20 bg-[linear-gradient(180deg,rgba(4,7,14,0.08)_0%,rgba(4,7,14,0)_20%,rgba(4,7,14,0)_72%,rgba(4,7,14,0.56)_100%)]" />
                <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between p-5 sm:p-7">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.34em] text-[var(--accent)]">
                      Active Graveyard
                    </p>
                    <p className="mt-3 max-w-xs text-balance text-xl font-semibold text-white sm:text-2xl">
                      Orbit through API shutdowns and inspect the damage in real time.
                    </p>
                  </div>
                  <div className="hidden rounded-full border border-white/10 bg-black/35 px-4 py-2 text-[10px] font-black uppercase tracking-[0.28em] text-zinc-300 sm:block">
                    {filteredApis.length} visible memorials
                  </div>
                </div>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 grid gap-4 p-5 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] sm:p-7">
                  <div className="rounded-[1.5rem] border border-white/10 bg-[rgba(7,10,18,0.78)] p-4 shadow-[0_12px_40px_rgba(0,0,0,0.3)] backdrop-blur-xl">
                    <div className="mb-3 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.28em] text-zinc-400">
                      <Radar className="h-3.5 w-3.5 text-[var(--accent)]" />
                      Hover Intelligence
                    </div>
                    {heroApi ? (
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h2 className="text-xl font-black text-white sm:text-2xl">
                              {heroApi.name}
                            </h2>
                            <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.22em] text-zinc-400">
                              {heroApi.companySlug} • {heroApi.category.replace(/_/g, " ")}
                            </p>
                          </div>
                          <div className="rounded-full border border-red-500/35 bg-red-500/12 px-3 py-1 text-[10px] font-black uppercase tracking-[0.24em] text-red-200">
                            Severity {heroApi.severityScore}/10
                          </div>
                        </div>
                        <p className="max-w-2xl text-sm leading-6 text-zinc-300">
                          {heroApi.deathDescription}
                        </p>
                        <div className="flex flex-wrap gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-400">
                          <span>Born {heroApi.bornDate?.split("-")[0] ?? "Unknown"}</span>
                          <span>Died {heroApi.diedDate.split("-")[0]}</span>
                          <span>
                            {Intl.NumberFormat("en-US", { notation: "compact" }).format(
                              heroApi.estimatedApps
                            )}{" "}
                            apps affected
                          </span>
                        </div>
                      </div>
                    ) : null}
                  </div>

                  <div className="rounded-[1.5rem] border border-white/10 bg-[rgba(7,10,18,0.72)] p-4 shadow-[0_12px_40px_rgba(0,0,0,0.3)] backdrop-blur-xl">
                    <div className="mb-3 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.28em] text-zinc-400">
                      <BellRing className="h-3.5 w-3.5 text-[#79a7ff]" />
                      Why This Matters
                    </div>
                    <ul className="space-y-3 text-sm leading-6 text-zinc-300">
                      <li>See which API failures had the biggest blast radius.</li>
                      <li>Spot fragile platforms before your own product depends on them.</li>
                      <li>Share memorial pages that explain the shutdown with context.</li>
                    </ul>
                  </div>
                </div>

                <CemeteryScene deadApis={filteredApis} onHoverChange={setHoveredApi} />
              </div>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto mt-12 w-full max-w-[1400px] px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              className="space-y-5"
            >
              <p className="text-[10px] font-black uppercase tracking-[0.38em] text-zinc-500">
                Search The Archive
              </p>
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="relative w-full max-w-lg">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="text"
                    placeholder="Search by API, company, or category"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    className="w-full rounded-full border border-white/10 bg-white/6 py-4 pl-12 pr-4 text-sm text-white outline-none transition-all placeholder:text-zinc-500 focus:border-[var(--accent)]/60 focus:bg-white/8"
                  />
                </div>
                <p className="text-sm leading-7 text-zinc-400">
                  Search the archive, isolate a cause of death, then jump into the
                  memorial cards below.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setActiveFilter(null)}
                  className={`rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] transition-all ${
                    !activeFilter
                      ? "bg-[var(--accent)] text-black"
                      : "border border-white/10 bg-white/6 text-zinc-300 hover:border-white/20 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  All causes
                </button>
                {deathCauses.map((cause) => (
                  <button
                    key={cause}
                    onClick={() => setActiveFilter(cause)}
                    className={`rounded-full px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] transition-all ${
                      activeFilter === cause
                        ? "border border-red-400/50 bg-red-500/16 text-red-100"
                        : "border border-white/10 bg-white/6 text-zinc-300 hover:border-white/20 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {formatCause(cause)}
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              className="grid gap-5 sm:grid-cols-3"
            >
              {[
                {
                  label: "Most Fragile",
                  value: mostFragileApi?.name ?? "None",
                  detail: mostFragileApi
                    ? `${mostFragileApi.healthScore}% health`
                    : "No monitored APIs yet",
                  icon: ShieldAlert,
                },
                {
                  label: "Highest Impact",
                  value: highSeverityApis[0]?.name ?? "None",
                  detail: highSeverityApis[0]
                    ? `${highSeverityApis[0].estimatedApps.toLocaleString()} apps affected`
                    : "No data",
                  icon: Activity,
                },
                {
                  label: "Archive Signal",
                  value: `${filteredApis.length} visible`,
                  detail: "Live results from your search and filter state",
                  icon: Radar,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-[1.5rem] border border-white/10 bg-white/6 p-5 backdrop-blur-xl"
                >
                  <item.icon className="h-5 w-5 text-[var(--accent)]" />
                  <p className="mt-4 text-[10px] font-black uppercase tracking-[0.24em] text-zinc-500">
                    {item.label}
                  </p>
                  <p className="mt-2 text-xl font-black text-white">{item.value}</p>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">{item.detail}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="mx-auto mt-20 grid w-full max-w-[1400px] gap-16 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-8"
          >
            <div className="space-y-3">
              <p className="text-[10px] font-black uppercase tracking-[0.38em] text-zinc-500">
                Memorial Archive
              </p>
              <h2 className="max-w-xl text-4xl font-black tracking-[-0.05em] text-white">
                Each obituary explains what failed, why it failed, and how much damage it did.
              </h2>
            </div>

            <motion.div layout className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filteredApis.map((api) => (
                  <motion.div
                    key={api.slug}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.28 }}
                  >
                    <Link
                      href={`/memorial/${api.slug}`}
                      className="group flex h-full flex-col justify-between overflow-hidden rounded-[1.7rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,18,29,0.82),rgba(8,10,16,0.94))] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
                    >
                      <div className="space-y-6">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-[10px] font-black uppercase tracking-[0.26em] text-zinc-500">
                              {api.companySlug}
                            </p>
                            <h3 className="mt-2 text-2xl font-black text-white">{api.name}</h3>
                          </div>
                          <div className="rounded-full border border-white/10 p-2 transition-all group-hover:border-white/25 group-hover:bg-white/6">
                            <ArrowRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                          </div>
                        </div>

                        <p className="text-sm leading-6 text-zinc-400">{api.description}</p>

                        <div className="rounded-2xl border border-white/8 bg-black/18 p-4">
                          <p className="text-[10px] font-black uppercase tracking-[0.24em] text-[var(--accent)]">
                            Epitaph
                          </p>
                          <p className="mt-2 text-base italic text-zinc-100">&quot;{api.epitaph}&quot;</p>
                        </div>
                      </div>

                      <div className="mt-8 flex items-center justify-between border-t border-white/8 pt-5 text-[10px] font-black uppercase tracking-[0.22em] text-zinc-500">
                        <span>Died {api.diedDate.split("-")[0]}</span>
                        <span className="text-red-200">Severity {api.severityScore}/10</span>
                      </div>
                    </Link>
                  </motion.div>
                ))}

                {filteredApis.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="col-span-full rounded-[1.8rem] border border-dashed border-white/12 bg-white/4 px-6 py-16 text-center"
                  >
                    <Ghost className="mx-auto h-10 w-10 text-zinc-600" />
                    <p className="mt-4 text-sm font-bold uppercase tracking-[0.24em] text-zinc-500">
                      No matching souls found
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </motion.div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-8"
          >
            <div className="space-y-3">
              <p className="text-[10px] font-black uppercase tracking-[0.38em] text-zinc-500">
                Life Support Ward
              </p>
              <h2 className="text-4xl font-black tracking-[-0.05em] text-white">
                Watch the APIs that have not died yet, but already look unstable.
              </h2>
            </div>

            <div className="space-y-4">
              {lifeSupportApis.map((api, index) => (
                <motion.div
                  key={api.slug}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                  viewport={{ once: true }}
                  className="rounded-[1.7rem] border border-white/10 bg-[linear-gradient(180deg,rgba(13,18,30,0.88),rgba(8,9,13,0.94))] p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.24em] text-zinc-500">
                        {api.companySlug}
                      </p>
                      <h3 className="mt-2 text-2xl font-black text-white">{api.name}</h3>
                    </div>
                    <div className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-amber-100">
                      {api.healthScore}% health
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-zinc-400">{api.currentStatus}</p>

                  <div className="mt-5 space-y-2">
                    <div className="h-2 overflow-hidden rounded-full bg-white/8">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${api.healthScore}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 + index * 0.1 }}
                        className={`h-full rounded-full ${
                          api.healthScore <= 40
                            ? "bg-[linear-gradient(90deg,#ff5d73,#ffaf5d)]"
                            : "bg-[linear-gradient(90deg,#79a7ff,#8ef3d6)]"
                        }`}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">
                      <span>Deprecation signal</span>
                      <span>{api.deprecationDate?.split("-")[0] ?? "Unknown"}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="rounded-[1.8rem] border border-white/10 bg-white/5 p-6">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">
                Built For The Long Run
              </p>
              <ul className="mt-4 space-y-4 text-sm leading-6 text-zinc-300">
                <li>Turns API shutdowns into a memorable, shareable reference point.</li>
                <li>Gives developers a fast signal on blast radius and likely replacements.</li>
                <li>Creates a durable archive people can revisit whenever a platform changes policy.</li>
              </ul>
            </div>
          </motion.aside>
        </section>
      </main>

      <footer className="relative z-10 mt-10 border-t border-white/8 px-5 py-12 sm:px-8">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-6 text-center sm:text-left lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.38em] text-zinc-500">
              API Cemetery
            </p>
            <p className="mt-3 max-w-md text-sm leading-6 text-zinc-400">
              A memorial archive for discontinued APIs and an early warning surface for
              the ones entering decline.
            </p>
          </div>
          <p className="text-[10px] font-black uppercase tracking-[0.32em] text-zinc-600">
            2026 • gone, monitored, remembered
          </p>
        </div>
      </footer>
    </div>
  );
}
