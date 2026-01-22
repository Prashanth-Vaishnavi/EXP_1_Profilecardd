import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";

export default function ProfileCard({
  name = "Vaishnavi",
  role = "Data Science Student",
  company = "Aspiring ML Engineer",
  bio = "Focused on building real‑world Machine Learning and Data Analysis projects with clean, scalable code.",
  image = "https://i.pravatar.cc/300?img=5",
  email = "vaishnavi@email.com",
  phone = "+91 9XXXXXXXXX",
  location = "India",
  linkedin = "#",
  github = "#",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-sm bg-white rounded-3xl shadow-xl overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 h-28"></div>

      {/* Profile Image */}
      <div className="flex justify-center -mt-14">
        <img
          src={image}
          alt={name}
          className="w-28 h-28 rounded-full border-4 border-white object-cover shadow-lg"
        />
      </div>

      {/* Content */}
      <div className="p-6 text-center">
        <h2 className="text-xl font-semibold">{name}</h2>
        <p className="text-sm text-indigo-600 font-medium">{role}</p>
        <p className="text-xs text-gray-500 mt-1">{company}</p>

        <p className="text-sm text-gray-600 mt-4">{bio}</p>

        {/* Info */}
        <div className="mt-5 space-y-2 text-sm text-gray-600 text-left">
          <p className="flex items-center gap-2"><Mail size={16}/> {email}</p>
          <p className="flex items-center gap-2"><Phone size={16}/> {phone}</p>
          <p className="flex items-center gap-2"><MapPin size={16}/> {location}</p>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-4 mt-5">
          <a href={linkedin} className="text-indigo-600 hover:text-indigo-800"><Linkedin/></a>
          <a href={github} className="text-gray-700 hover:text-black"><Github/></a>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-6">
          <button className="flex-1 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition">
            Follow
          </button>
          <button className="flex-1 py-2 border border-gray-300 rounded-xl hover:bg-gray-100 transition">
            Message
          </button>
        </div>
      </div>
    </motion.div>
  );
}
