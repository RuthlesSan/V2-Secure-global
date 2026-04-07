import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="bg-[#0a0f1c] text-white min-h-screen font-sans">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-8 py-4 backdrop-blur-md bg-white/5 fixed w-full z-50">
        <h1 className="text-xl font-bold text-cyan-400">CYBERSEC</h1>
        <div className="space-x-6 hidden md:flex">
          <a href="#">Services</a>
          <a href="#">Platform</a>
          <a href="#">About</a>
          <a href="#" className="bg-cyan-500 px-4 py-2 rounded-lg text-black">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold leading-tight"
        >
          Defend Your Digital Frontier
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-4 text-gray-400 max-w-xl"
        >
          AI-powered cybersecurity services to detect, prevent, and neutralize threats in real time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 flex gap-4"
        >
          <button className="bg-cyan-500 text-black px-6 py-3 rounded-lg">
            Get Started
          </button>
          <button className="border border-cyan-500 px-6 py-3 rounded-lg">
            Learn More
          </button>
        </motion.div>
      </section>

      {/* SERVICES */}
      <section className="px-8 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            "Threat Detection",
            "Cloud Security",
            "Compliance",
            "Penetration Testing",
            "SOC Monitoring",
            "Endpoint Protection"
          ].map((service, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-6 bg-white/5 rounded-xl border border-cyan-500/20 hover:border-cyan-400"
            >
              <h3 className="text-xl font-semibold text-cyan-400">
                {service}
              </h3>
              <p className="mt-2 text-gray-400">
                Advanced protection powered by AI-driven analytics.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PLATFORM */}
      <section className="px-8 py-20 bg-gradient-to-r from-cyan-900/20 to-transparent">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-3xl font-bold">Unified Security Platform</h2>
            <p className="mt-4 text-gray-400">
              Centralized monitoring, AI detection, and automated response across your entire infrastructure.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="h-64 bg-cyan-500/10 rounded-xl"
          />
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-8 py-20 text-center">
        <h2 className="text-3xl font-bold mb-12">How It Works</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {["Detect", "Analyze", "Respond"].map((step, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }}>
              <h3 className="text-xl text-cyan-400">{step}</h3>
              <p className="text-gray-400 mt-2">
                Intelligent automation ensures rapid threat mitigation.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 py-20 text-center bg-cyan-500/10">
        <h2 className="text-3xl font-bold">Secure Your Business Today</h2>
        <button className="mt-6 bg-cyan-500 text-black px-6 py-3 rounded-lg">
          Talk to Expert
        </button>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 text-gray-500 text-sm">
        © 2026 CyberSec. All rights reserved.
      </footer>
    </div>
  );
}
