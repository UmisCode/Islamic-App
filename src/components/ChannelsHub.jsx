import { useState } from 'react'
import { motion } from 'framer-motion'
import { Youtube, MessageCircle, ExternalLink, Users, CheckCircle, Filter, Search } from 'lucide-react'

const ChannelsHub = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedLanguage, setSelectedLanguage] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const categories = ['Quran', 'Hadith', 'Fiqh', 'History', 'Motivation', 'Children']
  const languages = ['Urdu', 'English', 'Arabic', 'Hindi']

  const channels = [
    {
      id: 1,
      name: 'Islamic Guidance',
      type: 'youtube',
      subscribers: '2.4M',
      category: 'Motivation',
      language: 'English',
      verified: true,
      description: 'Daily Islamic reminders and motivational content',
      url: 'https://youtube.com/islamicguidance',
      image: 'https://images.unsplash.com/photo-1601370699183-b89187c7d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
    },
    {
      id: 2,
      name: 'Quran Academy',
      type: 'whatsapp',
      subscribers: '150K',
      category: 'Quran',
      language: 'Urdu',
      verified: true,
      description: 'Learn Quran with proper tajweed and understanding',
      url: 'https://wa.me/group',
      image: 'https://images.unsplash.com/photo-1569428034239-f9565e32e224?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
    },
    {
      id: 3,
      name: 'Hadith Collection',
      type: 'youtube',
      subscribers: '890K',
      category: 'Hadith',
      language: 'Arabic',
      verified: false,
      description: 'Authentic hadith explanations in Arabic',
      url: 'https://youtube.com/hadithcollection',
      image: 'https://images.unsplash.com/photo-1543332143-4e8c27e3256f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
    }
  ]

  const filteredChannels = channels.filter(channel =>
    (selectedCategory === 'all' || channel.category === selectedCategory) &&
    (selectedLanguage === 'all' || channel.language === selectedLanguage) &&
    channel.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="max-w-6xl mx-auto p-6">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold text-green-800 mb-4">Islamic Channels Hub</h1>
        <p className="text-gray-600">Discover authentic Islamic content across platforms</p>
      </motion.div>

      {/* Filters */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl shadow-lg p-6 mb-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search channels..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="all">All Languages</option>
            {languages.map(lang => (
              <option key={lang} value={lang}>{lang}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Channels Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredChannels.map((channel, index) => (
          <motion.div
            key={channel.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden group cursor-pointer"
          >
            <div className="relative">
              <img 
                src={channel.image} 
                alt={channel.name}
                className="w-full h-40 object-cover"
              />
              <div className="absolute top-4 right-4">
                {channel.type === 'youtube' ? (
                  <div className="bg-red-500 text-white p-2 rounded-full">
                    <Youtube className="h-5 w-5" />
                  </div>
                ) : (
                  <div className="bg-green-500 text-white p-2 rounded-full">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                )}
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-green-800 flex items-center">
                  {channel.name}
                  {channel.verified && (
                    <CheckCircle className="h-5 w-5 text-blue-500 ml-2" />
                  )}
                </h3>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
                  {channel.category}
                </span>
              </div>

              <p className="text-gray-600 mb-4 text-sm">{channel.description}</p>

              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span className="flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  {channel.subscribers}
                </span>
                <span className="bg-gray-100 px-2 py-1 rounded">
                  {channel.language}
                </span>
              </div>

              <a
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-green-600 text-white py-2 px-4 rounded-xl flex items-center justify-center hover:bg-green-700 transition-colors"
              >
                Join Channel
                <ExternalLink className="h-4 w-4 ml-2" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredChannels.length === 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12 text-gray-500"
        >
          <Filter className="h-12 w-12 mx-auto mb-4 text-gray-300" />
          <p>No channels found matching your criteria</p>
        </motion.div>
      )}
    </div>
  )
}

export default ChannelsHub