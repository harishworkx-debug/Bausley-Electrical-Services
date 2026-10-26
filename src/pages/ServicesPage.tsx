import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Phone, AlertTriangle, ShieldCheck, Wrench, Lightbulb, Sparkles } from 'lucide-react';
import Seo from '@/components/Seo';
import PageHero from '@/components/PageHero';
import CtaBanner from '@/components/CtaBanner';
import ServiceCard from '@/components/ServiceCard';
import { business, images } from '@/data/business';
import { services } from '@/data/services';
import { breadcrumbSchema, serviceSchema } from '@/data/structuredData';

const categories = [
  {
    title: 'Urgent Repairs & Troubleshooting',
    description: 'Rapid diagnostic assessments, circuit breaker resets, sparking wire isolation, and power restoration.',
    icon: AlertTriangle,
    slugs: [
      'emergency-electrician-valley-al',
      'electrical-repair-troubleshooting-valley-al',
      'circuit-breaker-services-valley-al',
      'electrical-power-restoration-diagnostics-valley-al',
    ],
  },
  {
    title: 'Electrical Panels & Capacity Upgrades',
    description: 'Safe power distribution, 200A panel upgrades, surge protection, generator connections, and EV chargers.',
    icon: ShieldCheck,
    slugs: [
      'electrical-panel-repair-upgrades-valley-al',
      'service-upgrade-electrician-valley-al',
      'surge-protection-valley-al',
      'generator-installation-valley-al',
      'ev-charger-installation-valley-al',
    ],
  },
  {
    title: 'Wiring, Safety & Code Inspections',
    description: 'Whole-house rewiring, grounding electrode upgrades, pre-purchase home inspections, and smoke alarms.',
    icon: Wrench,
    slugs: [
      'wiring-rewiring-valley-al',
      'electrical-grounding-safety-valley-al',
      'electrical-inspection-valley-al',
      'smoke-detector-installation-valley-al',
    ],
  },
  {
    title: 'Lighting, Fixtures & Residential Installations',
    description: 'Interior and exterior lighting, ceiling fan brace mounting, GFCI outlets, and commercial electrical care.',
    icon: Lightbulb,
    slugs: [
      'lighting-installation-valley-al',
      'security-lighting-valley-al',
      'ceiling-fan-installation-valley-al',
      'outlet-switch-installation-valley-al',
      'electrical-installation-valley-al',
      'residential-electrician-valley-al',
      'commercial-electrician-valley-al',
    ],
  },
];

export default function ServicesPage() {
  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
  ];

  const structuredData = [
    breadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Services', url: '/services' },
    ]),
    ...services.filter(Boolean).map((s) =>
      serviceSchema({ name: s.title, description: s.metaDescription, url: `/${s.slug}` })
    ),
  ];

  return (
    <>
      <Seo
        title="Electrical Services in Valley, AL | Bausley Electrical Services"
        description="Comprehensive electrical services in Valley, Alabama: emergency repair, panel upgrades, wiring, lighting, EV chargers, and safety inspections. Call 334-848-0075."
        canonicalPath="/services"
        structuredData={structuredData}
      />
      <PageHero
        title="Our Electrical Services"
        description="Professional electrical installation, repair, and safety services for homeowners and businesses in Valley, Alabama, and surrounding communities."
        breadcrumbs={breadcrumbs}
        image={images.circuitBreaker}
      />

      {/* Category quick links */}
      <section className="border-b border-navy-100 bg-navy-50/60 py-6">
        <div className="container-x">
          <p className="text-xs font-bold uppercase tracking-wider text-charcoal-500">Jump to Service Category:</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {categories.map((cat, i) => (
              <a
                key={i}
                href={`#cat-${i}`}
                className="rounded-lg border border-navy-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy-800 transition hover:border-electric-500 hover:bg-electric-50"
              >
                {cat.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Categorized Services */}
      <div className="space-y-16 py-12 sm:space-y-20 sm:py-16">
        {categories.map((category, idx) => {
          const CategoryIcon = category.icon;
          const categoryServices = category.slugs
            .map((slug) => services.find((s) => s.slug === slug))
            .filter((s): s is NonNullable<typeof s> => Boolean(s));

          return (
            <section key={idx} id={`cat-${idx}`} className="scroll-mt-24">
              <div className="container-x">
                <div className="flex items-start gap-4 border-b border-navy-100 pb-5">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-electric-500 text-navy-950">
                    <CategoryIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                      {category.title}
                    </h2>
                    <p className="mt-1 text-sm text-charcoal-600 sm:text-base">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {categoryServices.map((service) => (
                    <ServiceCard key={service.slug} service={service} />
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Quick contact strip */}
      <section className="bg-navy-900 py-12">
        <div className="container-x">
          <div className="flex flex-col items-center justify-between gap-6 rounded-xl bg-navy-800 px-6 py-8 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-electric-400">
                <Zap className="h-6 w-6 text-navy-900" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">Not Sure Which Electrical Service You Need?</h3>
                <p className="mt-1 text-sm text-navy-200">Call us to describe the problem and our licensed team will guide you.</p>
              </div>
            </div>
            <a href={`tel:${business.phoneRaw}`} className="btn btn-primary flex-shrink-0">
              <Phone className="h-5 w-5" />
              {business.phone}
            </a>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
