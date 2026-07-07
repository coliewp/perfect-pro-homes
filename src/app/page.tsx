"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Menu,
  X,
  Hammer,
  Paintbrush,
  Trash2,
  PanelsTopLeft,
  Phone,
  Mail,
  MapPin,
  Clock3,
  CheckCircle2,
} from "lucide-react";
import ContactForm from "@/components/ContactForm";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const services = [
  {
    title: "Demolition / Trash Removal",
    description:
      "We efficiently tear down old structures, remove debris, and haul away unwanted junk—leaving your space clean and ready for what's next.",
    icon: Trash2,
  },
  {
    title: "Drywall and Painting",
    description:
      "From installing and repairing drywall to flawless paint finishes, we deliver smooth, durable walls and vibrant, lasting color.",
    icon: Paintbrush,
  },
  {
    title: "Floor Work",
    description:
      "Hardwood, tile, and laminate installation or repair with precision craftsmanship for durable, stylish results.",
    icon: PanelsTopLeft,
  },
  {
    title: "Carpentry Solutions",
    description:
      "Our carpentry team crafts solutions that add both beauty and functionality to your home and turn your ideas into reality.",
    icon: Hammer,
  },
];

const projectImages = [
  "https://davehandyrepairs.com/wp-content/uploads/2025/03/PHOTO-2025-03-25-15-49-49.jpg",
  "https://davehandyrepairs.com/wp-content/uploads/2025/03/PHOTO-2025-03-25-15-45-04-5.jpg",
  "https://davehandyrepairs.com/wp-content/uploads/2025/03/PHOTO-2025-03-25-15-44-04.jpg",
  "https://davehandyrepairs.com/wp-content/uploads/2025/03/PHOTO-2025-03-25-15-42-43-3.jpg",
  "https://davehandyrepairs.com/wp-content/uploads/2025/03/PHOTO-2025-03-25-15-34-44.jpg",
  "https://davehandyrepairs.com/wp-content/uploads/2025/03/PHOTO-2025-03-25-19-36-35-3.jpg",
  "https://davehandyrepairs.com/wp-content/uploads/2025/03/WhatsApp-Image-2025-03-19-at-2.30.45-PM-1.jpeg",
  "https://davehandyrepairs.com/wp-content/uploads/2023/09/IMG-20230905-WA0093.jpg",
];

export default function HomePage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white text-slate-800">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
          <a href="#home" className="flex items-center gap-3">
            <div className="relative h-11 w-11 overflow-hidden rounded-full border border-orange-200">
              <Image
                src="https://davehandyrepairs.com/wp-content/uploads/2023/09/Logo-icon.png"
                alt="David's Home Repairs logo"
                fill
                unoptimized
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-bold tracking-wide text-slate-900">David&apos;s Home Repairs</p>
              <p className="text-xs text-orange-600">Your Trusted Partner For Home Repairs</p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-slate-600 transition hover:text-orange-600">
                {link.label}
              </a>
            ))}
            <a
              href="tel:+17742042528"
              className="rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-400"
            >
              774-204-2528
            </a>
          </nav>

          <button
            onClick={() => setOpen((v) => !v)}
            className="rounded-md border border-slate-300 p-2 md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="space-y-3 border-t border-slate-200 px-4 py-4 md:hidden">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block text-sm text-slate-700"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main>
        <section id="home" className="relative isolate overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://davehandyrepairs.com/wp-content/uploads/2023/09/2.jpg"
              alt="Home repairs hero"
              fill
              unoptimized
              className="object-cover"
            />
            <div className="absolute inset-0 bg-white/65" />
          </div>
          <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-4 py-20 md:grid-cols-2 md:py-28">
            <div className="space-y-6">
              <p className="inline-block rounded-full border border-orange-300 bg-white/80 px-3 py-1 text-xs tracking-wider text-orange-700">
                Bringing excellence and reliability to every corner of your home
              </p>
              <h1 className="text-4xl font-extrabold leading-tight text-slate-900 md:text-6xl">
                Your Trusted Partner For Home Repairs
              </h1>
              <p className="max-w-xl text-slate-700">
                Welcome to David&apos;s Home Repairs, where craftsmanship meets care. With over 7 years of
                experience, we provide top-notch home repair and renovation services with dependable,
                personalized support.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#contact" className="rounded-full bg-orange-500 px-5 py-2.5 font-semibold text-white hover:bg-orange-400">
                  Get Free Estimate
                </a>
                <a href="#projects" className="rounded-full border border-slate-300 bg-white px-5 py-2.5 font-semibold text-slate-700 hover:bg-slate-100">
                  View Projects
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-xl backdrop-blur">
              <h2 className="text-lg font-bold text-slate-900">How We Succeed</h2>
              <p className="mt-2 text-sm text-slate-600">
                We&apos;ve worked on countless projects, and our handymen have years of experience. Our
                customers trust us because we are honest and work hard to make dream homes become reality.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-orange-200 bg-orange-50 p-4">
                  <p className="text-3xl font-extrabold text-orange-600">0+</p>
                  <p className="text-xs text-slate-600">Successful Projects</p>
                </div>
                <div className="rounded-xl border border-orange-200 bg-orange-50 p-4">
                  <p className="text-3xl font-extrabold text-orange-600">0+</p>
                  <p className="text-xs text-slate-600">Remodeled Homes</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto w-full max-w-6xl px-4 py-16">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-wider text-orange-600">About Our Company</p>
              <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">Craftsmanship Meets Care</h2>
              <p className="text-slate-600">
                At David&apos;s Home Repairs, we&apos;re more than skilled professionals—we&apos;re your partners in
                transforming houses into homes. With a legacy of 10 years in the industry, we focus on
                quality craftsmanship and personalized service.
              </p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-orange-500" />Meticulous attention to detail</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-orange-500" />Dependable solutions that stand the test of time</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-orange-500" />A team passionate about enhancing living spaces</li>
              </ul>
            </div>
            <div className="relative h-80 overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
              <Image
                src="https://davehandyrepairs.com/wp-content/uploads/2023/09/home.png"
                alt="David's Home Repairs about image"
                fill
                unoptimized
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section id="services" className="bg-slate-50 py-16">
          <div className="mx-auto w-full max-w-6xl px-4">
            <div className="mb-8 flex flex-col gap-2">
              <p className="text-sm font-semibold uppercase tracking-wider text-orange-600">Our Handyman Services</p>
              <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">Reliable Help For Every Room</h2>
              <p className="max-w-2xl text-slate-600">
                We offer a wide range of services to make your home more attractive, enjoyable, and
                functional.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <article key={service.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="mb-4 inline-flex rounded-lg bg-orange-100 p-3 text-orange-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900">{service.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">{service.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="projects" className="mx-auto w-full max-w-6xl px-4 py-16">
          <div className="mb-8 flex flex-col gap-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-orange-600">Some Of Our Work</p>
            <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">Recent Projects</h2>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {projectImages.map((src, index) => (
              <div key={src} className={`relative overflow-hidden rounded-xl border border-slate-200 ${index % 3 === 0 ? "md:col-span-2" : ""}`}>
                <div className="relative h-44 md:h-56">
                  <Image src={src} alt={`David's Home Repairs project ${index + 1}`} fill unoptimized className="object-cover transition duration-300 hover:scale-105" />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 pb-16">
          <div className="rounded-2xl border border-orange-200 bg-gradient-to-r from-orange-50 to-amber-50 p-8">
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">Thinking About Your Next Project?</h2>
            <p className="mt-2 text-slate-600">
              David&apos;s Home Repairs is here to provide dependable solutions that stand the test of time.
            </p>
            <a href="#contact" className="mt-5 inline-block rounded-full bg-orange-500 px-6 py-2.5 font-semibold text-white hover:bg-orange-400">
              Work With Us
            </a>
          </div>
        </section>

        <section id="contact" className="bg-slate-50 py-16">
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 lg:grid-cols-[0.9fr_1.1fr]">
            <aside className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-orange-600">Contact Info</p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">Let&apos;s Build Something Better</h2>
              </div>

              <div className="space-y-4 text-sm text-slate-600">
                <div className="flex items-start gap-3"><Phone className="mt-0.5 h-4 w-4 text-orange-500" /><a href="tel:+17742042528" className="hover:text-orange-600">774-204-2528</a></div>
                <div className="flex items-start gap-3"><Mail className="mt-0.5 h-4 w-4 text-orange-500" /><a href="mailto:hello@davehandyrepairs.com" className="hover:text-orange-600">hello@davehandyrepairs.com</a></div>
                <div className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 text-orange-500" /><span>445 Washington street, Newton, MA 02458</span></div>
                <div className="flex items-start gap-3"><Clock3 className="mt-0.5 h-4 w-4 text-orange-500" /><span>Mon - Sat: 8:00 AM - 5:00 PM &bull; Sun: Closed</span></div>
              </div>
            </aside>

            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} David&apos;s Home Repairs. All rights reserved.</p>
          <p>Home Repair & Renovation Services &bull; Newton, MA</p>
        </div>
      </footer>
    </div>
  );
}
