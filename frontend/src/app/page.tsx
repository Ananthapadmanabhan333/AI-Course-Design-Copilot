export default function Home() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-white tracking-tight">Overview</h2>
        <p className="text-slate-400 mt-2">Monitor your autonomous course generation and student simulations.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Metric Card 1 */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="text-slate-400 text-sm font-medium mb-2">Active Agents</div>
          <div className="text-4xl font-bold text-white">8<span className="text-lg text-indigo-400 ml-2">Online</span></div>
        </div>
        
        {/* Metric Card 2 */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="text-slate-400 text-sm font-medium mb-2">Knowledge Graph Nodes</div>
          <div className="text-4xl font-bold text-white">1,432</div>
        </div>

        {/* Metric Card 3 */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="text-slate-400 text-sm font-medium mb-2">Simulated Retention Rate</div>
          <div className="text-4xl font-bold text-emerald-400">89.4%</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Activity Feed */}
        <section className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Agent Activity</h3>
          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-sm font-bold border border-indigo-500/30">CA</div>
              <div>
                <p className="text-sm text-slate-300">Curriculum Architect completed module dependencies for "Neural Networks".</p>
                <p className="text-xs text-slate-500 mt-1">Just now</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-sm font-bold border border-cyan-500/30">LO</div>
              <div>
                <p className="text-sm text-slate-300">Learning Outcomes Engineer generated 12 new Bloom-aligned objectives.</p>
                <p className="text-xs text-slate-500 mt-1">2 mins ago</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded bg-rose-500/20 text-rose-400 flex items-center justify-center text-sm font-bold border border-rose-500/30">SC</div>
              <div>
                <p className="text-sm text-slate-300">Student Simulator detected high cognitive load in Module 4.</p>
                <p className="text-xs text-slate-500 mt-1">15 mins ago</p>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full text-left px-4 py-3 bg-slate-800/50 hover:bg-slate-800 rounded-lg border border-slate-700 transition-colors flex justify-between items-center group">
              <span className="text-sm text-slate-200">Start New Generation Cycle</span>
              <span className="text-indigo-400 group-hover:translate-x-1 transition-transform">→</span>
            </button>
            <button className="w-full text-left px-4 py-3 bg-slate-800/50 hover:bg-slate-800 rounded-lg border border-slate-700 transition-colors flex justify-between items-center group">
              <span className="text-sm text-slate-200">View Explainability Report</span>
              <span className="text-indigo-400 group-hover:translate-x-1 transition-transform">→</span>
            </button>
            <button className="w-full text-left px-4 py-3 bg-slate-800/50 hover:bg-slate-800 rounded-lg border border-slate-700 transition-colors flex justify-between items-center group">
              <span className="text-sm text-slate-200">Run Student Simulation</span>
              <span className="text-indigo-400 group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
