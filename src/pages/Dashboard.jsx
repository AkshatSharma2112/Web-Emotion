import React from 'react';
import { Line } from 'react-chartjs-2';
import { 
  BarChart2, 
  Mic, 
  MessageSquare, 
  Settings, 
  LogOut, 
  TrendingUp, 
  AlertTriangle, 
  User 
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from "chart.js";

// Register ChartJS modules
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function Dashboard() {
  // Mock Data for Table Logs
  const analysisLogs = [
    { date: "31-Jan-2026 03:03", id: "000005000001", emotion: "Sad", emoji: "😔", score: 45, color: "bg-yellow-500" },
    { date: "29-Jan-2026 03:58", id: "000005000002", emotion: "Happy", emoji: "😊", score: 12, color: "bg-emerald-400" },
    { date: "27-Apr-2026 03:51", id: "000005000003", emotion: "Angry", emoji: "😡", score: 25, color: "bg-red-500" }
  ];

  // Chart Data Configuration
  const chartData = {
    labels: ['0 days', '4 days', '9 days', '13 days', '18 days', '23 days', '30 days'],
    datasets: [
      {
        label: 'Voice Distress',
        data: [18, 12, 14, 11, 16, 9, 17],
        borderColor: '#6366F1',
        borderWidth: 2.5,
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 180);
          gradient.addColorStop(0, 'rgba(99, 102, 241, 0.35)');
          gradient.addColorStop(1, 'rgba(99, 102, 241, 0.0)');
          return gradient;
        },
        fill: true,
        tension: 0.4,
        pointRadius: 0
      },
      {
        label: 'Silence Index',
        data: [4, 10, 8, 14, 11, 19, 13],
        borderColor: '#22D3EE',
        borderWidth: 2.5,
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 180);
          gradient.addColorStop(0, 'rgba(34, 211, 238, 0.25)');
          gradient.addColorStop(1, 'rgba(34, 211, 238, 0.0)');
          return gradient;
        },
        fill: true,
        tension: 0.4,
        pointRadius: 0
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#6B7280', font: { size: 10 } } },
      y: { grid: { color: 'rgba(30, 41, 59, 0.4)' }, min: 0, max: 25, ticks: { stepSize: 5, color: '#6B7280', font: { size: 10 } } }
    }
  };

  return (
    <div className="min-h-screen bg-[#050A15] text-[#F3F4F6] flex font-sans antialiased overflow-hidden selection:bg-indigo-500/30">
      
      {/* 1. SIDEBAR NAVIGATION */}
      <aside className="w-64 bg-[#0B111E] border-r border-[#1E293B] flex flex-col justify-between p-6 shrink-0">
        <div className="space-y-8">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-tr from-pink-500 to-indigo-500 rounded-full shadow-md shadow-pink-500/20"></div>
            <div>
              <h2 className="text-md font-bold tracking-wider text-white">EMOTION AI</h2>
              <p className="text-[10px] text-gray-500 font-medium">Human Emotion AI System</p>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="space-y-1.5">
            <a href="#overview" className="flex items-center space-x-3 bg-[#121926]/80 text-white px-4 py-3 rounded-xl border-l-4 border-indigo-500 transition font-medium text-sm">
              <BarChart2 className="w-4 h-4 text-indigo-400" />
              <span>Overview</span>
            </a>
            <a href="#analyzer" className="flex items-center space-x-3 text-gray-400 hover:text-white hover:bg-[#121926]/40 px-4 py-3 rounded-xl transition text-sm">
              <Mic className="w-4 h-4" />
              <span>Voice Analyzer</span>
            </a>
            <a href="#insights" className="flex items-center space-x-3 text-gray-400 hover:text-white hover:bg-[#121926]/40 px-4 py-3 rounded-xl transition text-sm">
              <MessageSquare className="w-4 h-4" />
              <span>Chat Insights</span>
            </a>
            <a href="#settings" className="flex items-center space-x-3 text-gray-400 hover:text-white hover:bg-[#121926]/40 px-4 py-3 rounded-xl transition text-sm">
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </a>
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="border-t border-[#1E293B] pt-4 space-y-1">
          <a href="#settings" className="flex items-center space-x-3 text-gray-400 hover:text-white px-4 py-2.5 rounded-xl transition text-sm">
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </a>
          <button className="w-full flex items-center space-x-3 text-red-400 hover:text-red-300 px-4 py-2.5 rounded-xl transition text-sm text-left">
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN LAYOUT WRAPPER */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* 2. CENTER SECTION: METRICS FEED */}
        <main className="flex-1 p-6 overflow-y-auto space-y-6">
          
          {/* User Profile Summary Header */}
          <div className="flex items-center space-x-4 bg-[#121926]/40 border border-[#1E293B]/60 p-4 rounded-2xl max-w-sm">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white text-md shadow-inner">
              AM
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Alex Mercer</h3>
              <p className="text-xs text-gray-400">Researcher | Student</p>
            </div>
          </div>

          {/* Analysis Stats Grid */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white tracking-wide">Analysis History</h2>
            
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Left Blocks */}
              <div className="grid grid-cols-2 gap-3 xl:col-span-1">
                <div className="bg-[#121926] border border-[#1E293B]/70 p-4 rounded-xl flex flex-col justify-between">
                  <span className="text-xs text-gray-400 font-medium">Analyses:</span>
                  <span className="text-xl font-bold text-indigo-400 mt-2">24/50</span>
                </div>
                <div className="bg-[#121926] border border-[#1E293B]/70 p-4 rounded-xl flex flex-col justify-between">
                  <span className="text-xs text-gray-400 font-medium">Peak Silence:</span>
                  <span className="text-xl font-bold text-purple-400 mt-2">18s</span>
                </div>
                <div className="bg-[#121926] border border-[#1E293B]/70 p-4 rounded-xl flex flex-col justify-between">
                  <span className="text-xs text-gray-400 font-medium">Peak Silence:</span>
                  <span className="text-xl font-bold text-purple-400 mt-2">14s</span>
                </div>
                <div className="bg-[#121926] border border-[#1E293B]/70 p-4 rounded-xl flex flex-col justify-between">
                  <span className="text-xs text-gray-400 font-medium">Average Mood:</span>
                  <span className="text-sm font-bold text-yellow-500 mt-2">Slightly Stressed</span>
                </div>
              </div>

              {/* Main Line Graph */}
              <div className="bg-[#121926] border border-[#1E293B] p-5 rounded-2xl xl:col-span-2">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-bold text-gray-200">Historical Trend</h3>
                  <div className="flex space-x-4 text-xs font-medium">
                    <span className="flex items-center space-x-1.5">
                      <span className="w-2 h-2 bg-[#6366F1] rounded-full"></span>
                      <span className="text-gray-400">Voice Distress</span>
                    </span>
                    <span className="flex items-center space-x-1.5">
                      <span className="w-2 h-2 bg-[#22D3EE] rounded-full"></span>
                      <span className="text-gray-400">Silence Index</span>
                    </span>
                  </div>
                </div>
                <div className="h-44">
                  <Line data={chartData} options={chartOptions} />
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Logs Table View */}
          <div className="bg-[#121926] border border-[#1E293B] rounded-2xl overflow-hidden shadow-xl">
            <div className="p-4 border-b border-[#1E293B]">
              <h3 className="text-sm font-bold text-white">Detailed Log Parameters</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#0B111E] text-gray-400 text-xs font-semibold uppercase tracking-wider border-b border-[#1E293B]">
                  <tr>
                    <th className="p-4">Date & Time</th>
                    <th className="p-4">Session ID</th>
                    <th className="p-4">Detected Emotion</th>
                    <th className="p-4">Silence Score</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1E293B]/60 bg-[#121926]/50">
                  {analysisLogs.map((log, index) => (
                    <tr key={index} className="hover:bg-[#121926] transition">
                      <td className="p-4 font-medium text-gray-300">{log.date}</td>
                      <td className="p-4 font-mono text-xs text-gray-500">{log.id}</td>
                      <td className="p-4 flex items-center space-x-2">
                        <span>{log.emoji}</span> 
                        <span className="font-medium text-gray-300">{log.emotion}</span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold text-xs">{log.score}/100</span>
                          <div className="w-16 bg-gray-800 h-1.5 rounded-full overflow-hidden">
                            <div className={`${log.color} h-full rounded-full`} style={{ width: `${log.score}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-right">
                        <button className="bg-[#1E293B] hover:bg-indigo-600 hover:text-white text-xs px-3 py-1.5 rounded-lg text-gray-300 transition font-medium">
                          Deep Dive
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>

        {/* 3. RIGHT PANEL: LIVE CONTEXT */}
        <aside className="w-full lg:w-80 bg-[#0B111E]/90 border-l border-[#1E293B] p-6 flex flex-col space-y-6 shrink-0 overflow-y-auto">
          <div>
            <h2 className="text-lg font-bold text-white tracking-wide mb-4">Live Context & Chats</h2>
            
            {/* Circular Gauge Block */}
            <div className="bg-[#121926] border border-[#1E293B] rounded-2xl p-6 flex flex-col items-center justify-center space-y-3 shadow-lg">
              <div className="relative w-32 h-32 flex items-center justify-center">
                <div 
                  className="absolute inset-0 rounded-full" 
                  style={{
                    background: 'conic-gradient(#6366F1 0% 75%, #1E293B 75% 100%)',
                    mask: 'radial-gradient(transparent 58%, black 60%)',
                    WebkitMask: 'radial-gradient(transparent 58%, black 60%)'
                  }}
                ></div>
                <div className="text-center z-10">
                  <span className="text-2xl font-black text-white tracking-tight">75%</span>
                  <p className="text-[10px] text-emerald-400 font-bold uppercase mt-0.5">Positive</p>
                </div>
              </div>
              <div className="text-center pt-2">
                <h4 className="text-xs font-bold text-gray-200">Overall Positive</h4>
                <p className="text-[11px] text-gray-500">Overall Emotion Score</p>
              </div>
            </div>
          </div>

          {/* AI Semantic Logs Stream */}
          <div className="space-y-3 flex-1">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center space-x-1">
              <TrendingUp className="w-3 h-3 text-indigo-400" />
              <span>AI Behavioral Tags</span>
            </h4>
            
            <div className="bg-[#121926]/70 border border-[#1E293B]/70 rounded-xl p-3.5 space-y-2.5">
              <p className="text-xs text-gray-400 leading-relaxed">
                Chat detects anomalous topic avoidance semantics when discussing milestones.
              </p>
              <div className="flex flex-wrap gap-1.5">
                <span className="text-[10px] bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-0.5 rounded-md font-semibold flex items-center space-x-1">
                  <AlertTriangle className="w-2.5 h-2.5" />
                  <span>Work Stress</span>
                </span>
                <span className="text-[10px] bg-[#1E293B] text-gray-300 px-2 py-0.5 rounded-md font-medium">Deadlines</span>
              </div>
            </div>

            <div className="bg-[#121926]/70 border border-[#1E293B]/70 rounded-xl p-3.5 space-y-2.5">
              <p className="text-xs text-gray-400 leading-relaxed">
                Speech parameters computed a steep drop in natural response tempo.
              </p>
              <div className="flex flex-wrap gap-1.5">
                <span className="text-[10px] bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 px-2 py-0.5 rounded-md font-semibold">Topic Avoidance</span>
              </div>
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
}