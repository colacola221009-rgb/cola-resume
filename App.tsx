import React, { useRef, useState, useEffect } from 'react';
import { 
  Briefcase, 
  GraduationCap, 
  BookOpen, 
  Award, 
  Code2, 
  Mail, 
  Phone, 
  Download, 
  ChevronUp,
  MapPin,
  AppWindow,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { RESUME_DATA } from './constants';
import { Section } from './components/Section';
import { Typewriter } from './components/Typewriter';

// Declare html2pdf for TypeScript since it is loaded via CDN
declare const html2pdf: any;

export default function App() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDownload = () => {
    const element = document.getElementById('resume-content');
    if (!element || typeof html2pdf === 'undefined') {
      window.print(); // Fallback
      return;
    }

    const opt = {
      margin: 0,
      filename: `Cao_Leyuan_Resume.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { label: '教育', id: 'education' },
    { label: '实习', id: 'experience' },
    { label: '科研', id: 'research' },
    { label: '活动', id: 'leadership' },
    { label: '技能', id: 'skills' },
    { label: '作品集', id: 'portfolio' },
  ];

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Sticky Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 no-print ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-soft py-3' : 'bg-transparent py-5'
      }`}>
        <div className="max-w-5xl mx-auto px-6 flex justify-between items-center">
          <div className="text-xl font-serif font-bold text-blue-600 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            CLY.
          </div>
          <div className="hidden md:flex gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-slate-600 hover:text-blue-600 font-medium transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </div>
          <button 
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full shadow-lg hover:shadow-blue-300/50 hover:-translate-y-0.5 transition-all duration-300 active:scale-95"
          >
            <Download size={16} />
            <span className="text-sm font-medium">Download PDF</span>
          </button>
        </div>
      </nav>

      {/* Main Content Area - ID for PDF generation */}
      <main id="resume-content" className="pt-24 pb-20 px-4 md:px-8 max-w-5xl mx-auto bg-white min-h-screen shadow-2xl shadow-slate-200/50 my-0 md:my-10 print:my-0 print:shadow-none print:pt-0">
        
        {/* Header / Hero */}
        <header className="flex flex-col-reverse md:flex-row gap-8 items-center justify-between border-b border-slate-100 pb-12 mb-12 print:flex-row print:pb-6 print:mb-6">
          <div className="flex-1 space-y-4 text-center md:text-left print:text-left">
             <div className="h-12 md:h-16 flex items-center justify-center md:justify-start">
               <h1 className="text-4xl md:text-5xl font-serif font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 via-blue-800 to-slate-800 pb-2">
                 <Typewriter 
                   texts={["曹乐远 个人简历", "数据分析 / 商业分析"]} 
                   className="min-w-[200px]"
                 />
               </h1>
             </div>
             
             <div className="flex flex-col md:flex-row gap-4 md:gap-8 justify-center md:justify-start text-slate-600 mt-4">
               <a href={`mailto:${RESUME_DATA.personalInfo.email}`} className="flex items-center gap-2 hover:text-blue-600 transition-colors group">
                 <div className="p-2 bg-slate-50 rounded-full group-hover:bg-blue-50 transition-colors">
                   <Mail size={16} />
                 </div>
                 <span>{RESUME_DATA.personalInfo.email}</span>
               </a>
               <div className="flex items-center gap-2 hover:text-blue-600 transition-colors group">
                 <div className="p-2 bg-slate-50 rounded-full group-hover:bg-blue-50 transition-colors">
                   <Phone size={16} />
                 </div>
                 <span>{RESUME_DATA.personalInfo.phone}</span>
               </div>
             </div>
          </div>

          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-blue-100 rounded-full blur-2xl opacity-40 animate-pulse"></div>
            <img 
              src={RESUME_DATA.personalInfo.avatar} 
              alt={RESUME_DATA.personalInfo.name}
              className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white shadow-soft relative z-10"
            />
          </motion.div>
        </header>

        {/* Education Section */}
        <Section id="education" title="教育背景" icon={GraduationCap}>
          <div className="space-y-6">
            {RESUME_DATA.education.map((edu) => (
              <motion.div 
                key={edu.id}
                whileHover={{ x: 5 }}
                className="relative pl-6 border-l-2 border-blue-200 hover:border-blue-500 transition-colors"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                  <h3 className="text-lg font-bold text-slate-800">{edu.school}</h3>
                  <span className="text-blue-600 font-medium font-serif bg-blue-50 px-2 py-0.5 rounded text-sm">{edu.period}</span>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-slate-700 font-medium mb-2">
                  <span>{edu.degree}</span>
                  <span className="text-blue-300">•</span>
                  <span>{edu.major}</span>
                </div>
                {edu.achievements.length > 0 && (
                   <ul className="space-y-1 mt-2">
                     {edu.achievements.map((item, idx) => (
                       <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                         <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0"></span>
                         <span className="leading-relaxed">{item}</span>
                       </li>
                     ))}
                   </ul>
                )}
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Internship Experience */}
        <Section id="experience" title="实习经历" icon={Briefcase}>
          <div className="space-y-10">
            {RESUME_DATA.internships.map((job) => (
              <div key={job.id} className="group">
                <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-3">
                  <div className="flex flex-col md:flex-row md:items-center gap-2">
                    <h3 className="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{job.company}</h3>
                    {job.department && (
                      <span className="hidden md:inline text-slate-300">|</span>
                    )}
                    {job.department && (
                       <span className="text-slate-600 font-medium">{job.department}</span>
                    )}
                  </div>
                  <span className="text-blue-600 font-medium text-sm mt-1 md:mt-0">{job.period}</span>
                </div>
                
                <div className="mb-3">
                   <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold border border-blue-100">
                     {job.role}
                   </span>
                </div>

                <ul className="space-y-3">
                  {job.details.map((detail, idx) => (
                    <li key={idx} className="flex gap-3 text-slate-600 text-sm md:text-base leading-relaxed text-justify">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0 group-hover:bg-blue-400 transition-colors"></span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* Research Section */}
        <Section id="research" title="学术科研" icon={BookOpen}>
          <div className="space-y-8">
            {RESUME_DATA.research.map((res) => (
              <div key={res.id} className="bg-slate-50/50 p-6 rounded-xl border border-slate-100 hover:border-blue-100 hover:shadow-soft transition-all duration-300">
                <div className="flex flex-col md:flex-row justify-between mb-4">
                  <h3 className="text-lg font-bold text-slate-800">{res.name}</h3>
                  <span className="text-blue-600 font-medium text-sm">{res.period}</span>
                </div>
                <div className="mb-4 text-slate-700 font-medium flex items-center gap-2">
                  <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
                  {res.role}
                </div>
                <ul className="space-y-2">
                   {res.details.map((detail, idx) => (
                    <li key={idx} className="text-sm text-slate-600 leading-relaxed text-justify">
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* Leadership Section */}
        <Section id="leadership" title="课外活动 & 领导力" icon={Award}>
           <div className="grid grid-cols-1 gap-6">
             {RESUME_DATA.leadership.map((item) => (
               <div key={item.id} className="relative pl-6">
                 <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-gradient-to-b from-blue-200 to-transparent"></div>
                 <div className="absolute left-[-5px] top-2 w-3 h-3 rounded-full bg-blue-500 shadow-glow"></div>
                 
                 <div className="flex justify-between items-baseline mb-2">
                   <h3 className="font-bold text-slate-800">{item.name}</h3>
                   <span className="text-xs text-slate-500">{item.period}</span>
                 </div>
                 <div className="text-blue-600 text-sm font-semibold mb-2">{item.role}</div>
                 <ul className="text-sm text-slate-600 space-y-2">
                   {item.details.map((d, i) => <li key={i}>{d}</li>)}
                 </ul>
               </div>
             ))}
           </div>
        </Section>

        {/* Skills Section */}
        <Section id="skills" title="技术栈与技能" icon={Code2}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {RESUME_DATA.skills.map((skill, index) => (
              <motion.div 
                key={index}
                whileHover={{ scale: 1.02 }}
                className="p-5 rounded-xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-200 transition-all"
              >
                <h4 className="font-serif font-bold text-blue-600 mb-3 pb-2 border-b border-slate-100">
                  {skill.category}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {skill.items}
                </p>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Portfolio Section */}
        <Section id="portfolio" title="作品集" icon={AppWindow}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {RESUME_DATA.portfolio.map((item, index) => (
              <motion.a
                key={index}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5 }}
                className="group flex items-center justify-between p-6 bg-gradient-to-br from-blue-50 to-white rounded-xl border border-blue-100 shadow-sm hover:shadow-soft hover:border-blue-300 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                     <AppWindow size={20} />
                   </div>
                   <div>
                     <h3 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{item.name}</h3>
                     <span className="text-xs text-slate-500 flex items-center gap-1 mt-1 group-hover:text-blue-400">
                       AI Powered App
                     </span>
                   </div>
                </div>
                <ExternalLink size={18} className="text-slate-400 group-hover:text-blue-500 transition-colors" />
              </motion.a>
            ))}
          </div>
        </Section>

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-10 mt-10 no-print">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-slate-400 text-sm mb-4">
            Designed & Developed by Cao Leyuan
          </p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-700 transition-colors text-sm font-medium"
          >
            Back to Top <ChevronUp size={14} />
          </button>
        </div>
      </footer>
    </div>
  );
}