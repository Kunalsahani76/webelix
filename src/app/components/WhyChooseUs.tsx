import { motion } from "motion/react";
import { Zap, DollarSign, Users, Headphones } from "lucide-react";

const benefits = [
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Quick turnaround times without compromising quality",
    color: "text-yellow-400",
    bgGradient: "from-yellow-500/20 to-orange-500/20",
  },
  {
    icon: DollarSign,
    title: "Affordable Pricing",
    description: "Premium services at startup-friendly prices",
    color: "text-green-400",
    bgGradient: "from-green-500/20 to-emerald-500/20",
  },
  {
    icon: Users,
    title: "Creative Team",
    description: "Talented designers, developers, and content creators",
    color: "text-purple-400",
    bgGradient: "from-purple-500/20 to-pink-500/20",
  },
  {
    icon: Headphones,
    title: "Full Digital Support",
    description: "24/7 support for all your digital needs",
    color: "text-cyan-400",
    bgGradient: "from-cyan-500/20 to-blue-500/20",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative px-4 py-16 sm:px-6 sm:py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-blue-950/30 to-slate-950"></div>

      {/* Decorative glow */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center sm:mb-16"
        >
          <h2 className="mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-3xl font-bold text-transparent sm:mb-6 sm:text-5xl md:text-6xl">
            Why Choose Us
          </h2>
          <p className="mx-auto max-w-2xl text-base text-gray-400 sm:text-xl">
            We're not just another agency—we're your growth partners
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full mt-6"></div>
        </motion.div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="group relative"
            >
              <div className="relative h-full overflow-hidden rounded-2xl border border-slate-700/50 bg-slate-900/50 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:border-slate-600/50 sm:p-8">
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${benefit.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

                {/* Content */}
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 mb-6 group-hover:scale-110 transition-transform duration-300">
                    <benefit.icon className={`w-10 h-10 ${benefit.color}`} />
                  </div>

                  <h3 className="mb-4 text-xl font-bold text-white sm:text-2xl">
                    {benefit.title}
                  </h3>

                  <p className="text-gray-400 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>

                {/* Glow effect */}
                <div className={`absolute -bottom-10 left-1/2 transform -translate-x-1/2 w-32 h-32 bg-gradient-to-t ${benefit.bgGradient} rounded-full blur-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-300`}></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-14 grid grid-cols-2 gap-6 sm:gap-8 md:mt-20 md:grid-cols-4"
        >
          {[
            { number: "150+", label: "Projects Completed" },
            { number: "95%", label: "Client Satisfaction" },
            { number: "50+", label: "Happy Clients" },
            { number: "24/7", label: "Support Available" },
          ].map((stat, index) => (
            <div key={stat.label} className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2"
              >
                {stat.number}
              </motion.div>
              <div className="text-gray-400 text-sm md:text-base">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
