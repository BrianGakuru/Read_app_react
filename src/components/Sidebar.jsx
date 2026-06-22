// import React from 'react';
import { BookOpen, CheckCircle, PlayCircle, ChevronLeft } from 'lucide-react';

const Sidebar = ({ syllabus, currentTopic, setCurrentTopic, completedList, isOpen, setIsOpen }) => {
  // If the toggle button closes the sidebar, hide it completely from layout rendering
  if (!isOpen) return null;

  return (
    <aside className="w-full lg:w-80 bg-corp-navy border border-white/10 rounded-2xl p-6 text-white backdrop-blur-md h-fit lg:sticky lg:top-32 shrink-0 animate-fadeIn">
      
      {/* Header Panel with Internal Hide Control Button */}
      <div className="flex items-center justify-between mb-6 pb-2 border-b border-white/10">
        <h2 className="font-heading text-base font-bold flex items-center gap-2 text-corp-orange">
          <BookOpen size={18} /> Course Syllabus
        </h2>

        {/* NATIVE HIDE BUTTON DOCKED INSIDE THE SIDEBAR CONTAINER */}
        <button
          onClick={() => setIsOpen(false)}
          className="flex items-center gap-1 px-2.5 py-1.5 bg-white/5 hover:bg-rose-500/20 text-white/60 hover:text-rose-400 rounded-xl border border-white/10 hover:border-rose-500/30 transition-all duration-200 cursor-pointer text-[10px] font-bold uppercase tracking-wider select-none"
          title="Hide Sidebar"
        >
          <span>Hide</span>
          <ChevronLeft size={13} />
        </button>
      </div>

      {/* Syllabus Modules Container Scroller */}
      <div className="flex flex-col gap-5 max-h-[60vh] lg:max-h-[calc(100vh-220px)] overflow-y-auto pr-1">
        {syllabus.map((module) => (
          <div key={module.id} className="flex flex-col gap-2">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-corp-teal/80">
              {module.title}
            </h3>
            <ul className="flex flex-col gap-1">
              {module.topics.map((topic) => {
                const isSelected = currentTopic.id === topic.id;
                const isTopicCompleted = completedList.includes(topic.id);
                
                return (
                  <li key={topic.id}>
                    <button
                      onClick={() => setCurrentTopic(topic)}
                      className={`w-full flex items-center justify-between text-left px-3.5 py-2 rounded-xl transition-all duration-200 text-xs font-medium group ${
                        isSelected 
                          ? 'bg-corp-orange text-white' 
                          : 'hover:bg-white/5 text-white/80 hover:text-white'
                      }`}
                    >
                      <span className="truncate pr-2">{topic.title || topic.name}</span>
                      <span className="shrink-0">
                        {isTopicCompleted && <CheckCircle size={13} className={isSelected ? 'text-white' : 'text-emerald-400'} />}
                        {!isTopicCompleted && isSelected && <PlayCircle size={13} className="text-white" />}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;