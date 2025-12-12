import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, MessageCircle, Mail, FileText } from "lucide-react";

import AhmedImage from "../assets/ahmedimage.jpg";


export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative py-36 overflow-hidden bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-1/2 -left-1/2 w-[1000px] h-[1000px] bg-primary-400/20 dark:bg-primary-900/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            rotate: [0, -60, 0],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -bottom-1/2 -right-1/2 w-[800px] h-[800px] bg-secondary-400/20 dark:bg-secondary-900/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row md:justify-between items-center gap-12">

        {/* Text Content */}
        <div className="flex-1 text-center md:text-left z-10">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="text-lg md:text-xl font-semibold text-primary-600 dark:text-secondary-400 mb-2"
          >
            Hello, I'm
          </motion.h2>
          
          <div className="overflow-hidden">
            <motion.h1 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: "circOut" }}
              className="text-4xl md:text-6xl font-bold text-slate-800 dark:text-white mb-4 leading-tight"
            >
              Ahmed Elabrass
            </motion.h1>
          </div>
          
          <motion.h3 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-2xl md:text-3xl font-medium text-slate-600 dark:text-slate-300 mb-6"
          >
            Frontend Developer
          </motion.h3>
          
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-slate-600 dark:text-slate-400 text-lg mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed"
          >
            I build modern, clean, and responsive web applications using React, Next.js, JavaScript, Redux Toolkit, Tailwind, and more. I focus on creating fast, user-friendly interfaces.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex flex-wrap justify-center md:justify-start gap-4"
          >
            <a 
              href="#contact" 
              className="px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-full font-medium transition-all shadow-lg hover:shadow-primary-500/25 hover:scale-105 active:scale-95"
            >
              Contact Me
            </a>
            <a 
              href="/resume.pdf" 
              download
              className="px-8 py-3 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-primary-600 dark:hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 rounded-full font-medium transition-all shadow-sm hover:shadow-md flex items-center gap-2 hover:scale-105 active:scale-95"
            >
              <FileText size={20} />
              Resume
            </a>

            <div className="flex items-center gap-4 px-4">
              <a href="https://github.com/AhmedElabrass25" target="_blank" rel="noopener noreferrer" className="text-slate-600 dark:text-slate-400 hover:text-black dark:hover:text-white transition-colors hover:scale-110 transform">
                <Github size={24} />
              </a>
              <a href="https://www.linkedin.com/in/ahmed-elabrass012" target="_blank" rel="noopener noreferrer" className="text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors hover:scale-110 transform">
                <Linkedin size={24} />
              </a>
               <a href="https://wa.me/201208448553" target="_blank" rel="noopener noreferrer" className="text-slate-600 dark:text-slate-400 hover:text-green-500 transition-colors hover:scale-110 transform">
                <MessageCircle size={24} />
              </a>
              <a href="mailto:ahmedelabrass2030@gmail.com" className="text-slate-600 dark:text-slate-400 hover:text-red-500 transition-colors hover:scale-110 transform">
                <Mail size={24} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Hero Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="flex-1 flex justify-center md:justify-end z-10"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 group">
            <div className="absolute inset-0 bg-primary-600 dark:bg-secondary-500 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 animate-pulse"></div>
            {/* User Image */}
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl transition-transform duration-500 hover:scale-105">
               <img 
                 src={AhmedImage} 
                 alt="Ahmed Elabrass" 
                 className="w-full h-full object-cover object-center"
               />
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

