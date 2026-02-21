import { useState } from 'react';
import * as Icons from 'lucide-react';
import { Lightbulb, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { projectsData } from '../data/projects';

const getIconComponent = (iconName) => {
  return Icons[iconName] || null;
};

export default function Projects() {
  const { t, i18n } = useTranslation();
  const [selectedProject, setSelectedProject] = useState(null);

  const currentProjects = projectsData[i18n.language];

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
    <section id="projects" className="relative py-20 px-4 bg-gradient-to-br from-gray-50 via-blue-50 to-cyan-50 dark:bg-gradient-to-br dark:from-dark-800 dark:via-blue-900/10 dark:to-cyan-900/10 transition-colors overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/5 dark:bg-blue-500/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-cyan-400/5 dark:bg-cyan-500/5 rounded-full blur-3xl -z-10"></div>
      
      {/* Mac-style Code Editor Ornament */}
      <motion.div
        className="absolute top-20 right-10 hidden lg:block"
        animate={{ y: [0, -10, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="bg-gray-900/80 dark:bg-gray-950/90 backdrop-blur-md rounded-lg border border-gray-700/50 dark:border-gray-700/70 overflow-hidden shadow-2xl shadow-blue-500/10 w-72">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-700/50 bg-gradient-to-r from-gray-800 to-gray-900">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-xs text-gray-400 ml-2 font-mono">projects.ts</span>
          </div>
          <div className="p-3 font-mono text-xs leading-relaxed text-gray-300 bg-gray-900/50">
            <div><span className="text-purple-400">const</span> <span className="text-cyan-300">projects</span> <span className="text-gray-400">=</span> [</div>
            <div className="ml-4"><span className="text-gray-400">{'{'}</span><div className="ml-4"><span className="text-orange-400">id</span><span className="text-gray-400">:</span> <span className="text-blue-400">1</span><span className="text-gray-400">,</span></div></div>
            <div className="ml-4"><div className="ml-4"><span className="text-orange-400">title</span><span className="text-gray-400">:</span> <span className="text-green-400">"HRIS"</span></div></div>
            <div className="ml-4"><span className="text-gray-400">{'}'}</span></div>
            <div><span className="text-gray-400">]</span></div>
          </div>
        </div>
      </motion.div>
      
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30">
            <Lightbulb size={16} className="text-blue-400" />
            <span className="text-blue-400 text-sm font-medium">{t('projects.badge')}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 transition-colors">
            {t('projects.title')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg transition-colors">
            {t('projects.description')}
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {currentProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl border border-gray-200/50 dark:border-gray-700/50 hover:border-blue-500/50 dark:hover:border-cyan-500/50 transition-all overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              {/* Mac Window Controls */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-200/50 dark:border-gray-700/50 bg-gray-50/50 dark:bg-gray-900/50">
                <div className="w-3 h-3 rounded-full bg-red-500 opacity-60 group-hover:opacity-100 transition-opacity"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500 opacity-60 group-hover:opacity-100 transition-opacity"></div>
                <div className="w-3 h-3 rounded-full bg-green-500 opacity-60 group-hover:opacity-100 transition-opacity"></div>
                <span className="text-xs text-gray-500 dark:text-gray-400 ml-2 font-mono truncate">{project.title.toLowerCase().replace(/\s+/g, '-')}.app</span>
              </div>

              {/* Card Content */}
              <div className="p-6">
                {/* Icon */}
                <div className="flex gap-4 items-center">
                  <div className="w-20 h-20 flex-shrink-0 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-900 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-blue-500/30">
                    {getIconComponent(project.icon) && 
                      (() => {
                        const IconComponent = getIconComponent(project.icon);
                        return <IconComponent size={40} className="text-white" />;
                      })()
                    }
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-600">
                    {project.title}
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2 transition-colors">
                  {project.shortDesc}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 transition-colors font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="text-xs px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-gray-700/30 text-gray-600 dark:text-gray-400">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>

                {/* View Details Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(project);
                  }}
                  className="w-full mt-2 py-2.5 px-4 bg-gray-100 dark:bg-gray-700/50 hover:bg-blue-500 dark:hover:bg-blue-600 text-gray-700 dark:text-gray-300 hover:text-white rounded-xl text-sm font-semibold transition-all group-hover:bg-blue-500 group-hover:text-white"
                >
                  View Details (S.T.A.R)
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header - Mac Style */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
                <div className="flex items-center gap-3">
                  <div className="items-center gap-2 hidden md:flex">
                    <div className="w-3 h-3 rounded-full bg-red-500 cursor-pointer hover:brightness-110" onClick={() => setSelectedProject(null)}></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{selectedProject.title}</span>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <X size={20} className="text-gray-500 dark:text-gray-400" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
                {/* and Title */}

                {/* STAR Method */}
                <div className="space-y-4">
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Project Details (S.T.A.R Method)</h4>
                  <p className="text-gray-900 text-sm dark:text-gray-300 mb-4">
                    {selectedProject.shortDesc}
                  </p>

                  {/* Tech Stack */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-3 py-1.5 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
                    <p className="text-blue-700 dark:text-blue-400 font-semibold text-sm mb-2 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs font-bold">S</span>
                      Situation
                    </p>
                    <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                      {selectedProject.description.situation}
                    </p>
                  </div>

                  <div className="bg-cyan-50 dark:bg-cyan-900/20 rounded-xl p-4 border border-cyan-200 dark:border-cyan-800">
                    <p className="text-cyan-700 dark:text-cyan-400 font-semibold text-sm mb-2 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-cyan-500 text-white flex items-center justify-center text-xs font-bold">T</span>
                      Task
                    </p>
                    <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                      {selectedProject.description.task}
                    </p>
                  </div>

                  <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-4 border border-purple-200 dark:border-purple-800">
                    <p className="text-purple-700 dark:text-purple-400 font-semibold text-sm mb-2 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-purple-500 text-white flex items-center justify-center text-xs font-bold">A</span>
                      Action
                    </p>
                    <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                      {selectedProject.description.action}
                    </p>
                  </div>

                  <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 border border-green-200 dark:border-green-800">
                    <p className="text-green-700 dark:text-green-400 font-semibold text-sm mb-2 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center text-xs font-bold">R</span>
                      Result
                    </p>
                    <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                      {selectedProject.description.result}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
