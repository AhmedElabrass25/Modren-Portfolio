import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin, MessageCircle } from "lucide-react";

export const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Construct mailto link
        const subject = `Portfolio Contact from ${formData.name}`;
        const body = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;
        window.location.href = `mailto:ahmedelabrass2030@gmail.com?subject=${subject}&body=${body}`;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-4">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-primary-600 dark:bg-secondary-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Have a project in mind or just want to say hi? Feel free to verify out to me.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary-100 dark:bg-slate-800 text-primary-600 dark:text-secondary-400 rounded-lg">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-1">Location</h3>
                <p className="text-slate-600 dark:text-slate-400">Samanoud, Gharbia, Egypt</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary-100 dark:bg-slate-800 text-primary-600 dark:text-secondary-400 rounded-lg">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-1">Email</h3>
                <a href="mailto:ahmedelabrass2030@gmail.com" className="text-slate-600 dark:text-slate-400 hover:text-primary-600 transition-colors">
                  ahmedelabrass2030@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary-100 dark:bg-slate-800 text-primary-600 dark:text-secondary-400 rounded-lg">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-1">Phone</h3>
                <a href="tel:+201208448553" className="text-slate-600 dark:text-slate-400 hover:text-primary-600 transition-colors">
                  +20 120 844 8553
                </a>
              </div>
            </div>

             <div className="pt-8">
                 <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">Follow Me</h3>
                 <div className="flex gap-4">
                     <a href="https://github.com/AhmedElabrass25" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-600 dark:text-slate-400 hover:bg-black hover:text-white transition-colors">
                         <Github size={20} />
                     </a>
                     <a href="https://www.linkedin.com/in/ahmed-elabrass012" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-600 dark:text-slate-400 hover:bg-primary-600 hover:text-white transition-colors">
                         <Linkedin size={20} />
                     </a>
                      <a href="https://wa.me/201208448553" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-600 dark:text-slate-400 hover:bg-green-500 hover:text-white transition-colors">
                         <MessageCircle size={20} />
                     </a>
                 </div>
             </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-slate-50 dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
            <div className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary-600 outline-none transition-colors text-slate-800 dark:text-slate-200"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary-600 outline-none transition-colors text-slate-800 dark:text-slate-200"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary-600 outline-none transition-colors text-slate-800 dark:text-slate-200 resize-none"
                  placeholder="Your message..."
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 px-6 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium flex items-center justify-center gap-2 transition-colors shadow-lg hover:shadow-primary-500/25"
              >
                Send Message <Send size={18} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>

  );
};
