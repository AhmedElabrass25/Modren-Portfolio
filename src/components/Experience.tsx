import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";
import { experiences } from "../data/experience";

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-4">
            Experience
          </h2>
          <div className="w-20 h-1 bg-primary-600 dark:bg-secondary-500 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-3xl mx-auto">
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
            className="relative border-l-2 border-slate-200 dark:border-slate-700 ml-3 md:ml-6 space-y-12"
          >
            {experiences.map((exp) => (
              <motion.div
                key={exp.id}
                variants={{
                  hidden: { opacity: 0, x: -30 },
                  show: { opacity: 1, x: 0 }
                }}
                className="relative pl-8 md:pl-12"
              >
                {/* Dot */}
                <span className="absolute -left-[9px] top-0 p-1 bg-white dark:bg-slate-900 border-2 border-primary-600 dark:border-secondary-500 rounded-full">
                   <div className="w-2 h-2 bg-primary-600 dark:bg-secondary-500 rounded-full"></div>
                </span>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                    <Briefcase size={20} className="text-primary-600 dark:text-secondary-400" />
                    {exp.role}
                  </h3>
                  <span className="text-sm font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-1 sm:mt-0">
                    <Calendar size={16} />
                    {exp.date}
                  </span>
                </div>
                
                <p className="text-lg font-medium text-primary-600 dark:text-secondary-400 mb-2">
                  {exp.company}
                </p>
                <ul className="list-disc list-outside ml-4 space-y-2 text-slate-600 dark:text-slate-400 leading-relaxed">
                  {exp.description.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
