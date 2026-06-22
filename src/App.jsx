import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import WorkspaceContainer from './components/WorkSpaceContainer';
import { syllabusData } from './data/syllabus';
import { ChevronRight } from 'lucide-react';

function App() {
    const [syllabus] = useState(syllabusData);
    
    // Initialize active topic from cache or fallback safely to first topic
    const [currentTopic, setCurrentTopic] = useState(() => {
        const savedTopicId = localStorage.getItem('ed1_active_topic_id');
        if (savedTopicId) {
            for (const module of syllabusData) {
                const matchedTopic = module.topics?.find(t => String(t.id) === savedTopicId);
                if (matchedTopic) return matchedTopic;
            }
        }
        return syllabusData[0]?.topics[0];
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

    const handleTopicCompletionToggle = (topicId) => {
        setCompletedTopics((prev) => 
            prev.includes(topicId) ? prev.filter(id => id !== topicId) : [...prev, topicId]
        );
    };

    return (
        <div className="min-h-screen bg-slate-50/50 flex flex-col font-body antialiased">
            <Navbar />

            {/* MAIN APP CONTAINER */}
            <div className="pt-32 pb-12 px-4 md:px-8 max-w-[1400px] w-full mx-auto flex-1 flex flex-col gap-6 relative">
                
                {/* SIDE-BY-SIDE GRID WRAPPER 
                  'relative' is required here so the absolute toggle button docks to the workspace 
                  boundaries rather than the whole screen viewport.
                */}
                <div className="flex flex-col lg:flex-row gap-6 items-start w-full transition-all duration-300 relative">
                    
                    {/* ABSOLUTE SIDEBAR RE-OPENER TRACK 
                        By utilizing 'absolute' instead of 'fixed', the button floats seamlessly at the top edge 
                        of the workspace and naturally scrolls away if the student scrolls deep into long reading modules.
                    */}
                    {!isSidebarOpen && (
                        <div className="absolute left-0 top-2 z-40 animate-[fadeIn_0.2s_ease-out]">
                            
                            <button
                                onClick={() => setIsSidebarOpen(true)}
                                className="flex items-center bg-corp-navy text-white p-2.5 rounded-r-xl shadow-md transition-all duration-300 cursor-pointer group w-10 hover:w-36 overflow-hidden whitespace-nowrap"
                            >
                                <ChevronRight size={16} className="shrink-0" />
                                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[10px] font-bold uppercase tracking-wider pl-2">
                                   Syllabus
                                </span>
                            </button>
                        </div>
                    )}

                    {/* Left Sidebar Component Panel */}
                    <Sidebar 
                        syllabus={syllabus} 
                        currentTopic={currentTopic} 
                        setCurrentTopic={setCurrentTopic}
                        completedList={completedTopics} 
                        isOpen={isSidebarOpen}          
                        setIsOpen={setIsSidebarOpen}
                    />

                    {/* CONTENT WORKSPACE CONTAINER
                      When the sidebar is hidden (!isSidebarOpen), we inject responsive padding-left ('pl-14') 
                      on the main container track. This creates a dedicated physical gutter track for the toggle 
                      button, ensuring your markdown text and engineering drawings are never overlapping.
                    */}
                    <div className={`flex-1 w-full transition-all duration-300 ${!isSidebarOpen ? 'pl-0 sm:pl-14' : ''}`}>
                        <WorkspaceContainer 
                            currentTopic={currentTopic}
                            completedList={completedTopics}
                            onTopicComplete={handleTopicCompletionToggle}
                        />
                    </div>

                </div>
            </div>
        </div>
    );
}

export default App;