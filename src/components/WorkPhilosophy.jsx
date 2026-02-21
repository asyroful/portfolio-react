import { motion } from 'framer-motion';
import { Zap, Shield, Rss } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { workPhilosophy } from '../data/workPhilosophy';

const iconMap = {
  Zap,
  Shield,
  Rss,
};

export default function WorkPhilosophy() {
  const { t, i18n } = useTranslation();
  const currentPhilosophy = workPhilosophy[i18n.language];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="philosophy" className="relative py-20 px-4 bg-gradient-to-br from-white via-teal-50 to-blue-50 dark:bg-gradient-to-br dark:from-dark-800 dark:via-teal-900/10 dark:to-blue-900/10 transition-colors overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 bg-teal-400/5 dark:bg-teal-500/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-emerald-400/5 dark:bg-emerald-500/5 rounded-full blur-3xl -z-10"></div>
      
      {/* Mac-style Code Editor Ornament */}
      <motion.div
        className="absolute top-10 left-10 hidden lg:block"
        animate={{ y: [0, 10, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="bg-gray-900/80 dark:bg-gray-950/90 backdrop-blur-md rounded-lg border border-gray-700/50 dark:border-gray-700/70 overflow-hidden shadow-2xl shadow-teal-500/10 w-72">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-700/50 bg-gradient-to-r from-gray-800 to-gray-900">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-xs text-gray-400 ml-2 font-mono">philosophy.ts</span>
          </div>
          <div className="p-3 font-mono text-xs leading-relaxed text-gray-300 bg-gray-900/50">
            <div><span className="text-purple-400">interface</span> <span className="text-cyan-300">Philosophy</span> <span className="text-gray-400">{`{`}</span></div>
            <div className="ml-4"><span className="text-orange-400">performance</span><span className="text-gray-400">:</span> <span className="text-blue-400">true</span><span className="text-gray-400">;</span></div>
            <div className="ml-4"><span className="text-orange-400">typeSafe</span><span className="text-gray-400">:</span> <span className="text-blue-400">true</span><span className="text-gray-400">;</span></div>
            <div className="ml-4"><span className="text-orange-400">realtime</span><span className="text-gray-400">:</span> <span className="text-blue-400">true</span><span className="text-gray-400">;</span></div>
            <div><span className="text-gray-400">{`}`}</span></div>
          </div>
        </div>
      </motion.div>
      
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 transition-colors">
            {t('philosophy.title')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg transition-colors">
            Core principles that guide every project I undertake
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {currentPhilosophy.map((philosophy, index) => {
            const Icon = iconMap[philosophy.icon];
            return (
              <motion.div
                key={philosophy.id}
                variants={itemVariants}
                className="group relative"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${philosophy.color} rounded-xl opacity-0 group-hover:opacity-10 transition-opacity blur-xl`} />
                <div className="relative bg-white dark:bg-dark-900 border border-gray-200 dark:border-gray-700 group-hover:border-blue-500/50 rounded-xl p-8 transition-all h-full dark:group-hover:border-blue-500/50">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 bg-gradient-to-r ${philosophy.color}`}>
                    <Icon size={32} className="text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 transition-colors">
                    {philosophy.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed transition-colors">
                    {philosophy.description}
                  </p>

                  {/* Accent Line */}
                  <div className={`h-1 w-12 mx-0 mt-6 rounded-full bg-gradient-to-r ${philosophy.color}`} />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
