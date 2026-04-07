import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="bg-[#0a0f1c] text-white min-h-screen font-sans">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 py-4 border-b border-white/10 backdrop-blur-md sticky top-0 z-50">
        <h1 className="text-xl font-bold text-cyan-400">CyberX</h1>
        <div className="space-x-6 hidden md:flex">
          <a href="#" className="hover:text-cyan-400">Services</a>
          <a href="#" className="hover:text-cyan-400">Solutions</a>
          <a href="#" className="hover:text-cyan-400">Contact</a>
        </div>
        <button className="bg-cyan-500 px-4 py-2 rounded-lg text-black font-semibold hover:bg-cyan-400">
          Get Started
        </button>
      </nav>

      {/* Hero */}
      <section className="text-center py-24 px-6 relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold leading-tight">
            Defend Before <span className="text-cyan-400">They Attack</span>
          </h2>
          <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
            Simulate real-world cyber threats and secure your infrastructure with continuous penetration testing.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <button className="bg-cyan-500 px-6 py-3 rounded-lg text-black font-semibold">
              Start Assessment
            </button>
            <button className="border border-cyan-500 px-6 py-3 rounded-lg">
              Learn More
            </button>
          </div>
        </motion.div>

        {/* Glow background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#00f0ff22,_transparent)]"></div>
      </section>

      {/* Services */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-12">Our Services</h3>

        <div className="grid md:grid-cols-3 gap-8">
          {["Web Security", "Network Security", "Social Engineering"].map((service, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg hover:border-cyan-400 transition"
            >
              <h4 className="text-xl font-semibold mb-3 text-cyan-400">{service}</h4>
              <p className="text-gray-400 text-sm">
                Identify vulnerabilities and strengthen your systems with proactive testing.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="px-6 py-20 bg-[#0d1324]">
        <h3 className="text-3xl font-bold text-center mb-12">How It Works</h3>

        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {["Scan", "Analyze", "Exploit", "Secure"].map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="text-center p-6 border border-white/10 rounded-xl"
            >
              <h4 className="text-cyan-400 text-lg font-semibold">{step}</h4>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-12">Why Choose Us</h3>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            "Real-world attack simulation",
            "Continuous monitoring",
            "Expert remediation support"
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="p-6 bg-white/5 rounded-xl border border-white/10"
            >
              <p className="text-gray-300">{item}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-20 bg-gradient-to-r from-cyan-500/20 to-purple-500/20">
        <h3 className="text-3xl font-bold mb-6">
          Ready to Secure Your Systems?
        </h3>
        <button className="bg-cyan-500 px-8 py-4 rounded-lg text-black font-semibold hover:bg-cyan-400">
          Start Now
        </button>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 border-t border-white/10 text-gray-500">
        © 2026 CyberX Security
      </footer>
    </div>
  );
}
