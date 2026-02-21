import { Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export default function Contact() {
  const { t } = useTranslation();

  return (
    <section id="contact" className="relative py-16 md:py-20 lg:py-24 px-4 bg-gradient-to-br from-gray-50 via-cyan-50 to-blue-50 dark:bg-gradient-to-br dark:from-dark-800 dark:via-cyan-900/10 dark:to-blue-900/10 transition-colors overflow-hidden">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-400/5 dark:bg-cyan-500/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-blue-400/5 dark:bg-blue-500/5 rounded-full blur-3xl -z-10"></div>
      
      {/* Floating Syntax Badges */}
      <motion.div
        className="absolute top-20 right-10 hidden lg:block"
        animate={{ rotate: [0, 5, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex flex-col gap-2">
          <div className="px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/50 backdrop-blur-sm">
            <span className="text-xs font-mono text-blue-400">Email Sync</span>
          </div>
          <div className="px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/50 backdrop-blur-sm">
            <span className="text-xs font-mono text-cyan-400">API Ready</span>
          </div>
        </div>
      </motion.div>
      
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 text-center transition-colors"
        >
          {t('contact.title')}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-base md:text-lg text-gray-600 dark:text-gray-400 mb-12 text-center max-w-2xl mx-auto"
        >
          Let's work together to bring your ideas to life
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Get in Touch
            </h3>
            <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed transition-colors">
              {t('contact.subtitle')}
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-blue-600 to-cyan-900 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-base md:text-lg text-gray-900 dark:text-white font-semibold mb-1 transition-colors">Email</p>
                  <a href="mailto:asyroful.muna12@gmail.com" className="text-sm md:text-base text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors break-all">
                    asyroful.muna12@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-blue-600 to-cyan-900 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-base md:text-lg text-gray-900 dark:text-white font-semibold mb-1 transition-colors">Location</p>
                  <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 transition-colors">Indonesia</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Opportunities Card - Mac Style */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/50 rounded-2xl transition-colors shadow-2xl shadow-gray-900/10 dark:shadow-black/30 overflow-hidden"
          >
            {/* Mac Window Controls */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-200/50 dark:border-gray-700/50 bg-gray-50/50 dark:bg-gray-900/50">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            
            {/* Card Content */}
            <div className="p-6 md:p-8">
              <div className="h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-3 md:mb-4 transition-colors">
                    {t('contact.opportunities.title')}
                  </h3>
                  <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 leading-relaxed mb-6 md:mb-8 transition-colors">
                    {t('contact.opportunities.description')}
                  </p>
                  
                  <div className="space-y-3 mb-6 md:mb-8">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                      <p className="text-sm md:text-base text-gray-700 dark:text-gray-300">{t('contact.opportunities.skill1')}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                      <p className="text-sm md:text-base text-gray-700 dark:text-gray-300">{t('contact.opportunities.skill2')}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                      <p className="text-sm md:text-base text-gray-700 dark:text-gray-300">{t('contact.opportunities.skill3')}</p>
                    </div>
                  </div>
                </div>

                <a
                  href="mailto:asyroful.muna12@gmail.com?subject=New Opportunity"
                  className="w-full bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-3 md:py-3.5 rounded-xl text-sm md:text-base font-semibold transition-all hover:shadow-lg hover:shadow-blue-500/30 text-center"
                >
                  {t('contact.opportunities.button')}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
