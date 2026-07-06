import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, BookOpen, Award, Compass, CheckCircle, PlayCircle, FileText, Download, Presentation } from 'lucide-react';
import { Link } from 'react-router-dom';
import AdvancedWorkSpace from './AdvancedWorkSpace'; 

const Navbar = ({ syllabus = [], currentTopic = {}, setCurrentTopic, completedList = [] }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isLabOpen, setIsLabOpen] = useState(false); 
    const [completionPercentage, setCompletionPercentage] = useState(0);

    // Track page scrolling to change navbar opacity/padding dynamically
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 30);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Prevent background scrolling when full-screen lab overlay is active
    useEffect(() => {
        document.body.style.overflow = isLabOpen ? 'hidden' : 'unset';
        return () => { document.body.style.overflow = 'unset'; };
    }, [isLabOpen]);

    // Calculate course progress based on total subtopics inside all modules
    useEffect(() => {
        const calculateTotalTopics = syllabus.reduce((acc, m) => acc + (m.topics?.length || 0), 0);
        
        const updateMetrics = () => {
            const saved = localStorage.getItem('ed1_completed_records');
            if (saved && calculateTotalTopics > 0) {
                try {
                    const parsed = JSON.parse(saved);
                    if (Array.isArray(parsed)) {
                        const percentage = Math.round((parsed.length / calculateTotalTopics) * 100);
                        setCompletionPercentage(Math.min(percentage, 100));
                    }
                } catch (e) {
                    setCompletionPercentage(0);
                }
            } else {
                setCompletionPercentage(0);
            }
        };

        updateMetrics();
        window.addEventListener('storage', updateMetrics);
        window.addEventListener('local-storage-update', updateMetrics);

        return () => {
            window.removeEventListener('storage', updateMetrics);
            window.removeEventListener('local-storage-update', updateMetrics);
        };
    }, [syllabus]);

    const handleMobileTopicSelect = (topic) => {
        if (setCurrentTopic) {
            setCurrentTopic(topic);
        }
        setIsMenuOpen(false); // Auto-dismiss mobile menu drawer upon selection
    };

    // Reusable Progress Bar Card
    const ProgressCard = () => (
        <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2.5 rounded-xl backdrop-blur-sm w-full lg:w-auto lg:min-w-[160px]">
            <Award size={16} className="text-orange-600 shrink-0 animate-pulse" />
            <div className="w-full flex flex-col gap-1">
                <div className="flex justify-between items-baseline">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-white/40">Progress</span>
                    <span className="text-xs font-mono font-bold text-white">{completionPercentage}%</span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div 
                        className="h-full bg-gradient-to-r from-teal-500 to-orange-500 rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${completionPercentage}%` }}
                    />
                </div>
            </div>
        </div>
    );

    return (
        <>
            {/* MOBILE NAVIGATION BACKDROP OVERLAY */}
            {isMenuOpen && (
                <div 
                    className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[1000] lg:hidden"
                    onClick={() => setIsMenuOpen(false)}
                />
            )}

            {/* FLOATING NAVBAR SHELL CONTAINER */}
            <div className={`fixed left-1/2 -translate-x-1/2 z-[1000] w-[calc(100%-2rem)] max-w-[1300px] transition-all duration-500 ease-out ${
                isScrolled ? 'top-3 w-[calc(100%-1.5rem)]' : 'top-6'
            }`}>
                <nav className={`flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/85 px-6 py-3 backdrop-blur-md shadow-xl transition-all duration-300 ${
                    isScrolled ? 'bg-slate-900/95 py-2.5 border-white/5' : ''
                }`}>
                    
                    {/* Logo Home Link Brand Block */}
                    <Link to="/" className="flex items-center gap-2.5 shrink-0">
                        <div className="p-2 bg-orange-600 rounded-xl text-white">
                            <BookOpen size={18} />
                        </div>
                        <span className="font-heading text-lg font-extrabold text-white tracking-tight">
                            EduDraft <span className="text-white font-normal text-xs ml-1 bg-orange-600 px-2 py-0.5 rounded-full">ED1</span>
                        </span>
                    </Link>

                    {/* Navigation Menu Links and Responsive Drawer Wrap */}
                    <div className={`fixed lg:static top-0 bottom-0 w-3/4 max-w-[340px] h-screen lg:h-auto bg-slate-900 lg:bg-transparent flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-4 pt-24 lg:pt-0 px-4 lg:px-0 z-[1001] lg:z-auto transition-all duration-300 ease-in-out overflow-y-auto lg:overflow-visible ${
                        isMenuOpen ? 'right-0 shadow-2xl border-l border-white/10' : '-right-full lg:flex'
                    }`}>
                        
                        {/* Mobile view top progress insertion tracking panel */}
                        <div className="block lg:hidden w-full mb-2 px-2">
                            <ProgressCard />
                        </div>

                        <Link to="/" className="text-left text-sm font-semibold text-white/80 hover:text-white px-4 py-2 rounded-xl hover:bg-white/5" onClick={() => setIsMenuOpen(false)}>
                            Dashboard
                        </Link>
                        
                        <button 
                            onClick={() => {
                                setIsLabOpen(true);
                                setIsMenuOpen(false);
                            }}
                            className="flex items-center gap-2 text-left text-sm font-semibold text-white/80 bg-teal-600/10 hover:bg-teal-600 hover:text-white px-4 py-2.5 rounded-xl transition-all duration-300 cursor-pointer select-none"
                        >
                            <Compass size={16} />
                            <span>Interactive Labs</span>
                        </button>

                        {/* MODULE LEVEL REFERENCE MANUAL DOWNLOAD HUB DROPDOWN */}
                        <div className="relative group after:absolute after:w-full after:h-4 after:top-full after:left-0">
                            <button className="w-full lg:w-auto flex items-center justify-between lg:justify-center gap-1 text-sm font-semibold text-white/80 group-hover:text-white px-4 py-2 rounded-xl group-hover:bg-white/5">
                                Reference Manuals <ChevronDown size={14} className="transition-transform group-hover:rotate-180 duration-300" />
                            </button>
                            
                            <div className="absolute left-2 lg:left-0 top-[calc(100%+8px)] hidden group-hover:flex flex-col bg-slate-900 lg:bg-white text-white lg:text-slate-800 min-w-[320px] max-h-[380px] overflow-y-auto rounded-xl shadow-2xl border border-white/10 lg:border-slate-100 py-2 z-50 scrollbar-thin">
                                
                                {/* 1. CONTEXTUAL BOX: Locate parent module of active subtopic */}
                                {(() => {
                                    const parentModule = syllabus.find(m => 
                                        m.topics?.some(t => t.id === currentTopic?.id)
                                    );

                                    if (!parentModule || (!parentModule.pdfPath && !parentModule.slidesPath)) return null;

                                    return (
                                        <div className="px-2 py-1 flex flex-col gap-1 bg-slate-800/50 lg:bg-slate-50 border-b border-white/5 lg:border-slate-100">
                                            <div className="text-[10px] font-bold text-teal-400 lg:text-teal-600 px-2 truncate">
                                                Active Module: {parentModule.title}
                                            </div>
                                            <div className="flex gap-1 p-1">
                                                {parentModule.pdfPath && (
                                                    <a 
                                                        href={parentModule.pdfPath}
                                                        download
                                                        className="flex-1 flex items-center justify-center gap-1.5 px-2 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-[10px] font-bold uppercase tracking-wider text-center"
                                                    >
                                                        <FileText size={12} /> PDF Notes
                                                    </a>
                                                )}
                                                {parentModule.slidesPath && (
                                                    <a 
                                                        href={parentModule.slidesPath}
                                                        download
                                                        className="flex-1 flex items-center justify-center gap-1.5 px-2 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-[10px] font-bold uppercase tracking-wider text-center"
                                                    >
                                                        <Presentation size={12} /> Slides
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })()}

                                <div className="px-4 py-1.5 text-[9px] font-bold uppercase tracking-widest text-slate-400 mt-1">
                                    All Module Manuals
                                </div>
                                
                                {/* 2. GLOBAL MENU DIRECTORY: Loop through top level Modules */}
                                {syllabus.map((mod) => (
                                    <div key={`manual-${mod.id}`} className="flex items-center justify-between px-4 py-2 hover:bg-white/5 lg:hover:bg-slate-50 border-b border-white/5 lg:border-slate-100/60 last:border-0 group">
                                        <span className="text-xs font-semibold text-white/70 lg:text-slate-700 truncate pr-2">
                                            {mod.title}
                                        </span>
                                        <div className="flex gap-1 shrink-0">
                                            {mod.pdfPath && (
                                                <a 
                                                    href={mod.pdfPath}
                                                    download
                                                    className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 rounded-md transition-colors"
                                                    title="Download Module PDF Manual"
                                                >
                                                    <Download size={12} />
                                                </a>
                                            )}
                                            {mod.slidesPath && (
                                                <a 
                                                    href={mod.slidesPath}
                                                    download
                                                    className="p-1.5 text-slate-400 hover:text-orange-500 hover:bg-orange-500/10 rounded-md transition-colors"
                                                    title="Download Module Presentation Slides"
                                                >
                                                    <Presentation size={12} />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* MOBILE INTERACTIVE LECTURE TREE ACCORDION VIEWPORT */}
                        <div className="block lg:hidden mt-4 pt-4 border-t border-white/10 w-full px-2">
                            <h4 className="text-[10px] font-bold uppercase tracking-widest text-orange-500 mb-3 flex items-center gap-1">
                                <BookOpen size={12} /> Course Topics
                            </h4>
                            <div className="flex flex-col gap-4 max-h-[40vh] overflow-y-auto pr-1">
                                {syllabus.map((module) => (
                                    <div key={module.id} className="flex flex-col gap-1.5">
                                        <h5 className="text-[9px] font-bold uppercase text-teal-400/80 tracking-wider">
                                            {module.title}
                                        </h5>
                                        <ul className="flex flex-col gap-1">
                                            {module.topics?.map((topic) => {
                                                const isSelected = currentTopic?.id === topic.id;
                                                const isTopicCompleted = completedList.includes(topic.id);
                                                return (
                                                    <li key={topic.id}>
                                                        <button 
                                                            onClick={() => handleMobileTopicSelect(topic)} 
                                                            className={`w-full flex items-center justify-between text-left px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
                                                                isSelected ? 'bg-orange-600 text-white' : 'text-white/70 hover:text-white hover:bg-white/5'
                                                            }`}
                                                        >
                                                            <span className="truncate pr-2">{topic.name || topic.title}</span>
                                                            <span className="shrink-0">
                                                                {isTopicCompleted && <CheckCircle size={12} className={isSelected ? 'text-white' : 'text-emerald-400'} />}
                                                                {!isTopicCompleted && isSelected && <PlayCircle size={12} className="text-white" />}
                                                            </span>
                                                        </button>
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>

                    {/* Right-Aligned Action Blocks (Desktop Target Progress Tracker Layout) */}
                    <div className="flex items-center gap-4 shrink-0">
                        <div className="hidden lg:block">
                            <ProgressCard />
                        </div>
                        
                        <button className="lg:hidden text-white hover:bg-white/10 p-2 rounded-xl z-[1002] cursor-pointer" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>

                </nav>
            </div>

            {/* FULL COMPONENT OVERLAY UTILITY FRAME FOR ADVANCED LAB INTERACTIVES */}
            {isLabOpen && (
                <div 
                    className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[2000] flex items-center justify-center p-4 md:p-8" 
                    onClick={() => setIsLabOpen(false)}
                >
                    <div 
                        className="bg-white w-full max-w-[1200px] h-[85vh] max-h-[850px] rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-slate-100" 
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="bg-slate-50 border-b border-slate-100 px-6 py-4 flex items-center justify-between shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-teal-600 text-white rounded-xl">
                                    <Compass size={20} />
                                </div>
                                <div>
                                    <h2 className="font-heading font-extrabold text-slate-900 text-base md:text-lg">Universal Drafting Utilities Toolkit</h2>
                                    <p className="text-slate-500 text-xs hidden sm:block">Transform geometric parameters or calculate R.F scales instantly from any module context frame.</p>
                                </div>
                            </div>
                            <button onClick={() => setIsLabOpen(false)} className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-all duration-200">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-5 md:p-8 flex-1 overflow-y-auto bg-white">
                            <AdvancedWorkSpace />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;