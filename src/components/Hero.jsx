import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay } from "swiper/modules"
import "swiper/css"

const Hero = () => {
  const images = [
    "https://img.freepik.com/free-photo/mosque-dome-islamic-architecture_1232-4567.jpg",
    "https://img.freepik.com/free-photo/ramadan-lantern-with-quran_1232-9876.jpg",
    "https://img.freepik.com/free-photo/open-quran-prayer-beads_1232-7890.jpg",
    "https://img.freepik.com/free-photo/beautiful-mosque-night_1232-1111.jpg",
    "https://img.freepik.com/free-photo/islamic-pattern-background_1232-5678.jpg",
  ]

  return (
    <section className="relative h-screen w-full text-white">
      {/* Background Slider */}
      <Swiper
        modules={[Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        className="h-full w-full"
      >
        {images.map((img, i) => (
          <SwiperSlide key={i}>
            <img
              src={img}
              alt={`slide-${i}`}
              className="h-screen w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50"></div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Overlay Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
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
  )
}

export default Hero
