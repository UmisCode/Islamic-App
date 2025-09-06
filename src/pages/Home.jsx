import { motion } from "framer-motion";
import { BookOpen, HeartHandshake, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

const features = [
  {
    title: "Quran & Tilawat",
    desc: "Sukoon bhari tilawat aur tarjuma ke sath rozana Qurani riwayat.",
    icon: BookOpen,
  },
  {
    title: "Sunnat & Akhlaq",
    desc: "Chhote amal, bade asar — behtareen akhlaq ke practical tips.",
    icon: HeartHandshake,
  },
  {
    title: "Dua & Zikr",
    desc: "Din bhar ki duaein aur adhkar, zindagi ko roshan banane ke liye.",
    icon: Sparkles,
  },
];

// Islamic background images (using placeholder URLs - replace with actual images)
const islamicBackgrounds = [
  "https://blog.iou.edu.gm/wp-content/uploads/2015/01/Blog-Post-Barometer-of-Islamic-Society-slider-1-578x420.jpg",
  "https://c7c8edde.rocketcdn.me/wp-content/uploads/Muhammad-Golden-Door.jpg",
  "https://makkah-madinah.accor.com/wp-content/uploads/2025/07/Destination_Mecca_14.jpg",
  "https://images.unsplash.com/photo-1527838832700-5059252407fa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGlzbGFtaWN8ZW58MHx8MHx8fDA%3D",
  "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGlzbGFtaWN8ZW58MHx8MHx8fDA%3D"
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % islamicBackgrounds.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % islamicBackgrounds.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + islamicBackgrounds.length) % islamicBackgrounds.length);
  };

  return (
    <main className="bg-green-50 min-h-screen">
      {/* Hero Section with Slider */}
      <section className="relative h-screen w-full text-white overflow-hidden">
        {/* Background Slider */}
        <div className="absolute inset-0">
          {islamicBackgrounds.map((bg, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                backgroundImage: `url(${bg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 to-emerald-800/70"></div>
            </div>
          ))}
        </div>
        
        {/* Navigation Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 p-2 rounded-full transition"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-black/30 hover:bg-black/50 p-2 rounded-full transition"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
        
        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
          {islamicBackgrounds.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 w-2 rounded-full transition-all ${
                index === currentSlide ? 'bg-white scale-125' : 'bg-white/50'
              }`}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-lg">
            Allah Tala Se Jurne Ka Safar
          </h1>
          <p className="text-xl md:text-2xl mb-8 drop-shadow-lg">
            Apne Rab se qareeb hone ka rohani safar shuru karein
          </p>
          <button className="w-full md:w-auto bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 px-12 rounded-lg text-lg transition duration-300 shadow-lg">
            Safar Shuru Karein
          </button>
        </div>
      </section>

      {/* Journey (CTA target) */}
      <section id="journey" className="relative py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-green-900 text-center"
          >
            Safar Yahan Se Shuru Hota Hai
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-3 text-center text-green-800/80 max-w-2xl mx-auto"
          >
            Neeche kuch aise raaste hain jo aapko Allah ke qareeb laate hain —
            chhote, par asar-daar.
          </motion.p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: 0.08 * i }}
                  className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 hover:shadow-lg hover:-translate-y-0.5 transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-green-100 p-3 group-hover:scale-105 transition">
                      <Icon className="h-6 w-6 text-green-700" />
                    </div>
                    <h3 className="text-lg font-semibold text-green-900">{f.title}</h3>
                  </div>
                  <p className="mt-3 text-green-800/80">{f.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* decorative background */}
        <div className="pointer-events-none absolute inset-x-0 -z-10 top-0 h-40 bg-gradient-to-b from-green-200/40 to-transparent" />
      </section>
    </main>
  );
};

export default Home;