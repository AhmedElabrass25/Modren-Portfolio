import React from "react";
import { Github, Linkedin, MessageCircle, Heart } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        
        <div className="text-slate-600 dark:text-slate-400 text-sm">
          © {new Date().getFullYear()} Ahmed Elabrass. All rights reserved.
        </div>

        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 text-sm">
            Made with <Heart size={16} className="text-red-500 fill-red-500" /> using React & Tailwind
        </div>

        <div className="flex items-center gap-4">
             <a href="https://github.com/AhmedElabrass25" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/ahmed-elabrass012" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                <Linkedin size={20} />
            </a>

            <a href="https://wa.me/201208448553" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-green-500 transition-colors">
                <MessageCircle size={20} />
            </a>
        </div>
      </div>
    </footer>
  );
};
