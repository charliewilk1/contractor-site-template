import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Clock, Award, MapPin, CheckCircle2, Phone, Wrench, Hammer, Flame, Droplets } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { EmergencyBanner } from "@/components/site/EmergencyBanner";
import { InlineChat } from "@/components/site/InlineChat";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import heroImg from "@/assets/hero-excavation.jpg";
import waterMain from "@/assets/service-watermain.jpg";
import sewerImg from "@/assets/service-sewer.jpg";
import hydrantImg from "@/assets/service-hydrant.jpg";
import plumbingImg from "@/assets/service-plumbing.jpg";
import nycImg from "@/assets/nyc-streets.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Smiley's Waterworks — NYC Water Main, Sewer & Plumbing Contractor" },
      {
        name: "description",
        content:
          "Licensed NYC water main, sewer, fire hydrant, and plumbing contractor. 24/7 emergency response across all five boroughs. 17+ years of underground utility expertise.",
      },
      { property: "og:title", content: "Smiley's Waterworks — NYC Underground Utility Contractor" },
      { property: "og:description", content: "Water main, sewer, and plumbing experts serving NYC since day one. 24/7 emergency response." },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: HomePage,
});

const services = [
  { icon: Droplets, title: "Water Main", desc: "Installation, repair, and replacement of municipal water service lines.", img: waterMain, href: "/services" },
  { icon: Wrench, title: "Sewer Construction", desc: "Sanitary and storm sewer installation, excavation, and tie-ins.", img: sewerImg, href: "/services" },
  { icon: Flame, title: "Fire Hydrants", desc: "DEP-compliant hydrant installation, relocation, and maintenance.", img: hydrantImg, href: "/services" },
  { icon: Hammer, title: "Interior Plumbing", desc: "Full-service plumbing installations for residential and commercial.", img: plumbingImg, href: "/services" },
] as const;

function HomePage() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[var(--navy-deep)] text-white">
        <img
          src={heroImg}
          alt="NYC water main installation at dusk"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative container-x mx-auto max-w-7xl pb-24 pt-20 lg:pb-36 lg:pt-32">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-white/80 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--ember)]" />
              Serving All Five Boroughs · 24/7
            </span>
            <h1 className="mt-6 text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl">
              NYC&rsquo;s underground utility experts.
              <span className="block text-white/65">Done right the first time.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-pretty text-base leading-relaxed text-white/75 lg:text-lg">
              From municipal water mains and sewer construction to fire hydrants
              and full-service plumbing &mdash; Smiley&rsquo;s Waterworks delivers
              the experience, equipment, and craftsmanship that critical
              infrastructure demands.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button asChild variant="ember" size="xl">
                <Link to="/contact">
                  Request a Quote <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <a
                href="tel:+17184741293"
                className="inline-flex items-center gap-3 rounded-md border border-white/25 bg-white/5 px-6 py-4 text-base font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-[var(--ember)]" />
                (718) 474-1293
              </a>
            </div>
          </div>

          {/* Trust strip */}
          <div className="mt-20 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/10 pt-10 sm:grid-cols-4 lg:mt-28">
            {[
              { k: "Licensed", v: "& Insured" },
              { k: "24/7", v: "Emergency Response" },
              { k: "5", v: "NYC Boroughs Served" },
              { k: "DEP", v: "Approved Contractor" },
            ].map((s) => (
              <div key={s.k}>
                <div className="font-display text-3xl font-bold text-white lg:text-4xl">{s.k}</div>
                <div className="mt-1 text-xs uppercase tracking-[0.18em] text-white/55">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <InlineChat />

      {/* SERVICES */}
      <section className="py-24 lg:py-32">
        <div className="container-x mx-auto max-w-7xl">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--ember)]">
                What we do
              </span>
              <h2 className="mt-4 text-balance font-display text-3xl font-bold tracking-tight lg:text-5xl">
                Built for serious infrastructure work.
              </h2>
              <p className="mt-5 text-pretty text-base text-muted-foreground lg:text-lg">
                Underground utilities, municipal compliance, and interior
                plumbing &mdash; handled by a single accountable contractor with
                decades of NYC experience.
              </p>
            </div>
            <Button asChild variant="navy" size="lg">
              <Link to="/services">
                All Services <ArrowRight />
              </Link>
            </Button>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <Link
                key={s.title}
                to={s.href}
                className="group relative overflow-hidden rounded-xl bg-card shadow-card transition-all hover:-translate-y-1 hover:shadow-elevated"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy-deep)]/80 via-transparent to-transparent" />
                  <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-md bg-white/95 text-[var(--navy)] backdrop-blur">
                    <s.icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--navy)] transition-all group-hover:gap-2.5">
                    Learn more <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="border-y border-border bg-secondary/40 py-24 lg:py-32">
        <div className="container-x mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div className="relative">
            <img
              src={nycImg}
              alt="NYC neighborhood streets"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-xl object-cover shadow-elevated"
            />
            <div className="absolute -bottom-6 -right-6 hidden rounded-xl bg-[var(--navy)] p-6 text-white shadow-elevated sm:block">
              <div className="font-display text-4xl font-bold">17<span className="text-[var(--ember)]">+</span></div>
              <div className="mt-1 text-xs uppercase tracking-[0.18em] text-white/60">
                Years of NYC<br />Expertise
              </div>
            </div>
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--ember)]">
              Why Smiley&rsquo;s
            </span>
            <h2 className="mt-4 text-balance font-display text-3xl font-bold tracking-tight lg:text-5xl">
              Experience NYC contractors and property owners trust.
            </h2>
            <p className="mt-5 text-pretty text-muted-foreground lg:text-lg">
              We&rsquo;re a family-run NYC contractor that&rsquo;s spent decades
              under the streets of this city. We know the codes, the agencies,
              the soil, and the stakes &mdash; and we show up with the right
              crew and equipment, every time.
            </p>

            <ul className="mt-8 space-y-4">
              {[
                { icon: ShieldCheck, t: "Licensed, Insured & Bonded", d: "Full DEP compliance and proper permitting on every job." },
                { icon: Clock, t: "24/7 Emergency Response", d: "Rapid mobilization for breaks, backups, and shutdowns." },
                { icon: Award, t: "Finest Materials, Skilled Crews", d: "Ductile iron, copper, and proven assemblies — no shortcuts." },
                { icon: MapPin, t: "All Five Boroughs", d: "Manhattan, Brooklyn, Queens, the Bronx, and Staten Island." },
              ].map((f) => (
                <li key={f.t} className="flex gap-4">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[var(--navy)] text-white">
                    <f.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-display font-semibold">{f.t}</div>
                    <div className="text-sm text-muted-foreground">{f.d}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24 lg:py-32">
        <div className="container-x mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--ember)]">
              Our process
            </span>
            <h2 className="mt-4 text-balance font-display text-3xl font-bold tracking-tight lg:text-5xl">
              A clear path from first call to final inspection.
            </h2>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", t: "Site Assessment", d: "Free on-site evaluation, scope review, and accurate written estimate." },
              { n: "02", t: "Permits & Planning", d: "We handle DEP, DOT, and agency coordination start to finish." },
              { n: "03", t: "Excavation & Install", d: "Skilled crews, proper safety, and quality assemblies built to last." },
              { n: "04", t: "Restoration & Sign-Off", d: "Backfill, restoration, inspection, and clear documentation." },
            ].map((p) => (
              <div key={p.n} className="bg-background p-8 lg:p-10">
                <div className="font-display text-sm font-bold text-[var(--ember)]">{p.n}</div>
                <div className="mt-3 font-display text-xl font-bold">{p.t}</div>
                <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="bg-secondary/40 py-24 lg:py-28">
        <div className="container-x mx-auto max-w-4xl text-center">
          <svg viewBox="0 0 24 24" className="mx-auto h-10 w-10 text-[var(--ember)]" fill="currentColor">
            <path d="M9 7H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2H4v2h1a4 4 0 0 0 4-4V7Zm12 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2h-1v2h1a4 4 0 0 0 4-4V7Z" />
          </svg>
          <p className="mt-6 text-balance font-display text-2xl font-medium leading-snug tracking-tight lg:text-3xl">
            &ldquo;They came the next day, saved my pavers, and beat every competitor
            by $1,500. Everyone from the owner to the office was courteous and
            professional.&rdquo;
          </p>
          <div className="mt-8 flex flex-col items-center gap-3">
            <div className="flex gap-1 text-[var(--ember)] text-xl">
              {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <CheckCircle2 className="h-4 w-4 text-[var(--ember)]" />
              <span className="font-semibold text-foreground">Travis Pulliza</span>
              <span>·</span>
              <span>Queens homeowner</span>
              <span>·</span>
              <span>Google Review</span>
            </div>
          </div>
        </div>
      </section>

      {/* FREE ESTIMATE FORM */}
      <section className="py-24 lg:py-28 bg-secondary/40">
        <div className="container-x mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--ember)]">
              No obligation
            </span>
            <h2 className="mt-4 text-balance font-display text-3xl font-bold tracking-tight lg:text-5xl">
              Get a Free Estimate
            </h2>
            <p className="mt-5 text-pretty text-base text-muted-foreground">
              Tell us about your project and we&rsquo;ll get back to you within one business day.
            </p>
          </div>

          <form
            className="rounded-xl border border-border bg-background p-8 shadow-card lg:p-10"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="est-name">Name</Label>
                <Input id="est-name" placeholder="Full name" required />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="est-phone">Phone</Label>
                <Input id="est-phone" type="tel" placeholder="(718) 555-0100" required />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="est-email">Email</Label>
                <Input id="est-email" type="email" placeholder="you@example.com" required />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="est-borough">Borough</Label>
                <select
                  id="est-borough"
                  required
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring text-foreground"
                >
                  <option value="">Select a borough…</option>
                  <option value="manhattan">Manhattan</option>
                  <option value="brooklyn">Brooklyn</option>
                  <option value="queens">Queens</option>
                  <option value="bronx">The Bronx</option>
                  <option value="staten-island">Staten Island</option>
                </select>
              </div>

              <div className="flex flex-col gap-2 sm:col-span-2">
                <Label htmlFor="est-service">Service Needed</Label>
                <select
                  id="est-service"
                  required
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring text-foreground"
                >
                  <option value="">Select a service…</option>
                  <option value="water-main">Water Main Installation / Repair</option>
                  <option value="sewer">Sewer Construction</option>
                  <option value="fire-hydrant">Fire Hydrant Installation</option>
                  <option value="sprinkler">Sprinkler / Fire Service</option>
                  <option value="interior-plumbing">Interior Plumbing</option>
                  <option value="commercial">Commercial Project</option>
                  <option value="emergency">Emergency Service</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="flex flex-col gap-2 sm:col-span-2">
                <Label htmlFor="est-message">Message</Label>
                <Textarea
                  id="est-message"
                  placeholder="Describe your project, address, timeline, or any other details…"
                  rows={5}
                />
              </div>
            </div>

            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button type="submit" variant="ember" size="lg">
                Send My Request <ArrowRight className="h-4 w-4" />
              </Button>
              <p className="text-xs text-muted-foreground">
                Or call us directly: <a href="tel:+17184741293" className="font-semibold text-foreground hover:text-[var(--ember)] transition-colors">(718) 474-1293</a>
              </p>
            </div>
          </form>
        </div>
      </section>

      <EmergencyBanner />
    </SiteLayout>
  );
}
