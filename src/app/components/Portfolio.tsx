import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import akashImg from "../../assets/akash.JPG.jpeg";
import pilgrimageImg from "../../assets/pilgrimage.png";
import resturantImg from "../../assets/Resturant.png";
import React from "react";



const projects = [
  {
    title: "Travel Guide Website",
    category: "Website Development",
    image: pilgrimageImg,
    gradient: "from-purple-500/80 to-pink-500/80",
  },
  {
    title: "Fitness Mobile App",
    category: "App Development",
    image: "https://images.unsplash.com/photo-1717323454555-f053c31ff4b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2UlMjBzY3JlZW5zfGVufDF8fHx8MTc3MTU2ODEzNXww&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-cyan-500/80 to-blue-500/80",
  },
  {
    title: "Brand Content Creation",
    category: "Social Media",
    image: "https://images.unsplash.com/photo-1572814392266-1620040c58be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMGNvbnRlbnQlMjBjcmVhdGlvbnxlbnwxfHx8fDE3NzE1MzQ1MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-purple-500/80 to-cyan-500/80",
  },
  {
    title: "Restaurant Website",
    category: "Website Development",
    image: resturantImg,
    gradient: "from-pink-500/80 to-purple-500/80",
  },
  {
    title: "Startup Campaign",
    category: "Video Editing",
    image: "https://images.unsplash.com/photo-1702468049239-49fd1cf99d20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwb2ZmaWNlJTIwdGVhbXdvcmt8ZW58MXx8fHwxNzcxNTY4MTM0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-blue-500/80 to-cyan-500/80",
  },
  {
    title: "Influencer Reels",
    category: "Reels Production",
    image: akashImg,
    gradient: "from-purple-500/80 to-pink-500/80",
  },
];

export function Portfolio() {
  return (
    <section className="relative px-4 py-16 sm:px-6 sm:py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-950"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center sm:mb-16"
        >
          <h2 className="mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-3xl font-bold text-transparent sm:mb-6 sm:text-5xl md:text-6xl">
            Our Portfolio
          </h2>
          <p className="mx-auto max-w-2xl text-base text-gray-400 sm:text-xl">
            Transforming ideas into digital masterpieces
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full mt-6"></div>
        </motion.div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl"
            >
              {/* Image */}
              <ImageWithFallback
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-70 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-90`}></div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center opacity-100 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100">
                <motion.div
                  initial={{ y: 20 }}
                  whileHover={{ y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="inline-block px-4 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm text-white mb-4">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {project.title}
                  </h3>
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto group-hover:bg-white/30 transition-colors">
                    <ExternalLink className="w-6 h-6 text-white" />
                  </div>
                </motion.div>
              </div>

              {/* Border glow */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/20 rounded-2xl transition-all duration-300"></div>

              {/* If this is the Influencer Reels project, render a small reels badge */}
              {project.title === "Influencer Reels" && (
                <div className="absolute left-4 bottom-4 flex items-center gap-3 bg-white/10 backdrop-blur-sm px-3 py-2 rounded-full text-white text-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm1.5 13.5v-7l5 3.5-5 3.5z" />
                  </svg>
                  <span className="font-semibold">Reels</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
