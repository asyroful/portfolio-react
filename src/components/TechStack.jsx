import { motion } from 'framer-motion';
import { Code2, FileCode, Network, Server } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import { techStackData } from '../data/techStack';

const iconMap = {
  Code2,
  FileCode,
  Network,
  Server,
};

export default function TechStack() {
  const { i18n, t } = useTranslation();
  const [currentTechStack, setCurrentTechStack] = useState(techStackData[i18n.language]);

  useEffect(() => {
    setCurrentTechStack(techStackData[i18n.language] || techStackData['en']);
  }, [i18n.language]);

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
    <section id="techstack" className="relative py-20 px-4 bg-gradient-to-br from-gray-50 via-purple-50 to-blue-50 dark:bg-gradient-to-br dark:from-dark-900 dark:via-purple-900/10 dark:to-blue-900/10 transition-colors overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-400/5 dark:bg-purple-500/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-400/5 dark:bg-blue-500/5 rounded-full blur-3xl -z-10"></div>
      
      {/* Floating Tech Badges */}
      <motion.div
        className="absolute top-32 left-10 hidden lg:block"
        animate={{ rotate: [0, 5, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex flex-col gap-3">
          <div className="px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/50 backdrop-blur-sm">
            <span className="text-xs font-mono text-blue-400">React</span>
          </div>
          <div className="px-4 py-2 rounded-full bg-purple-500/20 border border-purple-400/50 backdrop-blur-sm">
            <span className="text-xs font-mono text-purple-400">Node.js</span>
          </div>
          <div className="px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-400/50 backdrop-blur-sm">
            <span className="text-xs font-mono text-cyan-400">Go</span>
          </div>
        </div>
      </motion.div>

      {/* Floating Tech Badges 2 */}
      <motion.div
        className="absolute bottom-40 right-10 hidden lg:block"
        animate={{ rotate: [0, -5, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
      >
        <div className="flex flex-col gap-3">
          <div className="px-4 py-2 rounded-full bg-green-500/20 border border-green-400/50 backdrop-blur-sm">
            <span className="text-xs font-mono text-green-400">Redux</span>
          </div>
          <div className="px-4 py-2 rounded-full bg-pink-500/20 border border-pink-400/50 backdrop-blur-sm">
            <span className="text-xs font-mono text-pink-400">TypeScript</span>
          </div>
          <div className="px-4 py-2 rounded-full bg-orange-500/20 border border-orange-400/50 backdrop-blur-sm">
            <span className="text-xs font-mono text-orange-400">WebSocket</span>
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
            {t('techstack.heading')} <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">{t('techstack.subheading')}</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg transition-colors">
            {t('techstack.description')}
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {Object.values(currentTechStack).map((category, index) => {
            const Icon = iconMap[category.icon];
            return (
              <motion.div
                key={category.title}
                variants={itemVariants}
                className="bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-gray-700 hover:border-blue-500/50 rounded-xl p-6 hover:shadow-lg hover:shadow-blue-500/10 transition-all"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-blue-500/20">
                    <Icon size={24} className="text-blue-400" />
                  </div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-white transition-colors">{category.title}</h3>
                </div>

                <div className="space-y-3">
                  {category.technologies.map((tech) => (
                    <div
                      key={tech.name}
                      className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-dark-700 hover:bg-gray-200 dark:hover:bg-dark-600 transition-colors border border-gray-200 dark:border-gray-700 hover:border-blue-500/50"
                    >
                      <p className="text-gray-700 dark:text-gray-300 font-medium text-sm transition-colors">{tech.name}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
