import { motion } from "motion/react";
import {
  Target,
  Users,
  BadgeCheck,
  Zap,
  CheckCircle2,
} from "lucide-react";
import teamImage from "../../assets/team.jpg";

export function About() {
  const highlights = [
    { title: "Fast", subtitle: "Delivery" },
    { title: "SEO", subtitle: "Optimized" },
    { title: "Mobile", subtitle: "Friendly" },
    { title: "24/7", subtitle: "Support" },
  ];

  const values = [
    {
      icon: Target,
      title: "Goal Focused",
      description: "Websites and apps built to generate leads and drive real business growth.",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Experienced designers and developers focused on clean UI and performance.",
    },
    {
      icon: BadgeCheck,
      title: "Trusted Quality",
      description: "Reliable delivery, scalable solutions and long-term support.",
    },
    {
      icon: Zap,
      title: "Fast Execution",
      description: "Quick turnaround with transparent communication at every step.",
    },
  ];

  return (
    <section className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24">
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-slate-950 via-[#081436] to-slate-950" />
      <div className="pointer-events-none absolute -left-24 top-28 z-0 h-72 w-72 rounded-full bg-purple-600/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-20 z-0 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-14"
        >
          <h2 className="mb-4 bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-3xl font-bold text-transparent sm:mb-5 sm:text-4xl md:text-6xl">
            About Webelix Studio
          </h2>
          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
            Crafting scalable websites, intuitive apps, strategic marketing, and strong brand identities that help businesses stand out and succeed.
          </p>
        </motion.div>

        <div className="grid items-start gap-8 md:grid-cols-2 md:gap-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <img
              src={teamImage}
              alt="Webelix Studio team"
              className="h-[320px] w-full rounded-3xl border border-slate-700/70 object-cover shadow-xl shadow-black/30 sm:h-[380px] md:h-[420px]"
            />
            <p className="mt-4 text-center text-sm text-slate-400">
              A team focused on strategy, design and performance.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="pt-1"
          >
            <h3 className="mb-4 text-3xl font-bold leading-tight text-white sm:mb-5 sm:text-4xl lg:text-5xl">
              Who We Are
            </h3>
            <p className="mb-4 text-base leading-relaxed text-slate-300 sm:mb-5 sm:text-lg">
              We help businesses build a strong online presence through website development, UI/UX design and SEO.
            </p>
            <p className="mb-6 text-base leading-relaxed text-slate-300 sm:mb-8 sm:text-lg">
              Our goal is simple: deliver fast, mobile-friendly and conversion-focused digital products that bring real customers.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-700/70 bg-slate-900/70 px-4 py-3 shadow-lg shadow-black/20 backdrop-blur-sm"
                >
                  <p className="text-2xl font-bold text-cyan-300 sm:text-3xl">{item.title}</p>
                  <p className="text-sm text-slate-400">{item.subtitle}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid gap-5 md:mt-14 md:grid-cols-2 xl:grid-cols-4">
          {values.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-black/20 backdrop-blur-sm"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500/15 text-cyan-300">
                <item.icon className="h-6 w-6" />
              </div>
              <h4 className="mb-2 text-2xl font-bold text-white">{item.title}</h4>
              <p className="text-base leading-relaxed text-slate-300">{item.description}</p>
              <div className="mt-4 flex items-center gap-2 text-sm font-medium text-cyan-300">
                <CheckCircle2 className="h-4 w-4" />
                Result Oriented
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
