import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function About() {
  const { t } = useTranslation();

  const stats = [
    { value: "15+", label: "Projects Delivered" },
    { value: "5+", label: "Years Experience" },
    { value: "100+", label: "Happy Clients" },
    { value: "10+", label: "Tech Stacks" },
  ];

  return (
    <section id="about" className="relative py-20 px-4 bg-gradient-to-br from-gray-50 via-rose-50/30 to-pink-50/20 dark:bg-gradient-to-br dark:from-dark-900 dark:via-rose-900/10 dark:to-pink-900/10 transition-colors overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 bg-rose-400/5 dark:bg-rose-500/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-pink-400/5 dark:bg-pink-500/5 rounded-full blur-3xl -z-10"></div>
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-12 text-center transition-colors"
        >
          About <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Me</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex items-center justify-center"
          >
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
              alt="Profile"
              className="w-80 h-80 rounded-2xl object-cover shadow-2xl border border-blue-500/20"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-700 dark:text-gray-300 text-lg mb-6 leading-relaxed transition-colors">
              I'm Muhammad Asyroful, a Fullstack-oriented Frontend Engineer with 3 years of experience building scalable web applications. My expertise spans React, Vue, TypeScript, and Go, allowing me to architect solutions from frontend UI to backend APIs.
            </p>

            <p className="text-gray-700 dark:text-gray-300 text-lg mb-8 leading-relaxed transition-colors">
              I specialize in performance optimization, real-time systems, and clean architecture. Every line of code I write prioritizes type safety, maintainability, and user experience. When I'm not coding, I contribute to open-source projects and write about web development trends.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gray-100 dark:bg-dark-800 border border-gray-200 dark:border-gray-700 p-4 rounded-lg hover:border-blue-500/50 transition-colors"
                >
                  <p className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">{stat.value}</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mt-2 transition-colors">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

