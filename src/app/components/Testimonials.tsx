import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import aakashImg from "../../assets/aakash.JPG.jpeg";
import sangamImg from "../../assets/sangam.jpeg";
import rajanImg from "../../assets/rajan.jpeg";
import gautamImg from "../../assets/gautam.png";
import hritikImg from "../../assets/hritik.png";
import krishnaImg from "../../assets/krishna.jpeg";

const testimonials = [
  {
    name: "Aakash Kumar",
    image: aakashImg,
    text: "Webelix Studio completely elevated our digital presence. Their innovative strategy and technical excellence boosted our conversions by over 250%.",
    rating: 5,
  },
  {
    name: "Sangam Prajapati",
    image: sangamImg,
    text: "Partnering with Webelix Studio was a game-changer. Their creative vision and smart execution helped us achieve 2.5x more conversions in record time.",
    rating: 5,
  },
  {
    name: "Gautam Jaiswal",
    image: gautamImg,
    text: "Webelix Studio transformed our online presence completely. Their creative approach and technical expertise helped us increase our conversion rate by 250%!",
    rating: 5,
  },
  {
    name: "Rajan Chauhan",
    image: rajanImg,
    text: "Webelix Studio transformed our online presence completely. Their creative approach and technical expertise helped us increase our conversion rate by 250%!",
    rating: 5,
  },
  {
    name: "Hrithik Maurya",
    image: hritikImg,
    text: "Working with Webelix was a game-changer. They delivered our app ahead of schedule and the quality exceeded our expectations. Highly recommend!",
    rating: 5,
  },
  {
    name: "Krishna Sahani",
    image: krishnaImg,
    text: "Their reel production services are incredible! My engagement rate doubled within weeks. The team truly understands social media trends.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="relative px-4 py-16 sm:px-6 sm:py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 to-slate-900"></div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center sm:mb-16"
        >
          <h2 className="mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-3xl font-bold text-transparent sm:mb-6 sm:text-5xl md:text-6xl">
            Client Testimonials
          </h2>
          <p className="mx-auto max-w-2xl text-base text-gray-400 sm:text-xl">
            Don't just take our word for it—hear from our satisfied clients
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full mt-6"></div>
        </motion.div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="relative h-full overflow-hidden rounded-2xl border border-slate-700/50 bg-slate-900/50 p-6 backdrop-blur-sm sm:p-8">
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-cyan-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Quote icon */}
                  <Quote className="w-10 h-10 text-purple-400/30 mb-4" />

                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  {/* Testimonial text */}
                  <p className="text-gray-300 leading-relaxed mb-6 italic">
                    "{testimonial.text}"
                  </p>

                  {/* Author info */}
                  <div className="flex items-center gap-4 pt-6 border-t border-slate-700/50">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-purple-500/30 group-hover:ring-purple-500/50 transition-all">
                      <ImageWithFallback
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="font-bold text-white">{testimonial.name}</div>
                  </div>
                </div>

                {/* Glow effect */}
                <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-tl from-purple-600/20 to-cyan-600/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
