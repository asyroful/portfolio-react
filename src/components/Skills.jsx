import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { skillsData } from '../data/skills';

export default function Skills() {
  const { i18n } = useTranslation();
  const currentSkills = skillsData[i18n.language];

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
    <section id="skills" className="relative py-20 px-4 bg-gradient-to-br from-white via-indigo-50/30 to-purple-50/20 dark:bg-gradient-to-br dark:from-dark-900 dark:via-indigo-900/10 dark:to-purple-900/10 transition-colors overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-400/5 dark:bg-indigo-500/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-purple-400/5 dark:bg-purple-500/5 rounded-full blur-3xl -z-10"></div>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 transition-colors">
            Skills &<span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"> Expertise</span>
          </h2>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Frontend Skills */}
          <motion.div
            variants={itemVariants}
            className="bg-dark-800 border border-gray-700 hover:border-blue-500/50 p-8 rounded-xl transition-all"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Frontend</h3>
            <div className="space-y-4">
              {currentSkills.frontend.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300 font-semibold">{skill.name}</span>
                    <span className="text-blue-400 font-semibold">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-600 to-cyan-900 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Backend Skills */}
          <motion.div
            variants={itemVariants}
            className="bg-dark-800 border border-gray-700 hover:border-blue-500/50 p-8 rounded-xl transition-all"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Backend</h3>
            <div className="space-y-4">
              {currentSkills.backend.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300 font-semibold">{skill.name}</span>
                    <span className="text-blue-400 font-semibold">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-600 to-cyan-900 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Tools */}
          <motion.div
            variants={itemVariants}
            className="bg-dark-800 border border-gray-700 hover:border-blue-500/50 p-8 rounded-xl transition-all"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Tools</h3>
            <div className="space-y-4">
              {currentSkills.tools.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300 font-semibold">{skill.name}</span>
                    <span className="text-blue-400 font-semibold">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-600 to-cyan-900 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
