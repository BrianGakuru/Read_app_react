import { useState, useEffect } from 'react'
import { Menu, X, ChevronDown, BookOpen, Award, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import { syllabusData } from '../data/syllabus' // Import your syllabus data matrix here
import AdvancedWorkspace from './AdvancedWorkspace' // Import the interactive lab spaces here

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isLabOpen, setIsLabOpen] = useState(false) // Modal state flag
    const [completionPercentage, setCompletionPercentage] = useState(0)

    // 1. Calculate Total Topics present across all modules in the course blueprint
    const totalTopicsCount = syllabusData.reduce((acc, module) => acc + (module.topics?.length || 0), 0)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 30)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Lock page background scrolling when the interactive modal dashboard overlay is active
    useEffect(() => {
        if (isLabOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        return () => { document.body.style.overflow = 'unset' }
    }, [isLabOpen])

    // 2. Compute Percentage whenever Local Storage updates
    useEffect(() => {
        const updateMetrics = () => {
            const saved = localStorage.getItem('ed1_completed_records')
            if (saved && totalTopicsCount > 0) {
                try {
                    const parsed = JSON.parse(saved)
                    if (Array.isArray(parsed)) {
                        const percentage = Math.round((parsed.length / totalTopicsCount) * 100)
                        setCompletionPercentage(Math.min(percentage, 100)) // Cap at 100%
                    }
                } catch (e) {
                    setCompletionPercentage(0)
                }
            } else {
                setCompletionPercentage(0)
            }
        }

        updateMetrics()
        window.addEventListener('storage', updateMetrics)
        const interval = setInterval(updateMetrics, 1000) // Polling fallback for local app state sweeps

        return () => {
            window.removeEventListener('storage', updateMetrics)
            clearInterval(interval)
        }
    }, [totalTopicsCount])

    return (
        <>
            {/* THE FLOATING GLASS NAVBAR PILL */}
            <div className={`fixed left-1/2 -translate-x-1/2 z-[1000] w-[calc(100%-2rem)] max-w-[1300px] transition-all duration-500 ease-out ${
                isScrolled ? 'top-3 w-[calc(100%-1.5rem)]' : 'top-6'
            }`}>
                <nav className={`flex items-center justify-between rounded-2xl border border-white/10 bg-corp-navy/80 px-6 py-3 backdrop-blur-md shadow-xl transition-all duration-300 ${
                    isScrolled ? 'bg-corp-navy/95 py-2.5 border-white/5' : ''
                }`}>
                    
                    {/* Logo Section */}
                    <Link to="/" className="flex items-center gap-2.5 shrink-0">
                        <div className="p-2 bg-corp-orange rounded-xl text-white">
                            <BookOpen size={18} />
                        </div>
                        <span className="font-heading text-lg font-extrabold text-white tracking-tight">
                            EduDraft <span className="text-white font-normal text-xs ml-1 bg-corp-orange px-2 py-0.5 rounded-full">ED1</span>
                        </span>
                    </Link>

                    {/* Central Links Grid Layer */}
                    <div className={`fixed lg:static top-0 w-3/4 max-w-[300px] h-screen lg:h-auto bg-corp-navy lg:bg-transparent flex flex-col lg:flex-row lg:items-center gap-1 lg:gap-4 pt-24 lg:pt-0 z-[1001] lg:z-auto transition-all duration-300 ease-in-out ${
                        isMenuOpen ? 'right-0 shadow-[0_0_0_100vmax_rgba(0,0,0,0.6)]' : '-right-full lg:flex'
                    }`}>
                        <Link to="/" className="text-left text-sm font-semibold text-white/80 hover:text-white px-6 lg:px-4 py-3 lg:py-2 rounded-xl hover:bg-white/5" onClick={() => setIsMenuOpen(false)}>
                            Dashboard
                        </Link>
                        
                        {/* APPENDED GLOBAL TOOL TRIGGER LINK BUTTON */}
                        <button 
                            onClick={() => {
                                setIsLabOpen(true);
                                setIsMenuOpen(false);
                            }}
                            className="flex items-center gap-2 text-left text-sm font-semibold text-white/80 bg-corp-teal/10 hover:bg-corp-teal hover:text-white px-6 lg:px-4 py-3 lg:py-2 rounded-xl transition-all duration-300 mx-4 lg:mx-0 cursor-pointer select-none"
                        >
                            <Compass size={16} />
                            <span>Interactive Labs</span>
                        </button>

                        <div className="relative group after:absolute after:w-full after:h-4 after:top-full after:left-0">
                            <button className="w-full lg:w-auto flex items-center justify-between lg:justify-center gap-1 text-sm font-semibold text-white/80 group-hover:text-white px-6 lg:px-4 py-3 lg:py-2 rounded-xl group-hover:bg-white/5">
                                Reference Manuals <ChevronDown size={14} className="transition-transform group-hover:rotate-180 duration-300" />
                            </button>
                            <div className="absolute left-6 lg:left-1/2 lg:-translate-x-1/2 top-[calc(100%+8px)] hidden group-hover:flex flex-col bg-white text-slate-800 min-w-[240px] rounded-xl shadow-2xl border border-slate-100 py-2 z-50">
                                <a href="#sheet-layouts" className="px-5 py-2.5 hover:bg-slate-50 text-xs font-semibold text-slate-700 hover:text-corp-teal" onClick={() => setIsMenuOpen(false)}>BS 308 Standards</a>
                                <a href="#line-weights" className="px-5 py-2.5 hover:bg-slate-50 text-xs font-semibold text-slate-700 hover:text-corp-teal" onClick={() => setIsMenuOpen(false)}>Alphabet of Lines</a>
                            </div>
                        </div>

                        {/* <Link to="/metrics" className="text-left text-sm font-semibold text-white/80 hover:text-white px-6 lg:px-4 py-3 lg:py-2 rounded-xl hover:bg-white/5" onClick={() => setIsMenuOpen(false)}>
                            Course Metrics
                        </Link> */}
                    </div>

                    {/* Right Side Actions Panel (Percentage Progressive Card) */}
                    <div className="flex items-center gap-4 shrink-0">
                        
                        {/* DYNAMIC PROGRESS BAR CARD */}
                        <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-xl backdrop-blur-sm min-w-[130px] sm:min-w-[160px]">
                            <Award size={16} className="text-corp-orange shrink-0 animate-pulse" />
                            
                            <div className="w-full flex flex-col gap-1">
                                <div className="flex justify-between items-baseline">
                                    <span className="text-[9px] font-bold uppercase tracking-wider text-white/40">Progress</span>
                                    <span className="text-xs font-mono font-bold text-white">{completionPercentage}%</span>
                                </div>
                                
                                {/* Track bar container background line */}
                                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                                    {/* Moving element filled bar */}
                                    <div 
                                        className="h-full bg-gradient-to-r from-corp-teal to-corp-orange rounded-full transition-all duration-500 ease-out"
                                        style={{ width: `${completionPercentage}%` }}
                                    />
                                </div>
                            </div>
                        </div>
                        
                        <button className="lg:hidden text-white hover:bg-white/10 p-2 rounded-xl z-[1002] cursor-pointer" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>

                </nav>
            </div>

            {/* GLOBAL MODAL DIALOG DRAWING PANELS OVERLAY */}
            {isLabOpen && (
                <div 
                    className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[2000] flex items-center justify-center p-4 md:p-8 animate-[fadeIn_0.2s_ease-out]"
                    onClick={() => setIsLabOpen(false)} // Click away context bounds backdrop dismissal handler
                >
                    <div 
                        className="bg-white w-full max-w-[1200px] h-[85vh] max-h-[850px] rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-slate-100 animate-[scaleUp_0.3s_cubic-bezier(0.16,1,0.3,1)]"
                        onClick={(e) => e.stopPropagation()} // Stop event bubbling sequence inside internal inputs
                    >
                        
                        {/* Modal Navigation Header */}
                        <div className="bg-slate-50 border-b border-slate-100 px-6 py-4 flex items-center justify-between shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-corp-teal text-white rounded-xl">
                                    <Compass size={20} />
                                </div>
                                <div>
                                    <h2 className="font-heading font-extrabold text-slate-900 text-base md:text-lg">Universal Drafting & Design Utilities Toolkit</h2>
                                    <p className="text-slate-500 text-xs hidden sm:block">Transform geometric parameters or calculate R.F scales instantly from any module context frame.</p>
                                </div>
                            </div>
                            <button 
                                onClick={() => setIsLabOpen(false)}
                                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-all duration-200 cursor-pointer"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Scrolling Content viewport Injection Frame */}
                        <div className="p-5 md:p-8 flex-1 overflow-y-auto bg-white">
                            <AdvancedWorkspace />
                        </div>
                        
                    </div>
                </div>
            )}
        </>
    )
}

export default Navbar