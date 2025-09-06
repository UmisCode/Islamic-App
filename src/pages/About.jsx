import { motion } from 'framer-motion'
import { Heart, Users, Target, BookOpen } from 'lucide-react'

const About = () => {
  const features = [
    {
      icon: BookOpen,
      title: "Quranic Guidance",
      description: "Authentic Quranic teachings with translations and explanations"
    },
    {
      icon: Heart,
      title: "Spiritual Growth",
      description: "Resources for personal development and spiritual connection"
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Connect with like-minded individuals on the same journey"
    },
    {
      icon: Target,
      title: "Clear Purpose",
      description: "Focus on developing a stronger relationship with Allah"
    }
  ]

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl font-bold text-green-800 mb-6">About Our Mission</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          "Allah Tala Se Jurne Ka Safar" is a platform dedicated to helping Muslims 
          strengthen their connection with Allah through authentic Islamic knowledge 
          and spiritual guidance.
        </p>
      </motion.div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl shadow-lg p-6 text-center group cursor-pointer"
            >
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors">
                <Icon className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-green-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          )
        })}
      </div>

      {/* Story Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-2xl shadow-lg p-8 mb-12"
      >
        <h2 className="text-3xl font-bold text-green-800 mb-6 text-center">Our Story</h2>
        <div className="prose prose-lg max-w-none text-gray-700">
          <p className="mb-4">
            Founded in 2024, "Allah Tala Se Jurne Ka Safar" emerged from a simple yet profound 
            realization: many Muslims today seek a deeper connection with their Creator but 
            struggle to find authentic, accessible resources in their spiritual journey.
          </p>
          <p className="mb-4">
            Our platform brings together Quranic teachings, authentic Hadith, inspirational 
            content, and community channels to create a comprehensive resource for spiritual 
            growth. We believe that every Muslim deserves access to authentic Islamic knowledge 
            presented in a modern, engaging way.
          </p>
          <p>
            Whether you're reconnecting with your faith or strengthening an existing bond, 
            we're here to support your journey every step of the way.
          </p>
        </div>
      </motion.div>

      {/* Team Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold text-green-800 mb-8">Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Abdullah Ahmed", role: "Founder & Islamic Scholar", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" },
            { name: "Fatima Khan", role: "Content Director", image: "" },
            { name: "Mohammed Ali", role: "Community Manager", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" }
          ].map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <img 
                src={member.image} 
                alt={member.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-xl font-bold text-green-800 mb-2">{member.name}</h3>
              <p className="text-gray-600">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default About