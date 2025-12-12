import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "../../types";

import { X, ExternalLink } from "lucide-react";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden border border-slate-200 dark:border-slate-800"
        >
          <div className="relative h-64 sm:h-80">
            <img 
              src={project.image} 
              alt={project.name} 
              className="w-full h-full object-cover"
            />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors"
            >
              <X size={20} />
            </button>
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
              <h3 className="text-2xl font-bold text-white">{project.name}</h3>
              <p className="text-slate-200 capitalize">{project.category.replace(/&/g, ' & ')}</p>
            </div>
          </div>
          
          <div className="p-6">
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              {project.desc}
            </p>
            
            <div className="flex justify-end gap-3">
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-full font-medium transition-colors"
              >
                Live Demo <ExternalLink size={18} />
              </a>

            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
