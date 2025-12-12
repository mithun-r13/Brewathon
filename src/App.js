import React, { useState } from 'react';
import { MessageSquare, Code, Users, Search, Bell, Menu, X, Home, Briefcase, Heart, Star, Send, ThumbsUp, Settings, Moon, Sun, Plus, Hash, Bookmark, Github, Linkedin, Globe, MessageCircle, CheckCircle } from 'lucide-react';

export default function TechHub() {
  const [view, setView] = useState('landing');
  const [dark, setDark] = useState(true);
  const [sidebar, setSidebar] = useState(true);
  const [auth, setAuth] = useState(false);
  const [chan, setChan] = useState('web-dev');
  const [proj, setProj] = useState(null);

  const user = {
    name: "Alex Chen",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    bio: "Full-stack developer | AI enthusiast",
    skills: ["React", "Node.js", "Python", "AI/ML"]
  };

  const channels = [
    { id: 'web-dev', name: 'Web Development', color: 'text-blue-400' },
    { id: 'ai-ml', name: 'AI & ML', color: 'text-purple-400' },
    { id: 'iot', name: 'IoT & Hardware', color: 'text-green-400' },
  ];

  const projects = [
    {
      id: 1,
      title: "Real-time Collaboration Tool",
      author: "Sarah Kim",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
      desc: "WebSocket-based platform for remote teams",
      tags: ["React", "WebSocket", "Node.js"],
      stars: 234,
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=250&fit=crop"
    },
    {
      id: 2,
      title: "AI Code Assistant",
      author: "Mike Johnson",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mike",
      desc: "VS Code extension with GPT-4",
      tags: ["TypeScript", "AI", "VSCode"],
      stars: 567,
      img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop"
    },
    {
      id: 3,
      title: "IoT Weather Station",
      author: "Emma Davis",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma",
      desc: "Smart monitoring with Raspberry Pi",
      tags: ["Python", "IoT", "RPi"],
      stars: 189,
      img: "https://images.unsplash.com/photo-1592659762303-90081d34b277?w=400&h=250&fit=crop"
    }
  ];

  const msgs = [
    { id: 1, user: "Jordan", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan", text: "Anyone working on Next.js 14? Let's collaborate!", time: "2m", hearts: 5 },
    { id: 2, user: "Taylor", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Taylor", text: "Check out this React Server Components article!", time: "15m", hearts: 12 },
  ];

  const questions = [
    { id: 1, title: "How to optimize React for large lists?", author: "Dev", votes: 42, answers: 8, tags: ["React"], ok: true },
    { id: 2, title: "Best practices for Node.js microservices?", author: "Lisa", votes: 31, answers: 5, tags: ["Node.js"], ok: false },
  ];

  const bg = dark ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900';
  const card = dark ? 'bg-gray-800' : 'bg-white';
  const border = dark ? 'border-gray-700' : 'border-gray-200';
  const hover = dark ? 'hover:bg-gray-700' : 'hover:bg-gray-100';

  if (!auth || view === 'landing') {
    return (
      <div className={`min-h-screen ${bg}`}>
        <nav className={`${card} border-b ${border} px-6 py-4`}>
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Code className="w-8 h-8 text-blue-500" />
              <span className="text-2xl font-bold">TechHub</span>
            </div>
            <div className="flex items-center space-x-4">
              <button onClick={() => setDark(!dark)} className={`p-2 rounded-lg ${hover}`}>
                {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button onClick={() => { setAuth(true); setView('feed'); }} className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                Join Community
              </button>
            </div>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            Share. Collaborate. Build from anywhere.
          </h1>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Join thousands of developers sharing projects and solving problems together.
          </p>
          <div className="flex justify-center space-x-4 mb-20">
            <button onClick={() => { setAuth(true); setView('feed'); }} className="px-8 py-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-lg font-semibold">
              Get Started
            </button>
            <button onClick={() => setView('projects')} className={`px-8 py-4 ${card} border ${border} rounded-lg ${hover} text-lg font-semibold`}>
              Explore Projects
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map(p => (
              <div key={p.id} className={`${card} rounded-xl overflow-hidden border ${border} ${hover} cursor-pointer`} onClick={() => { setProj(p); setView('detail'); }}>
                <img src={p.img} alt={p.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{p.title}</h3>
                  <p className="text-gray-400 text-sm mb-4">{p.desc}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-2">
                      {p.tags.slice(0, 2).map(t => (
                        <span key={t} className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded text-xs">{t}</span>
                      ))}
                    </div>
                    <div className="flex items-center space-x-1 text-yellow-400">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm">{p.stars}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex h-screen ${bg}`}>
      <div className={`${sidebar ? 'w-64' : 'w-0'} ${card} border-r ${border} transition-all overflow-hidden`}>
        <div className={`p-4 border-b ${border}`}>
          <div className="flex items-center space-x-2">
            <Code className="w-6 h-6 text-blue-500" />
            <span className="font-bold text-lg">TechHub</span>
          </div>
        </div>
        
        <nav className="p-4 space-y-2">
          <button onClick={() => setView('feed')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${view === 'feed' ? 'bg-blue-500/20 text-blue-400' : hover}`}>
            <Home className="w-5 h-5" />
            <span>Feed</span>
          </button>
          <button onClick={() => setView('projects')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${view === 'projects' ? 'bg-blue-500/20 text-blue-400' : hover}`}>
            <Code className="w-5 h-5" />
            <span>Projects</span>
          </button>
          <button onClick={() => setView('channels')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${view === 'channels' ? 'bg-blue-500/20 text-blue-400' : hover}`}>
            <MessageSquare className="w-5 h-5" />
            <span>Channels</span>
          </button>
          <button onClick={() => setView('qa')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${view === 'qa' ? 'bg-blue-500/20 text-blue-400' : hover}`}>
            <MessageCircle className="w-5 h-5" />
            <span>Q&A</span>
          </button>
          <button onClick={() => setView('profile')} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg ${view === 'profile' ? 'bg-blue-500/20 text-blue-400' : hover}`}>
            <Users className="w-5 h-5" />
            <span>Profile</span>
          </button>
        </nav>

        {view === 'channels' && (
          <div className={`p-4 border-t ${border}`}>
            <h3 className="text-xs font-semibold text-gray-400 mb-3">CHANNELS</h3>
            {channels.map(c => (
              <button key={c.id} onClick={() => setChan(c.id)} className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg ${chan === c.id ? 'bg-blue-500/20' : hover} mb-1`}>
                <Hash className={`w-4 h-4 ${c.color}`} />
                <span className="text-sm">{c.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className={`${card} border-b ${border} px-6 py-4 flex items-center justify-between`}>
          <div className="flex items-center space-x-4">
            <button onClick={() => setSidebar(!sidebar)} className={`p-2 rounded-lg ${hover}`}>
              {sidebar ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className={`flex items-center space-x-2 ${card} border ${border} rounded-lg px-4 py-2 w-96`}>
              <Search className="w-5 h-5 text-gray-400" />
              <input type="text" placeholder="Search..." className="bg-transparent outline-none flex-1" />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button onClick={() => setDark(!dark)} className={`p-2 rounded-lg ${hover}`}>
              {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button className={`p-2 rounded-lg ${hover} relative`}>
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <img src={user.avatar} alt="Avatar" className="w-10 h-10 rounded-full border-2 border-blue-500" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {view === 'feed' && (
            <div className="max-w-4xl mx-auto p-6 space-y-6">
              <h2 className="text-3xl font-bold">Your Feed</h2>
              {projects.map(p => (
                <div key={p.id} className={`${card} rounded-xl border ${border} ${hover} cursor-pointer`} onClick={() => { setProj(p); setView('detail'); }}>
                  <div className="p-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <img src={p.avatar} alt="" className="w-10 h-10 rounded-full" />
                      <div>
                        <div className="font-semibold">{p.author}</div>
                        <div className="text-sm text-gray-400">Posted a project</div>
                      </div>
                    </div>
                    <img src={p.img} alt={p.title} className="w-full h-64 object-cover rounded-lg mb-4" />
                    <h3 className="text-2xl font-bold mb-2">{p.title}</h3>
                    <p className="text-gray-400 mb-4">{p.desc}</p>
                    <div className="flex gap-2 mb-4">
                      {p.tags.map(t => (
                        <span key={t} className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">{t}</span>
                      ))}
                    </div>
                    <div className="flex items-center space-x-6 text-gray-400">
                      <button className="flex items-center space-x-2 hover:text-blue-400">
                        <Star className="w-5 h-5" />
                        <span>{p.stars}</span>
                      </button>
                      <button className="flex items-center space-x-2 hover:text-blue-400">
                        <MessageSquare className="w-5 h-5" />
                        <span>24</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {view === 'projects' && (
            <div className="max-w-7xl mx-auto p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold">Project Hub</h2>
                <button className="flex items-center space-x-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                  <Plus className="w-5 h-5" />
                  <span>New Project</span>
                </button>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {projects.map(p => (
                  <div key={p.id} className={`${card} rounded-xl overflow-hidden border ${border} hover:border-blue-500 cursor-pointer`} onClick={() => { setProj(p); setView('detail'); }}>
                    <img src={p.img} alt={p.title} className="w-full h-48 object-cover" />
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2">{p.title}</h3>
                      <p className="text-gray-400 text-sm mb-4">{p.desc}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1 text-yellow-400">
                          <Star className="w-4 h-4 fill-current" />
                          <span className="text-sm">{p.stars}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {view === 'channels' && (
            <div className="flex-1 flex flex-col">
              <div className={`${card} border-b ${border} px-6 py-4`}>
                <div className="flex items-center space-x-3">
                  <Hash className="w-6 h-6 text-blue-400" />
                  <h2 className="text-xl font-bold">{channels.find(c => c.id === chan)?.name}</h2>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {msgs.map(m => (
                  <div key={m.id} className={`flex items-start space-x-3 p-4 rounded-lg ${hover}`}>
                    <img src={m.avatar} alt="" className="w-10 h-10 rounded-full" />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-semibold">{m.user}</span>
                        <span className="text-xs text-gray-400">{m.time}</span>
                      </div>
                      <p className="text-gray-300">{m.text}</p>
                      <button className="flex items-center space-x-1 text-sm text-gray-400 hover:text-blue-400 mt-2">
                        <Heart className="w-4 h-4" />
                        <span>{m.hearts}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className={`${card} border-t ${border} p-4`}>
                <div className="flex items-center space-x-3">
                  <input type="text" placeholder="Message..." className={`flex-1 ${card} border ${border} rounded-lg px-4 py-3 outline-none`} />
                  <button className="p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {view === 'qa' && (
            <div className="max-w-5xl mx-auto p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold">Questions & Answers</h2>
                <button className="flex items-center space-x-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                  <Plus className="w-5 h-5" />
                  <span>Ask</span>
                </button>
              </div>
              <div className="space-y-4">
                {questions.map(q => (
                  <div key={q.id} className={`${card} rounded-xl p-6 border ${border} ${hover} cursor-pointer`}>
                    <div className="flex space-x-6">
                      <div className="flex flex-col items-center space-y-2">
                        <ThumbsUp className="w-5 h-5 text-green-400" />
                        <span className="text-sm font-bold">{q.votes}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-2 flex items-center">
                          {q.title}
                          {q.ok && <CheckCircle className="w-5 h-5 text-green-400 ml-2" />}
                        </h3>
                        <div className="flex items-center space-x-3 text-sm text-gray-400 mb-3">
                          <span>Asked by {q.author}</span>
                        </div>
                        <div className="flex gap-2">
                          {q.tags.map(t => (
                            <span key={t} className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">{t}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {view === 'profile' && (
            <div className="max-w-5xl mx-auto p-6">
              <div className={`${card} rounded-xl overflow-hidden border ${border}`}>
                <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-500"></div>
                <div className="px-8 pb-8">
                  <img src={user.avatar} alt="" className="w-32 h-32 rounded-full border-4 border-gray-900 -mt-16 mb-6" />
                  <h2 className="text-3xl font-bold mb-2">{user.name}</h2>
                  <p className="text-gray-400 mb-6">{user.bio}</p>
                  <div className="flex space-x-3 mb-8">
                    <Github className="w-5 h-5 text-gray-400 hover:text-blue-400 cursor-pointer" />
                    <Linkedin className="w-5 h-5 text-gray-400 hover:text-blue-400 cursor-pointer" />
                    <Globe className="w-5 h-5 text-gray-400 hover:text-blue-400 cursor-pointer" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3">Skills</h3>
                  <div className="flex gap-2">
                    {user.skills.map(s => (
                      <span key={s} className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {view === 'detail' && proj && (
            <div className="max-w-5xl mx-auto p-6">
              <button onClick={() => setView('projects')} className="text-blue-400 hover:underline mb-6">← Back</button>
              <div className={`${card} rounded-xl overflow-hidden border ${border}`}>
                <img src={proj.img} alt={proj.title} className="w-full h-96 object-cover" />
                <div className="p-8">
                  <h1 className="text-4xl font-bold mb-4">{proj.title}</h1>
                  <p className="text-xl text-gray-400 mb-6">{proj.desc}</p>
                  <div className="flex gap-2 mb-8">
                    {proj.tags.map(t => (
                      <span key={t} className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg">{t}</span>
                    ))}
                  </div>
                  <button className="flex items-center space-x-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                    <Star className="w-5 h-5" />
                    <span>Star Project</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
