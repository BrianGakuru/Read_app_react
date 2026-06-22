import React from 'react';
import ModuleViewer from './ModuleViewer';

const WorkspaceContainer = ({ currentTopic, completedList, onTopicComplete }) => {
    const isCompleted = completedList.includes(currentTopic.id);

    return (
        <main className="flex-1 bg-white border border-slate-100 rounded-3xl shadow-sm flex flex-col min-h-[650px] overflow-hidden">
            
            {/* CLEAN WORKSPACE HEADER */}
            <div className="bg-slate-50 border-b border-slate-100 px-6 py-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-corp-teal bg-corp-teal/5 px-2.5 py-1 rounded-md">
                            Engineering Drawing 1 Lecture Deck
                        </span>
                        <h1 className="font-heading text-xl lg:text-2xl font-extrabold text-slate-900 mt-1">
                            {currentTopic.name}
                        </h1>
                    </div>
                    
                    <button 
                        onClick={() => onTopicComplete(currentTopic.id)}
                        className={`sm:self-center px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 shrink-0 ${
                            isCompleted 
                                ? 'bg-emerald-500 text-white shadow-md' 
                                : 'bg-white border border-slate-200 text-slate-700 hover:bg-corp-orange hover:text-white'
                        }`}
                    >
                        {isCompleted ? '✓ Completed' : '○ Mark as Read'}
                    </button>
                </div>
            </div>

            {/* DIRECT CONTENT VIEW WITHOUT CONFLICTING TAB HEIGHT PANELS */}
            <div className="p-6 lg:p-8 flex-1 flex flex-col">
                <ModuleViewer topic={currentTopic} />
            </div>
        </main>
    );
};

export default WorkspaceContainer;