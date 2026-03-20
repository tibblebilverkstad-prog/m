import { useState } from "react";
import { motion } from "framer-motion";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="font-sans bg-gray-100 text-gray-900">
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full bg-black text-white flex justify-between items-center px-6 py-4 z-50">
        <h1 className="text-xl font-bold">Tibbles Bil</h1>
        <div className="hidden md:flex gap-6">
          <a href="#">Hem</a>
          <a href="#">Boka</a>
          <a href="#">Tjänster</a>
          <a href="#">Kontakt</a>
        </div>
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
      </nav>

      {menuOpen && (
        <div className="absolute top-16 w-full bg-black text-white flex flex-col items-center gap-4 py-4 md:hidden">
          <a href="#">Hem</a>
          <a href="#">Boka</a>
          <a href="#">Tjänster</a>
          <a href="#">Kontakt</a>
        </div>
      )}

      {/* HERO */}
      <section className="h-screen flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70')" }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center text-white"
        >
          <h1 className="text-5xl md:text-7xl font-bold">Din bil. Vår passion.</h1>
          <p className="mt-4 text-lg">Professionell bilverkstad & service</p>
        </motion.div>
      </section>

      {/* SERVICES */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">Våra tjänster</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Service", text: "Fullständig bilservice" },
            { title: "Reparation", text: "Snabba reparationer" },
            { title: "Diagnostik", text: "Modern felsökning" }
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-2xl shadow-lg"
            >
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-gray-600">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* BOOKING */}
      <section className="bg-gray-200 py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Boka tid</h2>
        <form className="max-w-xl mx-auto grid gap-4">
          <input className="p-3 rounded" placeholder="Namn" />
          <input className="p-3 rounded" placeholder="Email" />
          <input className="p-3 rounded" placeholder="Bilmodell" />
          <input type="date" className="p-3 rounded" />
          <button className="bg-black text-white py-3 rounded">Boka</button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white text-center py-6">
        <p>© 2026 Tibbles Bil UF</p>
      </footer>
    </div>
  );
}
