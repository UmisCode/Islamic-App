import { BookOpen, Heart, Calendar } from 'lucide-react'

const FeaturedContent = () => {
  const featuredItems = [
    {
      icon: BookOpen,
      title: "Quran Ki Ayaat",
      description: "Quran-e-Pak ki roshni mein apne dil ko roshan karein",
      link: "/quran"
    },
    {
      icon: Heart,
      title: "Hadith-e-Nabwi",
      description: "Rasoolullah (SAW) ki sunehri hadithon se faiz yab karein",
      link: "/hadith"
    },
    {
      icon: Calendar,
      title: "Rozana Reminders",
      description: "Rozana imani tazkiya ke liye naseehat",
      link: "/blog"
    }
  ]

  return (
    <section className="container mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-center text-green-800 mb-12">Rohani Maarag</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {featuredItems.map((item, index) => {
          const Icon = item.icon
          return (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-green-800 mb-2">{item.title}</h3>
              <p className="text-gray-600 mb-4">{item.description}</p>
              <a href={item.link} className="text-green-600 hover:text-green-800 font-medium">
                Explore Karein →
              </a>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default FeaturedContent