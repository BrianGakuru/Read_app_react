import ModuleViewer from './ModuleViewer';
import { ArrowRight } from 'lucide-react'; // Import icon for Next button

const WorkspaceContainer = ({ currentTopic, completedList = [], onTopicComplete, onNextTopic, hasNextTopic }) => {
    if (!currentTopic || !currentTopic.id) {
        return (
            <main className="flex-1 bg-white border border-slate-100 rounded-2xl shadow-sm flex flex-col items-center justify-center min-h-[650px]">
                <p className="text-sm font-medium text-slate-400">Select a technical module from the syllabus to begin.</p>
            </main>
        );
    }

    const isCompleted = completedList.includes(currentTopic.id);

    const handleCompletionToggle = () => {
        if (onTopicComplete) {
            onTopicComplete(currentTopic.id);
            setTimeout(() => {
                window.dispatchEvent(new Event('local-storage-update'));
            }, 50);
        }
    };

    return (
        <main className="flex-1 bg-white border border-slate-100 rounded-2xl shadow-sm flex flex-col min-h-[650px] overflow-hidden">
            
            {/* CLEAN WORKSPACE HEADER */}
            <div className="bg-slate-50 border-b border-slate-100 px-6 py-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-teal-600 bg-teal-50 px-2.5 py-1 rounded-md">
                            Engineering Drawing 1 Lecture Deck
                        </span>
                        <h1 className="font-heading text-xl lg:text-2xl font-extrabold text-slate-900 mt-2">
                            {currentTopic.title || currentTopic.name}
                        </h1>
                    </div>
                </div>
            </div>

            {/* DIRECT CONTENT VIEW */}
            <div className="p-6 lg:p-8 flex-1 flex flex-col">
                <ModuleViewer topic={currentTopic} />
            </div>

            {/* SPLIT FOOTER ACTION PANEL */}
            <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex flex-row items-center justify-between gap-4">
                
                {/* BOTTOM LEFT: MARK AS READ BUTTON */}
                <button 
                    onClick={handleCompletionToggle}
                    className={`px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 shrink-0 cursor-pointer select-none ${
                        isCompleted 
                            ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/10' 
                            : 'bg-white border border-slate-200 text-slate-700 hover:bg-orange-600 hover:text-white hover:border-orange-600 shadow-sm'
                    }`}
                >
                    {isCompleted ? '✓ Completed' : '○ Mark as Read'}
                </button>

                {/* BOTTOM RIGHT: NEXT TOPIC BUTTON */}
                {hasNextTopic ? (
                    <button
                        onClick={onNextTopic}
                        className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-sm cursor-pointer select-none border border-slate-900"
                    >
                        <span>Next Topic</span>
                        <ArrowRight size={14} />
                    </button>
                ) : (
                    // Invisible or disabled placeholder structural element to keep styling balanced on the final topic
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 bg-slate-200/50 px-4 py-2.5 rounded-xl select-none cursor-not-allowed">
                        End of Course
                    </span>
                )}
                
            </div>
        </main>
    );
};

export default WorkspaceContainer;