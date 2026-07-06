import { BookOpen, CheckCircle, PlayCircle, ChevronLeft } from 'lucide-react';

const Sidebar = ({ syllabus = [], currentTopic = {}, setCurrentTopic, completedList = [], isOpen, setIsOpen }) => {
  
  const handleTopicSelect = (topic) => {
    setCurrentTopic(topic);
    
    // Automatically collapse sidebar container on smaller tablet breakpoints if configured to be visible
    if (window.innerWidth < 1024) {
      setIsOpen(false);
    }
  };

  return (
    <aside 
      className={`bg-slate-900 border border-white/10 rounded-2xl p-6 text-white backdrop-blur-md h-fit lg:sticky lg:top-32 shrink-0 transition-all duration-300 ease-in-out ${
        isOpen 
          ? 'w-full lg:w-80 opacity-100 transform translate-x-0 block' 
          : 'w-0 p-0 border-0 overflow-hidden hidden lg:opacity-0'
      } hidden lg:block`}
    >
      {/* Header Panel with Control Toggles */}
      <div className="flex items-center justify-between mb-6 pb-2 border-b border-white/10 min-w-[240px]">
        <h2 className="font-heading text-base font-bold flex items-center gap-2 text-orange-500">
          <BookOpen size={18} /> Course Syllabus
        </h2>

        <button
          onClick={() => setIsOpen(false)}
          className="flex items-center gap-1 px-2.5 py-1.5 bg-white/5 hover:bg-rose-500/20 text-white/60 hover:text-rose-400 rounded-xl border border-white/10 hover:border-rose-500/30 transition-all duration-200 cursor-pointer text-[10px] font-bold uppercase tracking-wider select-none"
          title="Hide Sidebar"
        >
          <span>Hide</span>
          <ChevronLeft size={13} />
        </button>
      </div>

      {/* Course Modules Container */}
      <div className="flex flex-col gap-5 max-h-[50vh] lg:max-h-[calc(100vh-260px)] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-white/10 min-w-[240px]">
        {syllabus.map((module) => (
          <div key={module.id} className="flex flex-col gap-2">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-teal-400/80">
              {module.title}
            </h3>
            <ul className="flex flex-col gap-1">
              {module.topics?.map((topic) => {
                const isSelected = currentTopic?.id === topic.id;
                const isTopicCompleted = completedList.includes(topic.id);
                
                return (
                  <li key={topic.id}>
                    <button
                      onClick={() => handleTopicSelect(topic)}
                      className={`w-full flex items-center justify-between text-left px-3.5 py-2 rounded-xl transition-all duration-200 text-xs font-medium group cursor-pointer ${
                        isSelected 
                          ? 'bg-orange-600 text-white' 
                          : 'hover:bg-white/5 text-white/80 hover:text-white'
                      }`}
                    >
                      <span className="truncate pr-2">{topic.title || topic.name}</span>
                      <span className="shrink-0">
                        {isTopicCompleted && (
                          <CheckCircle size={13} className={isSelected ? 'text-white' : 'text-emerald-400'} />
                        )}
                        {!isTopicCompleted && isSelected && (
                          <PlayCircle size={13} className="text-white" />
                        )}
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