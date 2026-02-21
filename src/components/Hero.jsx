import { ArrowRight, Download, Github, Linkedin, Mail, MapPin, Briefcase, Code2, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function Hero() {
  const { t } = useTranslation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const socialLinks = [
    { icon: Github, href: "https://github.com/yourusername", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com/in/yourusername", label: "LinkedIn" },
    { icon: Mail, href: "mailto:asyroful.muna12@gmail.com", label: "Email" },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-4 pt-20 bg-gradient-to-br from-white via-blue-50 to-cyan-50 dark:bg-gradient-to-br dark:from-dark-900 dark:via-blue-900/15 dark:to-cyan-900/10 transition-colors overflow-hidden">
      {/* Animated Background Shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-400 to-blue-300 opacity-20 dark:opacity-10 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-tr from-cyan-400 to-cyan-300 opacity-20 dark:opacity-10 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-gradient-to-br from-purple-400 to-blue-400 opacity-10 dark:opacity-5 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-gradient-to-tl from-cyan-300 to-purple-300 opacity-15 dark:opacity-5 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/5 dark:to-dark-900/20 -z-10" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.1) 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }}></div>

      <div className="max-w-4xl mx-auto w-full">
        <motion.div
          className="text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Content */}
          <div>
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-400/50 mb-4 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span className="text-blue-600 dark:text-blue-400 text-sm font-medium">{t('hero.greeting')}</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight bg-gradient-to-r from-gray-800 via-blue-600 to-cyan-600 dark:from-white dark:via-blue-300 dark:to-cyan-300 bg-clip-text text-transparent">
                {t('hero.title')}
              </h1>
            </motion.div>

            <motion.p variants={itemVariants} className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed max-w-3xl mx-auto">
              {t('hero.subtitle')}
            </motion.p>

            {/* Skills Badges */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-2 mb-10 justify-center">
              {['React', 'Vue.js', 'Go', 'TypeScript', 'Tailwind', 'Node.js', 'PostgreSQL', 'Docker'].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 text-sm font-medium bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-lg text-gray-700 dark:text-gray-300 hover:border-blue-500 dark:hover:border-cyan-500 hover:scale-105 transition-all cursor-default"
                >
                  {skill}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-10 justify-center">
              <a href="#projects" className="relative group bg-gradient-to-br from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-4 rounded-xl font-semibold transition-all hover:shadow-xl hover:shadow-blue-500/40 flex items-center gap-2 overflow-hidden">
                <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                <span className="relative">{t('hero.cta1')}</span>
                <ArrowRight size={20} className="relative group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#contact" className="relative group border-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-cyan-500 text-gray-900 dark:text-white px-8 py-4 rounded-xl font-semibold transition-all hover:bg-gradient-to-br hover:from-blue-500/10 hover:to-cyan-500/10 flex items-center gap-2 backdrop-blur-sm">
                <span className="relative">{t('hero.cta2')}</span>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex items-center gap-4 justify-center">
              <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">Connect:</span>
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-cyan-500 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-cyan-400 transition-all hover:scale-110 hover:shadow-lg"
                  aria-label={social.label}
                >
                  <social.icon size={22} />
                </a>
              ))}
            </motion.div>

            {/* Decorative Code Elements */}
            <motion.div 
              variants={itemVariants}
              className="mt-16 flex items-center justify-between mb-10 gap-6 opacity-40"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="text-blue-500 dark:text-cyan-400"
              >
                <Code2 size={40} />
              </motion.div>
              <div className="text-2xl font-mono text-gray-400">{'{ }'}</div>
            </motion.div>
          </div>
        </motion.div>

        {/* Floating Accent Elements */}
        <motion.div
          className="absolute top-20 right-10 md:right-20"
          animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-20 h-20 rounded-full border-2 border-blue-400/30 dark:border-blue-500/20 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 opacity-20 dark:opacity-10"></div>
          </div>
        </motion.div>

        <motion.div
          className="absolute bottom-32 left-10 md:left-20"
          animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <div className="w-16 h-16 rounded-full border-2 border-cyan-400/30 dark:border-cyan-500/20 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-400 opacity-20 dark:opacity-10"></div>
          </div>
        </motion.div>

        <motion.div
          className="absolute top-1/2 right-1/4 md:right-1/3 hidden lg:block"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <div className="w-24 h-24 border border-dashed border-purple-400/20 dark:border-purple-500/10 rounded-full"></div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-widest">Scroll</p>
        <div className="relative">
          <div className="w-6 h-10 border-2 border-gray-400 dark:border-gray-500 rounded-full flex items-start justify-center pt-2 opacity-70 hover:opacity-100 transition-opacity">
            <div className="w-1 h-2 bg-gradient-to-b from-blue-600 to-cyan-900 rounded-full animate-pulse"></div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

