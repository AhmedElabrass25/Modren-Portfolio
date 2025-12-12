import React from "react";
import { motion } from "framer-motion";
import type { Project } from "../../types";

import { Eye } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  onClick: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 dark:border-slate-800 group"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={project.image} 
          alt={project.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button
            onClick={() => onClick(project)}
            className="px-6 py-2 bg-white text-slate-900 rounded-full font-medium flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
          >
            <Eye size={18} /> View Details
          </button>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white line-clamp-1">{project.name}</h3>
        </div>
        <p className="text-xs font-semibold text-primary-600 dark:text-secondary-400 capitalize mb-3">
            {project.category.replace(/&/g, ' & ')}
        </p>

        <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2">
          {project.desc}
        </p>
      </div>
    </motion.div>
  );
};
