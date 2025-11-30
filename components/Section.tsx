import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface SectionProps {
  id: string;
  title: string;
  icon?: LucideIcon;
  children: ReactNode;
  className?: string;
}

export const Section: React.FC<SectionProps> = ({ id, title, icon: Icon, children, className = "" }) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`py-12 md:py-16 scroll-mt-20 ${className}`}
    >
      <div className="flex items-center gap-3 mb-8 md:mb-10">
        <div className="p-2 bg-blue-100 rounded-lg text-blue-600 shadow-sm">
          {Icon && <Icon size={24} />}
        </div>
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-800 tracking-wide">
          {title}
        </h2>
        <div className="flex-1 h-px bg-gradient-to-r from-blue-200 to-transparent ml-4" />
      </div>
      {children}
    </motion.section>
  );
};