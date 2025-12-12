import React from "react";
import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { certifications } from "../data/certifications";

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-20 bg-slate-50 dark:bg-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-4">
            Certifications
          </h2>
          <div className="w-20 h-1 bg-primary-600 dark:bg-secondary-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Credentials and qualifications I've earned.
          </p>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {certifications.map((cert) => (
            <motion.div
              key={cert.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0 }
              }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-md border border-slate-100 dark:border-slate-700 hover:shadow-xl hover:shadow-primary-500/10 hover:border-primary-200 dark:hover:border-primary-800 transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-primary-50 dark:bg-slate-800 text-primary-600 dark:text-secondary-400 rounded-lg group-hover:bg-primary-600 group-hover:text-white transition-colors">
                  <Award size={24} />
                </div>
                 <a 
                  href={cert.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-primary-600 transition-colors"
                  aria-label="View Certificate"
                >
                  <ExternalLink size={20} />
                </a>
              </div>
              
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-secondary-400 transition-colors">
                {cert.name}
              </h3>
              
              <div className="flex justify-between items-center text-sm text-slate-500 dark:text-slate-400">
                <span className="font-medium">{cert.issuer}</span>
                <span>{cert.date}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
