import { Facebook, Youtube, Phone, Mail, MessageCircle } from "lucide-react"
import { FaTiktok } from "react-icons/fa" // TikTok ka icon lucide mein nahi hai, isliye react-icons use karenge

const Footer = () => {
  return (
    <footer className="bg-green-950 text-gray-300 py-10 mt-12">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand / Logo Section */}
          <div>
            <h3 className="text-2xl font-bold text-white">Allah Tala Se Jurne Ka Safar</h3>
            <p className="mt-3 text-sm text-gray-400">
              Aik rohani ka safar apne Rab ki taraf – ilm aur ibadat ka silsila jo dil ko roshan karta hai.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="hover:text-green-400 transition">Home</a></li>
              <li><a href="/about" className="hover:text-green-400 transition">About Us</a></li>
              <li><a href="/blogs" className="hover:text-green-400 transition">Blogs</a></li>
              <li><a href="/contact" className="hover:text-green-400 transition">Contact</a></li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-3">Stay Connected</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={16} /> <span>+92 300 1234567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} /> <span>info@safar.com</span>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="flex gap-4 mt-4">
              <a href="https://wa.me/923186394544" target="_blank" rel="noreferrer"
                 className="p-2 bg-green-700 rounded-full hover:bg-green-500 transition">
                <MessageCircle size={20} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer"
                 className="p-2 bg-red-600 rounded-full hover:bg-red-500 transition">
                <Youtube size={20} />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer"
                 className="p-2 bg-black rounded-full hover:bg-gray-800 transition">
                <FaTiktok size={20} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer"
                 className="p-2 bg-blue-600 rounded-full hover:bg-blue-500 transition">
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 border-t border-gray-700 pt-4 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Allah Tala Se Jurne Ka Safar – All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
