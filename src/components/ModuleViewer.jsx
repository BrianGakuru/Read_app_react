import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Loader2, FileWarning } from 'lucide-react';

const ModuleViewer = ({ topic }) => {
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Prevent fetching if topic or topic.id is undefined or null on initialization
    if (!topic || !topic.id) return;

    setIsLoading(true);
    setError(null);

    // Fetch the markdown text directly from the public/content/modules/ directory
    fetch(`/content/modules/${topic.id}.md`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Could not find content document for topic reference (${topic.id})`);
        }
        return res.text();
      })
      .then((data) => {
        setContent(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setIsLoading(false);
      });
  }, [topic?.id]); // Safely track the precise dynamic parameter shift

  if (isLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[300px] text-slate-400">
        <Loader2 className="animate-spin mb-2 text-corp-teal" size={32} />
        <p className="text-sm font-medium">Parsing engineering graphics module...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[300px] text-rose-500 bg-rose-50/50 border border-rose-100 rounded-2xl p-6">
        <FileWarning className="mb-2" size={32} />
        <p className="text-sm font-bold">Document Fetch Collision</p>
        <p className="text-xs text-rose-400 text-center mt-1">{error}</p>
      </div>
    );
  }

  return (
    <div className="animate-fadeIn w-full">
      <article className="prose prose-slate max-w-none 
        prose-headings:font-heading prose-headings:font-extrabold prose-headings:text-slate-900
        prose-h1:text-2xl prose-h2:text-xl prose-h3:text-lg
        prose-p:text-slate-600 prose-p:leading-relaxed
        prose-li:text-slate-600
        prose-img:rounded-2xl prose-img:border prose-img:border-slate-200 prose-img:shadow-sm prose-img:my-6 prose-img:mx-auto lg:prose-img:max-w-[85%]
        prose-strong:text-slate-900 prose-strong:font-bold"
      >
        <ReactMarkdown 
          remarkPlugins={[remarkGfm]} 
          components={{
            // Custom Layout Handling for Engineering Diagrams and Graphics
            // Fixed hydration layout error by switching outer block wrapper to span
            img: ({ node, ...props }) => (
              <span className="block relative group my-6 select-none">
                <img 
                  {...props} 
                  className="rounded-2xl border border-slate-200 mx-auto transition-transform duration-300 group-hover:scale-[1.01]" 
                  alt={props.alt || "Course Diagram"} 
                />
                {props.alt && (
                  <span className="block text-center text-xs text-slate-400 italic mt-2">
                    {props.alt}
                  </span>
                )}
              </span>
            ),

            // Override Default Prose Minimal Table Strip-down Behavior
            table: ({ node, ...props }) => (
              <div className="w-full overflow-x-auto my-6 rounded-xl border border-slate-200 shadow-sm">
                <table className="w-full text-left border-collapse text-sm m-0" {...props} />
              </div>
            ),
            thead: ({ node, ...props }) => (
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold" {...props} />
            ),
            th: ({ node, ...props }) => (
              <th className="px-4 py-3 font-heading font-bold uppercase tracking-wider text-xs text-slate-500 border-r border-slate-200 last:border-0" {...props} />
            ),
            td: ({ node, ...props }) => (
              <td className="px-4 py-3 text-slate-700 border-b border-r border-slate-100 last:border-r-0 font-medium bg-white/50" {...props} />
            ),

            // Intercept Technical Orthographic Notations like (a, a', a'')
            code: ({ node, inline, ...props }) => (
              <code className="bg-slate-100 border border-slate-200 text-corp-orange px-1.5 py-0.5 rounded-md font-mono text-xs font-bold before:content-none after:content-none" {...props} />
            )
          }}
        >
          {content}
        </ReactMarkdown>
      </article>
    </div>
  );
};

export default ModuleViewer;