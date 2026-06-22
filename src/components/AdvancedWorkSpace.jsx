import React, { useState, useEffect } from 'react';
import { Ruler } from 'lucide-react';

const AdvancedWorkSpace = () => {
    const [realValue, setRealValue] = useState(5);
    const [unit, setUnit] = useState('m');
    const [scaleFactor, setScaleFactor] = useState(50);
    const [drawingDimension, setDrawingDimension] = useState(100);
    const [conicState, setConicState] = useState(0); 

    useEffect(() => {
        let valueInMm = parseFloat(realValue) || 0;
        if (unit === 'm') valueInMm *= 1000;
        if (unit === 'cm') valueInMm *= 10;
        setDrawingDimension((valueInMm / scaleFactor).toFixed(2));
    }, [realValue, unit, scaleFactor]);

    const getSvgParams = () => {
        if (conicState === 0) return { rx: 60, ry: 60, stroke: '#16657A', label: 'Circle (Plane perpendicular to axis)' };
        if (conicState === 1) return { rx: 90, ry: 45, stroke: '#EC5224', label: 'Ellipse (Plane oblique to axis)' };
        return { rx: 130, ry: 15, stroke: '#BBB28A', label: 'Parabola (Plane parallel to generator)' };
    };

    const svgMeta = getSvgParams();

    return (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start animate-fadeIn flex-1">
            {/* INTERACTIVE GEOMETRIC CANVASES */}
            <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 flex flex-col h-full justify-between">
                <div>
                    <h2 className="font-heading font-extrabold text-slate-900 text-lg">Conic Sections Transformation</h2>
                    <p className="text-slate-500 text-xs mt-0.5 mb-4">Toggle section planes to morph the curve boundary representation.</p>
                </div>
                
                <div className="bg-slate-900 rounded-xl p-6 flex flex-col items-center justify-center min-h-[220px]">
                    <svg className="w-full max-w-[280px] h-40" viewBox="0 0 300 200">
                        <ellipse cx="150" cy="100" rx={svgMeta.rx} ry={svgMeta.ry} fill="rgba(22, 101, 122, 0.15)" stroke={svgMeta.stroke} strokeWidth="3" className="transition-all duration-700 ease-out" />
                    </svg>
                    <div className="mt-2 font-mono text-xs font-bold" style={{ color: svgMeta.stroke }}>{svgMeta.label}</div>
                </div>

                <div className="grid grid-cols-3 gap-2 mt-4">
                    {['Circle', 'Ellipse', 'Parabola'].map((label, idx) => (
                        <button key={label} onClick={() => setConicState(idx)} className={`py-1.5 text-[10px] font-bold uppercase rounded-lg border tracking-wider transition-all ${conicState === idx ? 'bg-corp-navy text-white border-corp-navy' : 'bg-white text-slate-600 hover:bg-slate-100'}`}>{label}</button>
                    ))}
                </div>
            </div>

            {/* SCALE FACTOR CALCULATOR UTILITY */}
            <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 flex flex-col h-full justify-between">
                <div>
                    <h2 className="font-heading font-extrabold text-slate-900 text-lg">Representative Scale Calculator</h2>
                    <p className="text-slate-500 text-xs mt-0.5 mb-4">Instantly compute dimensions mapped to drawing margins.</p>
                </div>

                <div className="space-y-3 font-medium">
                    <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Real-World Dimension</label>
                        <div className="flex gap-2">
                            <input type="number" value={realValue} onChange={(e) => setRealValue(e.target.value)} className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 outline-none" />
                            <select value={unit} onChange={(e) => setUnit(e.target.value)} className="px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 outline-none">
                                <option value="m">Meters</option>
                                <option value="cm">CM</option>
                                <option value="mm">MM</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Scale Ratio (1 : X)</label>
                        <input type="number" value={scaleFactor} onChange={(e) => setScaleFactor(e.target.value)} className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 outline-none" />
                    </div>
                </div>

                <div className="bg-corp-teal text-white rounded-xl p-4 mt-5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Ruler size={16} />
                        <span className="text-xs font-bold">Paper Value:</span>
                    </div>
                    <span className="font-heading font-black text-xl">{drawingDimension} mm</span>
                </div>
            </div>
        </div>
    );
};

export default AdvancedWorkSpace;