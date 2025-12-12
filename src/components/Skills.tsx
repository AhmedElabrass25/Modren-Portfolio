import React from "react";
import { motion } from "framer-motion";

const skills = [
  "HTML", "CSS", "JavaScript", "ReactJS", "Next.js", 
  "Redux Toolkit", "Tailwind CSS", "Bootstrap", "Material UI", 
  "Strapi", "PHP", "MySQL", "Framer Motion"
];

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-4">
            My Skills
          </h2>
          <div className="w-20 h-1 bg-primary-600 dark:bg-secondary-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Technologies I work with to build modern web applications.
          </p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 }
              }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6 text-center shadow-sm hover:shadow-lg hover:shadow-primary-500/10 transition-all border border-slate-100 dark:border-slate-700 group cursor-default"
            >
              <h3 className="font-medium text-slate-700 dark:text-slate-300 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                {skill}
              </h3>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
