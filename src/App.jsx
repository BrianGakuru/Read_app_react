import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import WorkspaceContainer from './components/WorkSpaceContainer';
import { syllabusData } from './data/syllabus';
import { ChevronRight } from 'lucide-react';

function App() {
    const [syllabus] = useState(syllabusData);
    
    // Initialize active subtopic from cache or fallback safely to first array item
    const [currentTopic, setCurrentTopic] = useState(() => {
        const savedTopicId = localStorage.getItem('ed1_active_topic_id');
        if (savedTopicId) {
            for (const module of syllabusData) {
                const matchedTopic = module.topics?.find(t => String(t.id) === savedTopicId);
                if (matchedTopic) return matchedTopic;
            }
        }
        return syllabusData[0]?.topics?.[0];
    });
    
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    
    const [completedTopics, setCompletedTopics] = useState(() => {
        const localSavedData = localStorage.getItem('ed1_completed_records');
        return localSavedData ? JSON.parse(localSavedData) : [];
    });

    // Synchronize current topic selection to localStorage
    useEffect(() => {
        if (currentTopic?.id) {
            localStorage.setItem('ed1_active_topic_id', String(currentTopic.id));
        }
    }, [currentTopic]);

    // Synchronize progress milestones to localStorage
    useEffect(() => {
        localStorage.setItem('ed1_completed_records', JSON.stringify(completedTopics));
    }, [completedTopics]);

    // Toggle a subtopic's completion status
    const handleTopicCompletionToggle = (topicId) => {
        setCompletedTopics((prev) => 
            prev.includes(topicId) ? prev.filter(id => id !== topicId) : [...prev, topicId]
        );
        // Force sync metrics across distant navbar elements instantly
        window.dispatchEvent(new Event('local-storage-update'));
    };

    // Helper to find the next topic sequentially across the entire syllabus matrix
    const handleNextTopicNavigation = () => {
        if (!currentTopic || !syllabusData.length) return;

        let currentModuleIndex = -1;
        let currentTopicIndex = -1;

        for (let i = 0; i < syllabusData.length; i++) {
            const topicIdx = syllabusData[i].topics?.findIndex(t => t.id === currentTopic.id);
            if (topicIdx !== undefined && topicIdx !== -1) {
                currentModuleIndex = i;
                currentTopicIndex = topicIdx;
                break;
            }
        }

        if (currentModuleIndex === -1 || currentTopicIndex === -1) return;

        const currentModule = syllabusData[currentModuleIndex];

        if (currentTopicIndex + 1 < (currentModule.topics?.length || 0)) {
            setCurrentTopic(currentModule.topics[currentTopicIndex + 1]);
        } 
        else if (currentModuleIndex + 1 < syllabusData.length) {
            const nextModule = syllabusData[currentModuleIndex + 1];
            if (nextModule.topics && nextModule.topics.length > 0) {
                setCurrentTopic(nextModule.topics[0]);
            }
        }
    };

    // Determine if a next topic actually exists to show/hide navigation items dynamically
    const hasNextTopic = (() => {
        if (!currentTopic) return false;
        for (let i = 0; i < syllabusData.length; i++) {
            const idx = syllabusData[i].topics?.findIndex(t => t.id === currentTopic.id);
            if (idx !== undefined && idx !== -1) {
                const isLastInModule = idx + 1 === syllabusData[i].topics.length;
                const isLastModule = i + 1 === syllabusData.length;
                return !(isLastInModule && isLastModule);
            }
        }
        return false;
    })();

    return (
        <div className="min-h-screen bg-slate-50/50 flex flex-col font-body antialiased selection:bg-orange-600/20">
            <Navbar 
                syllabus={syllabus}
                currentTopic={currentTopic}
                setCurrentTopic={setCurrentTopic}
                completedList={completedTopics}
            />

            {/* MAIN APP CONTAINER CONTAINER */}
            <div className="pt-32 pb-12 px-4 md:px-8 max-w-[1400px] w-full mx-auto flex-1 flex flex-col gap-6 relative">
                
                {/* 💡 STATIC SIDEBAR RE-OPENER TRACK (DESKTOP ONLY)
                  Uses 'fixed' positioning anchored relative to the center boundary of the 1400px maximum frame.
                  It will not move horizontally or visually jolt when the workspace shifts open.
                */}
                {!isSidebarOpen && (
                    <div className="hidden lg:block fixed left-[max(1rem,calc(50%-680px))] top-36 z-[900] animate-[fadeIn_0.2s_ease-out]">
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="flex items-center bg-slate-900 text-white p-2.5 rounded-r-xl shadow-lg transition-all duration-300 cursor-pointer group w-10 hover:w-36 overflow-hidden whitespace-nowrap border border-l-0 border-white/10 select-none"
                            title="Show Syllabus"
                        >
                            <ChevronRight size={16} className="shrink-0" />
                            <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[10px] font-bold uppercase tracking-wider pl-2">
                               Syllabus
                            </span>
                        </button>
                    </div>
                )}

                {/* SIDE-BY-SIDE GRID WRAPPER */}
                <div className="flex flex-col lg:flex-row gap-6 items-start w-full transition-all duration-300 relative">
                    
                    {/* Left Sidebar Component Panel (Responsive Hidden on Mobile Viewports via inner 'hidden lg:block') */}
                    <Sidebar 
                        syllabus={syllabus} 
                        currentTopic={currentTopic} 
                        setCurrentTopic={setCurrentTopic}
                        completedList={completedTopics} 
                        isOpen={isSidebarOpen}          
                        setIsOpen={setIsSidebarOpen}
                    />

                    {/* CONTENT WORKSPACE CONTAINER */}
                    <div className={`flex-1 w-full transition-all duration-300 ${(!isSidebarOpen) ? 'lg:pl-14' : ''}`}>
                        <WorkspaceContainer 
                            currentTopic={currentTopic}
                            completedList={completedTopics}
                            onTopicComplete={handleTopicCompletionToggle}
                            onNextTopic={handleNextTopicNavigation}
                            hasNextTopic={hasNextTopic}
                        />
                    </div>

                </div>
            </div>
        </div>
    );
}

export default App;