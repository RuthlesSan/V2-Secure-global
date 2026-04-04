import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="bg-[#050816] text-white font-sans">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 border-b border-gray-800 sticky top-0 bg-[#050816]/80 backdrop-blur-md z-50">
        <h1 className="text-xl font-bold text-cyan-400">V2Secure</h1>
        <div className="space-x-6 hidden md:flex">
          <a href="#">Solutions</a>
          <a href="#">Industries</a>
          <a href="#">Resources</a>
          <a href="#">About</a>
        </div>
        <button className="bg-cyan-500 px-4 py-2 rounded-lg hover:bg-cyan-400 transition">
          Get Demo
        </button>
      </nav>

      {/* Hero */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold leading-tight"
        >
          Defending Digital Frontiers with <span className="text-cyan-400">Zero Trust</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 max-w-xl text-gray-400"
        >
          Advanced cybersecurity solutions to protect enterprises from evolving threats.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-8 flex gap-4"
        >
          <button className="bg-cyan-500 px-6 py-3 rounded-lg hover:bg-cyan-400">
            Get Started
          </button>
          <button className="border border-gray-600 px-6 py-3 rounded-lg hover:border-cyan-400">
            Learn More
          </button>
        </motion.div>
      </section>

      {/* Services */}
      <section className="py-20 px-8">
        <h2 className="text-3xl font-bold text-center mb-12">
          Our Cybersecurity Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            "Threat Detection",
            "Cloud Security",
            "Identity Protection",
            "Network Defense",
            "Risk Assessment",
            "Compliance"
          ].map((service, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-6 border border-gray-800 rounded-xl hover:border-cyan-400 transition"
            >
              <h3 className="text-xl font-semibold mb-2 text-cyan-400">
                {service}
              </h3>
              <p className="text-gray-400">
                Advanced protection tailored for modern digital ecosystems.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-[#0a0f1c] text-center">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { label: "Threats Blocked", value: "1M+" },
            { label: "Clients Protected", value: "500+" },
            { label: "Uptime", value: "99.99%" }
          ].map((stat, i) => (
            <motion.div key={i} whileInView={{ opacity: 1 }} initial={{ opacity: 0 }}>
              <h3 className="text-3xl font-bold text-cyan-400">{stat.value}</h3>
              <p className="text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Ready to Secure Your Business?
        </h2>
        <button className="bg-cyan-500 px-8 py-4 rounded-lg hover:bg-cyan-400">
          Contact Us
        </button>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-500">
        © 2026 V2Secure. All rights reserved.
      </footer>

    </div>
  );
}
