"use client";

import { useState } from 'react';

export default function CourseBuilder() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  
  const handleGenerate = async () => {
    setIsGenerating(true);
    // Mocking an API call
    setTimeout(() => {
      setIsGenerating(false);
      alert('Course blueprint generated successfully! Check the Graph Viewer.');
    }, 3000);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto h-full">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-white tracking-tight">Course Builder</h2>
        <p className="text-slate-400 mt-2">Provide your syllabus context or describe your desired course below.</p>
      </header>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-300 mb-2">Educator Prompt</label>
          <textarea 
            className="w-full h-40 bg-slate-950 border border-slate-700 rounded-lg p-4 text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none transition-all"
            placeholder="e.g., I want to teach a 10-week introductory course on Machine Learning for undergraduate students who have basic Python knowledge but struggle with complex mathematics. We need to cover Regression, Classification, and an intro to Neural Networks."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          ></textarea>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Target Audience Level</label>
            <select className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-slate-200 outline-none focus:ring-2 focus:ring-indigo-500">
              <option>Undergraduate (Freshman/Sophomore)</option>
              <option>Undergraduate (Junior/Senior)</option>
              <option>Graduate</option>
              <option>Professional/Corporate</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Duration (Weeks)</label>
            <input type="number" defaultValue={10} className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-slate-200 outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
        </div>

        <div className="flex justify-end">
          <button 
            onClick={handleGenerate}
            disabled={isGenerating || prompt.length < 10}
            className={`px-6 py-3 rounded-lg font-medium shadow-lg transition-all ${
              isGenerating || prompt.length < 10 
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/25'
            }`}
          >
            {isGenerating ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Agents Designing...
              </span>
            ) : 'Generate Course Blueprint'}
          </button>
        </div>
      </div>
    </div>
  );
}
