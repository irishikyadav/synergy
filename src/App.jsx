import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Stat = ({ value, label }) => (
  <div className="text-center">
    <div className="text-4xl font-extrabold tracking-tight">{value}</div>
    <div className="text-sm text-gray-500">{label}</div>
  </div>
);

const Pill = ({ children }) => (
  <span className="inline-flex items-center rounded-3xl border border-gray-200 dark:border-gray-700 p-6 bg-white dark:bg-gray-900">
    {children}
  </span>
);

const Section = ({ id, eyebrow, title, kicker, children }) => (
  <section id={id} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
    {eyebrow && (
      <div className="mb-3">
        <Pill>{eyebrow}</Pill>
      </div>
    )}
    {title && (
      <h2 className="text-3xl sm:text-4xl font-black leading-tight">
        {title}
      </h2>
    )}
    {kicker && <p className="mt-3 text-gray-600 max-w-3xl">{kicker}</p>}
    <div className="mt-8">{children}</div>
  </section>
);

const NavLink = ({ href, children }) => (
  <a href={href} className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white">
    {children}
  </a>
);

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className={`${darkMode ? "dark" : ""} min-h-screen bg-white  dark:bg-gray-950  text-gray-900 dark:text-gray-100`}>

  {/* NAVBAR */}
  <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur border-b border-gray-100 dark:border-gray-800">

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div
              className="h-8 w-8 rounded-xl"
              style={{
                background: "linear-gradient(135deg, #1E3A8A, #38BDF8)",
              }}
            />
            <div className="font-extrabold tracking-tight">Synergy</div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#home" className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white">Home</a>
            <a href="#about" className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white">About</a>
            <a href="#solutions" className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white">Solutions</a>
            <a href="#impact" className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white">Impact</a>
            <a href="#contact" className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white">Contact</a>
          </nav>

          {/* Right-side buttons */}
  <div className="flex items-center gap-2">
    {/* Desktop Contact button */}
    <a
      href="#contact"
      className="hidden sm:inline-flex items-center rounded-xl bg-brand-primary text-white px-4 py-2 text-sm font-medium hover:opacity-90"
    >
      Get in touch
    </a>

    {/* Theme Toggle */}
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="p-2 rounded-md border dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200"
    >
      {darkMode ? "🌞" : "🌙"}
    </button>

    {/* Mobile Menu Button */}
    <button
      onClick={() => setMenuOpen(true)}
      className="md:hidden p-2 rounded-md border text-gray-700 dark:text-gray-200"
    >
      ☰
    </button>
  </div>
        </div>
      </header>

      {/* MOBILE MENU (Slide-in) */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />

            {/* Slide-in Panel */}
            {/* Slide-in Panel */}
<motion.div
  initial={{ x: "100%" }}
  animate={{ x: 0 }}
  exit={{ x: "100%" }}
  transition={{ type: "spring", stiffness: 300, damping: 30 }}
  className="fixed top-0 right-0 w-3/4 max-w-sm h-full bg-white dark:bg-gray-900 shadow-2xl z-50 p-6 flex flex-col"
>
  {/* Close Button */}
  <button
    onClick={() => setMenuOpen(false)}
    className="self-end mb-8 text-2xl font-bold text-gray-700"
  >
    ✕
  </button>

  {/* Links */}
  <nav className="flex flex-col gap-6 text-lg font-medium">
    <a href="#home" onClick={() => setMenuOpen(false)} className="hover:text-brand-primary">Home</a>
    <a href="#about" onClick={() => setMenuOpen(false)} className="hover:text-brand-primary">About</a>
    <a href="#solutions" onClick={() => setMenuOpen(false)} className="hover:text-brand-primary">Solutions</a>
    <a href="#impact" onClick={() => setMenuOpen(false)} className="hover:text-brand-primary">Impact</a>
    <a href="#contact" onClick={() => setMenuOpen(false)} className="hover:text-brand-primary">Contact</a>
  </nav>

  {/* CTA Button */}
  <a
    href="#contact"
    onClick={() => setMenuOpen(false)}
    className="mt-6 rounded-xl bg-brand-primary text-white px-4 py-3 text-center text-base font-semibold hover:opacity-90"
  >
    Get in touch
  </a>
</motion.div>

          </>
        )}
      </AnimatePresence>
    



      {/* HERO */}
      <section id="home" className="relative overflow-hidden">
      <div
        className="absolute inset-0 -z-10 bg-white dark:bg-gray-950"
      />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <Pill>Sales & Marketing Partner</Pill>
            <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight">
              Helping Kiwi businesses grow <span className="bg-clip-text text-transparent" style={{backgroundImage:'linear-gradient(90deg,#1E3A8A,#38BDF8)'}}>smarter</span>
            </h1>
            <p className="mt-4 text-lg text-gray-600 max-w-prose">
              We design customer acquisition, retention, and brand programs that turn first-time buyers into lifelong advocates. Strategy meets field execution—without the fluff.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#solutions" className="rounded-xl bg-brand-primary text-white px-5 py-3 text-sm font-semibold hover:opacity-90">Explore solutions</a>
              <a href="#impact" className="rounded-xl border border-gray-300 dark:border-gray-700 px-5 py-3 text-sm font-semibold text-gray-900 dark:text-gray-200 hover:border-gray-400 dark:hover:bg-gray-800">See our impact</a>
            </div>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <Stat value="1+" label="Years operating" />
              <Stat value="100+" label="Customers acquired" />
              <Stat value="Nationwide" label="NZ coverage" />
            </div>


          </div>
          <div className="h-auto  grid place-items-center">
            <img
              src="./images/Customer relationship management-rafiki.svg"
              alt="CRM"
              className="w-full max-w-sm mx-auto"
            />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <Section
        id="about"
        eyebrow="About Synergy"
        title="From field-tested selling to scalable strategy"
        kicker="Founded in 2024 and based in Hamilton, we combine hands-on sales expertise with data-led marketing to deliver measurable growth across New Zealand. Our team has 25+ years of combined experience across energy, telecom, and consumer services."
      >
        <div className="grid sm:grid-cols-2 gap-8">
          <div className="rounded-3xl border border-gray-200 dark:border-gray-700 p-6 bg-white dark:bg-gray-900">
            <h3 className="text-xl font-bold">Our Mission</h3>
            <p className="mt-2 text-gray-600">
              To transform how businesses acquire and keep customers—through creative campaigns, ethical field sales, and relentless optimisation.
            </p>
          </div>
          <div className="rounded-3xl border border-gray-200 dark:border-gray-700 p-6 bg-white dark:bg-gray-900">
            <h3 className="text-xl font-bold">Our Vision</h3>
            <p className="mt-2 text-gray-600">
              A workplace where ideas flourish and clients consistently outperform their markets through customer-first growth systems.
            </p>
          </div>
          <div className="rounded-3xl border border-gray-200 dark:border-gray-700 p-6 bg-white dark:bg-gray-900">
            <h3 className="text-xl font-bold">What sets us apart</h3>
            <ul className="mt-2 list-disc pl-5 text-gray-600 space-y-1">
              <li>Nationwide field presence with rigorous compliance and training</li>
              <li>Test–learn–scale approach grounded in market pilots</li>
              <li>Transparent reporting and KPI ownership</li>
            </ul>
          </div>
          <div className="rounded-3xl border border-gray-200 dark:border-gray-700 p-6 bg-white dark:bg-gray-900">
            <h3 className="text-xl font-bold">Expertise</h3>
            <div className="mt-3 grid grid-cols-2 gap-3 text-sm text-gray-700 dark:text-gray-200">
              <Pill>Business to Business</Pill>
              <Pill>Business to Consumer</Pill>
              <Pill>Direct Sales</Pill>
              <Pill>Tele Sales</Pill>
              <Pill>Lead Generation</Pill>
              <Pill>Kiosk</Pill>
              <Pill>Brand Development</Pill>
            </div>
          </div>
        </div>
      </Section>

      {/* SOLUTIONS */}
      <Section
        id="solutions"
        eyebrow="Solutions"
        title="Growth programs built around your customers"
        kicker="Pick a starting point or combine modules into an end‑to‑end program."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"> 
           <div className="rounded-3xl border border-gray-200 dark:border-gray-700 p-6 bg-white dark:bg-gray-900">
            <h3 className="font-semibold">Customer Growth</h3>
            <p className="mt-2 text-sm text-gray-600">
              Daily new-customer acquisition via face-to-face, call centre, and kiosk channels—aligned to clear CPA targets.
            </p>
          </div>
          <div className="rounded-3xl border border-gray-200 dark:border-gray-700 p-6 bg-white dark:bg-gray-900">
            <h3 className="font-semibold">Loyalty & Retention</h3>
            <p className="mt-2 text-sm text-gray-600">
              Onboarding journeys, save offers, and proactive outreach to reduce churn and lift lifetime value.
            </p>
          </div>
          <div className="rounded-3xl border border-gray-200 dark:border-gray-700 p-6 bg-white dark:bg-gray-900">
            <h3 className="font-semibold">Market Insights</h3>
            <p className="mt-2 text-sm text-gray-600">
              Pilot programs and research sprints to validate propositions, pricing, and messaging before scale.
            </p>
          </div>
          <div className="rounded-3xl border border-gray-200 dark:border-gray-700 p-6 bg-white dark:bg-gray-900">
            <h3 className="font-semibold">Sales Team Building</h3>
            <p className="mt-2 text-sm text-gray-600">
              Recruit, train, and coach high-performing sales teams with playbooks tailored to your brand.
            </p>
          </div>
        </div>
      </Section>

    {/* TEAM */}
      <Section
        id="team"
        eyebrow="Our Team"
        title="Meet the person behind Synergy"
        kicker="Driving sales and marketing success across New Zealand with experience, vision, and passion."
      >
        <div className="max-w-2xl mx-auto rounded-3xl border border-gray-200 dark:border-gray-700 p-8 text-center  shadow-sm hover:shadow-md transition">
          <div className="h-32 w-32 mx-auto rounded-full border-4 border-gradient-to-r from-blue-800 to-cyan-400 bg-gray-100 grid place-items-center text-gray-400">
            {/* Replace with actual photo */}
            <img src="./images/Do not enter sign-bro.svg" alt="" srcset="" />
          </div>
          <h3 className="mt-6 text-2xl font-bold">Vishal Singh</h3>
          <p className="text-sm text-gray-600 italic">Founder & Director</p>
          <p className="mt-4 text-gray-600 text-base leading-relaxed">
            Vishal Singh is the visionary founder of Synergy Marketing Solutions, bringing over a decade of expertise
            in sales strategy, business growth, and customer acquisition across multiple industries in New Zealand. 
            With a deep understanding of both field operations and data-driven marketing, Vishal has built a team 
            that combines hands-on sales execution with scalable strategies that deliver measurable results.
          </p>
          <p className="mt-4 text-gray-600 text-base leading-relaxed">
            Under his leadership, Synergy has grown to serve clients nationwide, specialising in B2B and B2C customer 
            growth, lead generation, and brand development. Vishal is passionate about mentoring his team, creating 
            innovative solutions, and maintaining a client-first approach that drives long-term success for all partners.
          </p>
        </div>
      </Section>

      {/* IMPACT */}
      <Section
        id="impact"
        eyebrow="Impact"
        title="Results that compound"
        kicker="A sample snapshot of our outcomes across campaigns."
      >
        


       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
  <div className="rounded-3xl border border-gray-200 p-6 flex flex-col items-center text-center">
    <div className="text-5xl font-black">12</div>
    <div className="mt-1 text-sm text-gray-500">Active Projects</div>
    <p className="mt-3 text-sm text-gray-600">
      Running campaigns across energy, telecom, and retail industries.
    </p>
  </div>
  
  <div className="rounded-3xl border border-gray-200 p-6 flex flex-col items-center text-center">
    <div className="text-5xl font-black">100+</div>
    <div className="mt-1 text-sm text-gray-500">Customers Acquired</div>
    <p className="mt-3 text-sm text-gray-600">
      Verified through client reporting, QA, and long-term retention data.
    </p>
  </div>
  
  <div className="rounded-3xl border border-gray-200 p-6 flex flex-col items-center text-center">
    <div className="text-5xl font-black">10</div>
    <div className="mt-1 text-sm text-gray-500">Years of Experience</div>
    <p className="mt-3 text-sm text-gray-600">
      Building and scaling sales teams nationwide since 2014.
    </p>
  </div>
</div>



          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
  <div className="h-12 flex items-center justify-center">
    <img
      src="./images/brandbird-Dribbble-logotype.svg"
      alt="Google"
      className="max-h-12 object-contain"
    />
  </div>
  <div className="h-12 flex items-center justify-center">
    <img
      src="./images/brandbird-Foursquare-logotype.svg"
      alt="Microsoft"
      className="max-h-12 object-contain"
    />
  </div>
  <div className="h-12 flex items-center justify-center">
    <img
      src="./images/brandbird-Google-logotype.svg"
      alt="Apple"
      className="max-h-12 object-contain"
    />
  </div>
  <div className="h-12 flex items-center justify-center">
    <img
      src="./images/brandbird-Intercom-logotype.svg"
      alt="Amazon"
      className="max-h-12 object-contain"
    />
  </div>
  <div className="h-12 flex items-center justify-center">
    <img
      src="./images/brandbird-InVision-logotype.svg"
      alt="Facebook"
      className="max-h-12 object-contain"
    />
  </div>
  <div className="h-12 flex items-center justify-center">
    <img
      src="./images/brandbird-Netflix-logotype.svg"
      alt="Tesla"
      className="max-h-12 object-contain"
    />
  </div>
</div>
</Section>
        {/* <div className="mt-10 grid grid-cols-3 sm:grid-cols-6 gap-6">
          {Array.from({ length: 12 }).map((_, idx) => (
            <div key={idx} className="h-12 rounded-xl border border-dashed border-gray-300 grid place-items-center text-xs text-gray-400">Logo</div>
          ))}
        </div> */}
      

      
 {/* CONTACT */}
<Section
  id="contact"
  eyebrow="Contact"
  title="In love with what we do?"
  kicker="Let’s explore new approaches, new ideas, and new ways of doing things."
>
<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
    <form
      className="rounded-3xl border border-gray-700 p-6"
      onSubmit={async (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());

        try {
          const response = await fetch(
            "https://script.google.com/macros/s/AKfycbziEhCvSqyk_5SSa67xg4zv8AFXUD_V7Y8tb0fJSMm75jUh6BoDvy8O4r9PkGkPgs0EQw/exec", // replace with real URL
            {
              method: "POST",
              mode: "no-cors", // Google Sheets requires no-cors
              body: JSON.stringify(data),
              headers: {
                "Content-Type": "application/json",
              },
            }
          );

          alert("Message sent! ✅");
          e.target.reset();
        } catch (err) {
          console.error(err);
          alert("Something went wrong ❌");
        }
      }}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input
            name="name"
            required
            className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2"
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input
            name="email"
            type="email"
            required
            className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2"
            placeholder="you@company.co.nz"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Phone</label>
          <input
            name="phone"
            type="tel"
            required
            className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2"
            placeholder="+64 22 333 4444"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium">Message</label>
          <textarea
            name="message"
            required
            className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 h-32"
            placeholder="How can we help?"
          />
        </div>
      </div>
      <button
        type="submit"
        className="mt-4 inline-flex items-center rounded-xl bg-brand-primary text-white px-5 py-3 text-sm font-semibold hover:opacity-90"
      >
        Send message
      </button>
    </form>

          <div className="rounded-3xl border border-gray-200 dark:border-gray-700 p-6 bg-white dark:bg-gray-900">
            <h3 className="text-xl font-bold">HQ</h3>
            <p className="mt-1 text-gray-600">376 Ulster Street, Hamilton 3200, New Zealand</p>
            <div className="mt-4 text-gray-700 dark:text-gray-600 space-y-1 text-sm">
              <div>Phone: +64 22 222 2234</div>
              <div>Email: info@Synergy.co.nz</div>
            </div>
            <div className="mt-6 rounded-2xl overflow-hidden border border-gray-300">
              <iframe
                title="Synergy HQ Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3169.034198714614!2d175.27883091506863!3d-37.78765497975166!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6d6d48d0c2b3f3b3%3A0x123456789abcdef!2s376%20Ulster%20St%2C%20Hamilton%203200%2C%20New%20Zealand!5e0!3m2!1sen!2sus!4v1692880512345!5m2!1sen!2sus"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </Section>


      {/* FOOTER */}
      <footer className="border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-lg" style={{background: 'linear-gradient(135deg, #1E3A8A, #38BDF8)'}}/>
              <div className="font-extrabold">Synergy</div>
            </div>
            <p className="mt-3 text-sm text-gray-600">
              Ethical, data-led sales and marketing for New Zealand businesses.
            </p>
          </div>
          <div className="text-sm text-gray-600">
            <div className="font-semibold text-gray-800 dark:text-gray-600">Company</div>
            <ul className="mt-2 space-y-1">
              <li><a href="#about" className="hover:underline">About</a></li>
              <li><a href="#solutions" className="hover:underline">Solutions</a></li>
              <li><a href="#impact" className="hover:underline">Impact</a></li>
              <li><a href="#contact" className="hover:underline">Contact</a></li>
            </ul>
          </div>
          <div className="text-sm text-gray-600">
            <div className="font-semibold text-gray-800 dark:text-gray-600">Legal</div>
            <ul className="mt-2 space-y-1">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>© {new Date().getFullYear()} Synergy Marketing Solutions Ltd. All rights reserved.</li>
            </ul>
          </div>
        </div>
      </footer>
    
    </div>
  );
}
