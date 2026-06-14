export default function AnalyticsDashboard() {
  return (
    <div className="p-8 max-w-7xl mx-auto h-full">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-white tracking-tight">Digital Twin Analytics</h2>
        <p className="text-slate-400 mt-2">Simulated student performance and risk detection across your curriculum.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk Overview */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl">
          <h3 className="text-lg font-semibold text-white mb-4">Predicted Bottlenecks</h3>
          <div className="space-y-4">
            
            <div className="bg-slate-950 border border-red-500/30 rounded-lg p-4 flex justify-between items-center relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500"></div>
              <div>
                <h4 className="text-red-400 font-medium">Gradient Descent (Module 2)</h4>
                <p className="text-sm text-slate-400 mt-1">High cognitive load predicted. 42% risk of student drop-off due to math complexity.</p>
              </div>
              <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-sm text-white rounded transition-colors">
                View Scaffolding Strategy
              </button>
            </div>

            <div className="bg-slate-950 border border-yellow-500/30 rounded-lg p-4 flex justify-between items-center relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-yellow-500"></div>
              <div>
                <h4 className="text-yellow-400 font-medium">Cost Function (Module 2)</h4>
                <p className="text-sm text-slate-400 mt-1">Medium risk. Students may struggle connecting formula to intuition.</p>
              </div>
              <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-sm text-white rounded transition-colors">
                View Scaffolding Strategy
              </button>
            </div>

          </div>
        </div>

        {/* Success Probability */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl flex flex-col items-center justify-center text-center">
          <div className="relative w-40 h-40 flex items-center justify-center mb-4">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="#1e293b" strokeWidth="10" />
              <circle cx="50" cy="50" r="45" fill="none" stroke="#10b981" strokeWidth="10" strokeDasharray="283" strokeDashoffset="56.6" className="transition-all duration-1000 ease-out" />
            </svg>
            <div className="absolute text-3xl font-bold text-white">80%</div>
          </div>
          <h3 className="text-lg font-semibold text-white">Course Success Probability</h3>
          <p className="text-sm text-slate-400 mt-2">Based on Bayesian Network simulation of 1,000 synthetic student profiles.</p>
        </div>
      </div>
    </div>
  );
}
