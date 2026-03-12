import { motion } from "motion/react";
import { Code, Smartphone, Video, Film, Share2, Check } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Web Development",
    description: "High-performance websites built to generate leads and grow your business.",
    features: ["Business Websites", "E-commerce Websites", "React / Next.js", "Admin Panel / CMS"],
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Scalable Android & iOS apps with smooth performance and secure architecture.",
    features: ["React Native Apps", "Android App", "iOS App", "API Integration"],
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    icon: Video,
    title: "UI / UX Design",
    description: "Modern, user-friendly interfaces that build trust and improve conversions.",
    features: ["Figma UI Design", "Wireframes", "Prototypes", "Design Systems"],
    gradient: "from-purple-500 to-cyan-500",
  },
  {
    icon: Check,
    title: "SEO Optimization",
    description: "Search-engine optimization that improves visibility and Google rankings.",
    features: ["Keyword Research", "On-page SEO", "Technical SEO", "Local SEO"],
    gradient: "from-rose-500 to-orange-400",
  },
  {
    icon: Share2,
    title: "Digital Marketing",
    description: "Result-driven marketing to generate real leads and measurable growth.",
    features: ["Google Ads", "Instagram Marketing", "Lead Generation", "Content Strategy"],
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Film,
    title: "Brand Strategy",
    description: "Professional brand identity that helps your business stand out.",
    features: ["Logo Design", "Brand Identity", "Social Media Kit", "Brand Guidelines"],
    gradient: "from-pink-500 to-purple-500",
  },
];

export function Services() {
  return (
    <section className="relative px-4 py-16 sm:px-6 sm:py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 to-slate-900"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-cyan-600/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center sm:mb-16"
        >
          <h2 className="mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-3xl font-bold text-transparent sm:mb-6 sm:text-5xl md:text-6xl">
            Our Services
          </h2>
          <p className="mx-auto max-w-2xl text-base text-gray-400 sm:text-xl">
            End-to-end digital solutions tailored to your business needs
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full mt-6"></div>
        </motion.div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group relative h-full"
            >
              <div className="relative h-full overflow-hidden rounded-2xl border border-slate-800/50 bg-slate-900/60 p-6 backdrop-blur-sm transition-all duration-300 hover:border-transparent sm:p-8">
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-12 transition-opacity duration-300 rounded-2xl`}></div>
                <div className={`absolute inset-[1px] bg-slate-900/90 rounded-2xl`}></div>

                {/* Content */}
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-xl p-3 flex items-center justify-center bg-gradient-to-br ${service.gradient}`}>
                      <service.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-2 text-lg font-bold text-white sm:text-xl">{service.title}</h3>
                      <p className="text-gray-400 text-sm">{service.description}</p>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-2 flex-1">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm text-gray-300">
                        <span className="mt-1 text-green-400 bg-green-900/10 rounded-full p-1">
                          <Check className="w-4 h-4 text-green-400" />
                        </span>
                        <span className="leading-tight">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <a
                      href="#contact-form"
                      className="block w-full rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 px-4 py-3 text-center font-semibold text-white shadow-lg shadow-purple-500/30 transition-all hover:opacity-95"
                    >
                      Get Quote
                    </a>
                  </div>
                </div>

                {/* Glow effect */}
                <div className={`absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-tl ${service.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-300`}></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
