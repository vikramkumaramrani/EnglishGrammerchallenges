
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { HashRouter as Router, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import { BookOpen, Trophy, Sparkles, Wind, ChevronLeft, CheckCircle2, Star, Filter } from 'lucide-react';
import { GAMES_DATA } from './constants';
import { Game, GameCategory, UserProgress, GameType } from './types';

// --- CURSOR FOLLOWER ---

const CursorFollower: React.FC = () => {
  const followerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const mousePos = useRef({ x: 0, y: 0 });
  const followerPos = useRef({ x: 0, y: 0 });
  const animationFrameId = useRef<number>();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const animate = () => {
      const dx = mousePos.current.x - followerPos.current.x;
      const dy = mousePos.current.y - followerPos.current.y;
      
      followerPos.current.x += dx * 0.15;
      followerPos.current.y += dy * 0.15;
      
      setPosition({ x: followerPos.current.x, y: followerPos.current.y });
      animationFrameId.current = requestAnimationFrame(animate);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    animationFrameId.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  return (
    <div
      ref={followerRef}
      className={`fixed pointer-events-none z-30 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      style={{
        width: '30px',
        height: '30px',
        left: `${position.x - 15}px`,
        top: `${position.y - 15}px`,
      }}
    >
      <div className="w-full h-full rounded-full border-2 border-indigo-400 opacity-70" />
      <div className="absolute inset-1 rounded-full border border-indigo-300 opacity-50" />
      <div className="absolute inset-2 rounded-full bg-indigo-400 opacity-20" />
    </div>
  );
};

// --- UTILS & AUDIO ---

const playFireworkSound = () => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    // Create a series of pops
    for (let i = 0; i < 3; i++) {
      const startTime = audioCtx.currentTime + i * 0.2;
      
      // Low thud (the launch/initial burst)
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(150 - (i * 20), startTime);
      osc.frequency.exponentialRampToValueAtTime(0.01, startTime + 0.5);
      gain.gain.setValueAtTime(0.1, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.5);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(startTime);
      osc.stop(startTime + 0.5);

      // High sizzle (the sparks)
      const bufferSize = audioCtx.sampleRate * 0.5;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let j = 0; j < bufferSize; j++) {
        data[j] = Math.random() * 2 - 1;
      }
      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;
      const noiseGain = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.value = 2000;
      
      noiseGain.gain.setValueAtTime(0.05, startTime + 0.1);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.6);
      
      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(audioCtx.destination);
      noise.start(startTime + 0.1);
    }
  } catch (e) {
    console.error("Audio failed to play", e);
  }
};

// --- COMPONENTS ---

const ThreeDotsLoader: React.FC<{ color?: string }> = ({ color = "bg-indigo-600" }) => (
  <div className="flex items-center justify-center space-x-2">
    <div className={`w-3 h-3 ${color} rounded-full animate-loader-bounce`} style={{ animationDelay: '0s' }}></div>
    <div className={`w-3 h-3 ${color} rounded-full animate-loader-bounce`} style={{ animationDelay: '0.2s' }}></div>
    <div className={`w-3 h-3 ${color} rounded-full animate-loader-bounce`} style={{ animationDelay: '0.4s' }}></div>
  </div>
);

const FireworksOverlay: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      alpha: number;
      color: string;
    }

    let particles: Particle[] = [];
    const colors = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];

    const createFirework = (x: number, y: number) => {
      const color = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < 40; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 2;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color
        });
      }
    };

    let animationFrame: number;
    let lastLaunch = 0;

    const animate = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (time - lastLaunch > 400 && particles.length < 200) {
        createFirework(
          Math.random() * canvas.width,
          Math.random() * (canvas.height * 0.6)
        );
        lastLaunch = time;
      }

      particles = particles.filter(p => p.alpha > 0.01);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05; // gravity
        p.alpha *= 0.96;
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-40" />;
};

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 py-4 px-4 md:px-6">
      <div className="flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group" onClick={() => setMobileMenuOpen(false)}>
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 group-hover:scale-110 transition-transform">
            <Wind size={24} />
          </div>
          <div className="hidden sm:block">
            <h1 className="font-serif text-2xl font-bold text-slate-800 leading-tight">ZenLinguist</h1>
            <p className="text-xs text-slate-500 font-medium tracking-wide uppercase">Relax & Learn</p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">Games</Link>
          <div className="h-6 w-px bg-slate-200" />
          <div className="flex items-center gap-2 text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100">
            <Star size={18} fill="currentColor" />
            <span className="font-bold">5,240</span>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-slate-600 hover:text-indigo-600 transition-colors"
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="md:hidden mt-4 pt-4 px-2 border-t border-slate-200 space-y-4">
          <Link
            to="/"
            className="block text-slate-600 hover:text-indigo-600 font-medium transition-colors py-3 px-3 rounded-lg hover:bg-slate-50 text-base"
            onClick={() => setMobileMenuOpen(false)}
          >
            Games
          </Link>
          <div className="flex items-center justify-between sm:justify-start gap-2 text-amber-600 bg-amber-50 px-4 py-3 rounded-full border border-amber-100 w-full sm:w-fit">
            <Star size={16} sm:size={18} fill="currentColor" />
            <span className="font-bold text-sm sm:text-base">5,240</span>
          </div>
        </nav>
      )}
    </header>
  );
};

const Footer: React.FC = () => (
  <footer className="bg-slate-50 border-t border-slate-200 py-12 px-6">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
      <div>
        <h3 className="font-serif text-xl font-bold text-slate-800 mb-4">ZenLinguist</h3>
        <p className="text-slate-500 leading-relaxed">
          The world's most calming way to master the English language. 
          Science-backed mini-games for the mindful student.
        </p>
      </div>
      <div>
        <h4 className="font-bold text-slate-800 mb-4">Quick Links</h4>
        <ul className="space-y-2 text-slate-500">
          <li><Link to="/" className="hover:text-indigo-600">Home</Link></li>
          <li><a href="#" className="hover:text-indigo-600">About the Methodology</a></li>
          <li><a href="#" className="hover:text-indigo-600">Progress Tracking</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-slate-800 mb-4">Our Mission</h4>
        <p className="text-slate-500 italic">
          "Language learning doesn't have to be stressful. It can be a moment of zen in your day."
        </p>
      </div>
    </div>
    <div className="text-center mt-12 pt-8 border-t border-slate-200 text-slate-400 text-sm">
      &copy; {new Date().getFullYear()} ZenLinguist. All rights reserved.
    </div>
  </footer>
);

// --- VIEWS ---

const Home: React.FC = () => {
  const [filter, setFilter] = useState<GameCategory | 'All'>('All');
  const [search, setSearch] = useState('');

  const filteredGames = GAMES_DATA.filter(game => {
    const matchesFilter = filter === 'All' || game.category === filter;
    const matchesSearch = game.title.toLowerCase().includes(search.toLowerCase()) || 
                         game.description.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen pb-20">
      <section className="bg-gradient-to-b from-indigo-50/50 to-transparent py-16 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block bg-white px-4 py-1.5 rounded-full text-indigo-600 font-bold text-sm shadow-sm mb-6 border border-indigo-50">
            ✨ 50 UNIQUE GAMES
          </span>
          <h2 className="font-serif text-5xl md:text-6xl text-slate-900 mb-6 leading-tight">
            Quiet your mind, <br />
            <span className="text-indigo-600 italic">perfect your English.</span>
          </h2>
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Choose from 50 handcrafted experiences designed to build grammar, vocabulary, and confidence while you relax.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <input 
                type="text" 
                placeholder="Find a game..." 
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-slate-200 shadow-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-700"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-slate-200 shadow-sm">
              <Filter className="text-slate-400" size={20} />
              <select 
                className="bg-transparent text-slate-700 font-medium focus:outline-none cursor-pointer"
                value={filter}
                onChange={(e) => setFilter(e.target.value as any)}
              >
                <option value="All">All Categories</option>
                {Object.values(GameCategory).map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredGames.map((game, idx) => (
            <Link 
              key={game.id} 
              to={`/game/${game.id}`}
              className={`group relative overflow-hidden rounded-[2rem] p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-200/50 ${game.themeColor} border border-transparent hover:border-white`}
            >
              <div className="mb-6 flex justify-between items-start">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-800 shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                  {idx % 4 === 0 ? <Sparkles size={24} /> : idx % 3 === 0 ? <Wind size={24} /> : <Trophy size={24} />}
                </div>
                <span className="bg-white/50 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-slate-600">
                  {game.difficulty}
                </span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-slate-800 mb-2 group-hover:text-indigo-900 transition-colors">
                {game.title}
              </h3>
              <p className="text-slate-500 text-sm mb-6 leading-relaxed line-clamp-2">
                {game.description}
              </p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{game.category}</span>
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <ChevronLeft size={16} className="rotate-180 text-indigo-600" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

// --- GAME VIEW & ENGINE ---

const GamePlayer: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const game = GAMES_DATA.find(g => g.id === id);
  
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'complete'>('intro');
  const [isPreparing, setIsPreparing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<{ msg: string; success: boolean } | null>(null);

  // Trigger audio and fireworks when complete
  useEffect(() => {
    if (gameState === 'complete') {
      playFireworkSound();
    }
  }, [gameState]);

  if (!game) return <div>Game not found</div>;

  const handleBeginExperience = () => {
    setIsPreparing(true);
    // Artificial delay for a "moment of focus"
    setTimeout(() => {
      setIsPreparing(false);
      setGameState('playing');
    }, 1200);
  };

  const handleNext = () => {
    setFeedback(null);
    const content = game.content;
    const totalSteps = content.questions?.length || content.words?.length || content.pairs?.length || content.sentences?.length || 1;
    
    if (currentStep < totalSteps - 1) {
      setCurrentStep(s => s + 1);
    } else {
      setGameState('complete');
    }
  };

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore(s => s + 100);
      setFeedback({ msg: "Wonderful. Take a deep breath.", success: true });
    } else {
      setFeedback({ msg: "Let's try that again softly.", success: false });
    }
  };

  const renderGameContent = () => {
    const { content, type } = game;

    switch (type) {
      case GameType.QUIZ:
      case GameType.FILL_BLANKS: {
        const q = content.questions[currentStep];
        return (
          <div className="max-w-2xl mx-auto text-center space-y-12">
            <h3 className="text-3xl font-serif text-slate-800 leading-snug">
              {q.question || q.sentence.replace('___', '______')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {q.options.map((opt: string) => (
                <button
                  key={opt}
                  onClick={() => handleAnswer(opt === q.answer)}
                  disabled={feedback?.success}
                  className={`p-6 rounded-2xl border-2 transition-all text-xl font-medium
                    ${feedback?.success && opt === q.answer ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 
                      feedback && opt !== q.answer ? 'border-slate-100 bg-slate-50 text-slate-300' :
                      'border-slate-200 hover:border-indigo-400 hover:bg-indigo-50 text-slate-700'}
                  `}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        );
      }
      case GameType.SCRAMBLE: {
        const word = content.words[currentStep];
        const scrambled = word.split('').sort(() => Math.random() - 0.5).join('');
        return (
          <div className="max-w-2xl mx-auto text-center space-y-12">
            <div className="flex justify-center gap-4">
              {scrambled.split('').map((char: string, i: number) => (
                <div key={i} className="w-14 h-14 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center justify-center text-2xl font-bold text-slate-700 uppercase">
                  {char}
                </div>
              ))}
            </div>
            <div className="space-y-4">
              <input 
                type="text" 
                autoFocus
                placeholder="Type the word..."
                className="w-full text-center text-4xl font-serif py-4 bg-transparent border-b-2 border-indigo-200 focus:border-indigo-500 focus:outline-none text-slate-800"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleAnswer(e.currentTarget.value.toLowerCase() === word.toLowerCase());
                    e.currentTarget.value = '';
                  }
                }}
              />
              <p className="text-slate-400">Press Enter to check</p>
            </div>
          </div>
        );
      }
      case GameType.MATCHING: {
        return (
          <div className="text-center">
            <p className="text-slate-500 mb-8 italic">This mechanic is simplified for demo: identify the pair below.</p>
            <div className="grid grid-cols-2 gap-8 max-w-xl mx-auto">
              <div className="p-10 bg-white rounded-3xl shadow-sm border border-slate-200 text-2xl font-bold text-slate-700">
                {content.pairs[currentStep].left}
              </div>
              <div className="p-10 bg-indigo-600 text-white rounded-3xl shadow-xl text-2xl font-bold flex items-center justify-center">
                ?
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-8 max-w-xl mx-auto">
              {[content.pairs[currentStep].right, "Opposite", "Random"].sort().map(opt => (
                <button
                  key={opt}
                  onClick={() => handleAnswer(opt === content.pairs[currentStep].right)}
                  className="p-4 bg-white border border-slate-200 rounded-xl hover:bg-indigo-50 hover:border-indigo-200 transition-all font-medium text-slate-700"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        );
      }
      default:
        return <div>Unsupported game type</div>;
    }
  };

  return (
    <div className={`min-h-screen ${game.themeColor} flex flex-col p-6 md:p-12 relative overflow-hidden`}>
      {gameState === 'complete' && <FireworksOverlay />}
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
         <div className="absolute top-20 left-10 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse" />
         <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-200 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <header className="relative z-10 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 mb-8 sm:mb-12 px-2 sm:px-0">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium transition-all duration-300 bg-white/50 backdrop-blur-sm px-3 sm:px-4 py-2 rounded-full border border-white/50 hover:bg-white/70 text-sm sm:text-base w-full sm:w-auto justify-center sm:justify-start"
        >
          <ChevronLeft size={18} className="sm:w-5 sm:h-5" />
          <span className="truncate">Back to Meadow</span>
        </button>
        <div className="bg-white/50 backdrop-blur-sm px-4 sm:px-6 py-2 rounded-full border border-white/50 flex items-center gap-3 hover:bg-white/70 transition-all duration-300 flex-shrink-0">
           <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
           <span className="text-slate-700 font-bold font-serif tracking-widest text-sm sm:text-base truncate max-w-xs">{game.title}</span>
        </div>
        <div className="text-slate-600 font-bold bg-white/50 px-3 sm:px-4 py-2 rounded-full hover:bg-white/70 transition-all duration-300 text-sm sm:text-base">
          Score: <span className="text-indigo-600">{score}</span>
        </div>
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center">
        {isPreparing ? (
          <div className="flex flex-col items-center justify-center space-y-6">
            <ThreeDotsLoader />
            <p className="text-indigo-600 font-serif italic text-xl animate-pulse">Preparing the mind...</p>
          </div>
        ) : gameState === 'intro' ? (
          <div className="text-center max-w-2xl bg-white/30 backdrop-blur-lg p-12 rounded-[3rem] border border-white/50 shadow-xl">
            <h2 className="text-5xl font-serif text-slate-900 mb-6">Ready to focus?</h2>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed">
              {game.description} Take a deep breath. There is no timer, only progress.
            </p>
            <button 
              onClick={handleBeginExperience}
              className="px-6 md:px-12 py-3 md:py-5 bg-indigo-600 text-white rounded-full font-bold text-lg md:text-xl shadow-2xl shadow-indigo-200 hover:scale-105 active:scale-95 transition-all w-full sm:w-auto"
            >
              Begin Experience
            </button>
          </div>
        ) : gameState === 'playing' ? (
          <div className="w-full">
            <div className="mb-12 max-w-md mx-auto h-2 bg-slate-200 rounded-full overflow-hidden">
               <div 
                 className="h-full bg-indigo-500 transition-all duration-700" 
                 style={{ width: `${((currentStep) / (game.content.questions?.length || game.content.words?.length || 1)) * 100}%` }} 
               />
            </div>
            
            {renderGameContent()}

            {feedback && (
              <div className={`mt-12 text-center flex flex-col items-center animate-bounce-short`}>
                <div className={`flex items-center gap-3 mb-4 px-6 py-3 rounded-full ${feedback.success ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-orange-100 text-orange-700 border border-orange-200'}`}>
                  {feedback.success ? <CheckCircle2 size={24} /> : <Wind size={24} />}
                  <span className="font-medium text-lg">{feedback.msg}</span>
                </div>
                {feedback.success && (
                  <button 
                    onClick={handleNext}
                    className="px-10 py-4 bg-white text-indigo-600 border-2 border-indigo-100 rounded-full font-bold shadow-lg hover:bg-indigo-600 hover:text-white transition-all"
                  >
                    Continue Flow
                  </button>
                )}
              </div>
            )}
          </div>
        ) : gameState === 'complete' ? (
          <div className="text-center max-w-2xl bg-white/40 backdrop-blur-xl p-16 rounded-[4rem] border border-white/60 shadow-2xl relative z-50">
            <div className="w-24 h-24 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
               <Trophy size={48} />
            </div>
            <h2 className="text-5xl font-serif text-slate-900 mb-4 italic">Inner Peace Gained.</h2>
            <p className="text-slate-500 text-xl mb-12">
              You've mastered {game.title}. Your grammar is as clear as a mountain spring.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => navigate('/')}
                className="px-10 py-5 bg-indigo-600 text-white rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-all"
              >
                Find New Games
              </button>
              <button 
                onClick={() => {
                   setGameState('intro');
                   setCurrentStep(0);
                   setScore(0);
                   setFeedback(null);
                }}
                className="px-10 py-5 bg-white text-slate-600 rounded-full font-bold text-lg shadow-sm border border-slate-200 hover:bg-slate-50 transition-all"
              >
                Replay Zen
              </button>
            </div>
          </div>
        ) : null}
      </main>

      <footer className="relative z-10 py-8 text-center text-slate-400 font-medium italic">
        Keep breathing. You are learning effortlessly.
      </footer>

      <style>{`
        @keyframes bounce-short {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        @keyframes loader-bounce {
          0%, 80%, 100% { transform: scale(0); opacity: 0.3; }
          40% { transform: scale(1); opacity: 1; }
        }
        @keyframes cursor-glow {
          0%, 100% { box-shadow: 0 0 8px 2px rgba(99, 102, 241, 0.6), 0 0 12px 4px rgba(99, 102, 241, 0.3); }
          50% { box-shadow: 0 0 12px 3px rgba(99, 102, 241, 0.8), 0 0 18px 6px rgba(99, 102, 241, 0.4); }
        }
        @keyframes cursor-trail {
          0% { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(0); }
        }
        * {
          cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgb(99, 102, 241)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4l10 10M4 4l0 8.5a3 3 0 0 0 3 3h11"/></svg>') 4 4, auto;
        }
        a, button, [role="button"] {
          cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="rgb(99, 102, 241)"><circle cx="12" cy="12" r="8"/></svg>') 12 12, pointer;
          transition: all 0.3s ease;
        }
        input, textarea, select {
          cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgb(99, 102, 241)" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></polyline></svg>') 12 12, text;
        }
        .animate-bounce-short {
          animation: bounce-short 2s infinite ease-in-out;
        }
        .animate-loader-bounce {
          animation: loader-bounce 1.4s infinite ease-in-out both;
        }
        /* Cursor glow effect on focus */
        button:focus, a:focus, input:focus {
          outline: none;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }
        /* Smooth button animations */
        button {
          position: relative;
          overflow: hidden;
        }
        button::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }
        button:active::before {
          width: 300px;
          height: 300px;
        }
      `}</style>
    </div>
  );
};

// --- APP ---

const App: React.FC = () => {
  return (
    <Router>
      <CursorFollower />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/game/:id" element={<GamePlayer />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
