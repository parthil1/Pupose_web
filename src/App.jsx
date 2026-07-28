import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  Heart, Calendar, Camera, BookOpen, Music, Volume2, VolumeX, 
  ChevronRight, ChevronLeft, Star, Coffee, Film, Bike, Mail, 
  MailOpen, RotateCcw, ArrowRight, Check, Sparkles as SparklesIcon 
} from 'lucide-react';
import synth from './utils/audio';

// ==========================================
// BACKGROUND COMPONENTS
// ==========================================

// Twinkling Star Background
const TwinklingStars = () => {
  const [stars, setStars] = useState([]);
  useEffect(() => {
    const starCount = 40;
    const generatedStars = Array.from({ length: starCount }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      delay: Math.random() * 4,
      duration: Math.random() * 3 + 2,
    }));
    setStars(generatedStars);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            boxShadow: '0 0 8px rgba(255, 255, 255, 0.8)',
          }}
          animate={{
            opacity: [0.1, 1, 0.1],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
};

// Floating Heart Particles Component
const FloatingHearts = ({ active }) => {
  const [hearts, setHearts] = useState([]);
  
  useEffect(() => {
    if (!active) {
      setHearts([]);
      return;
    }
    
    // Periodically spawn hearts
    const interval = setInterval(() => {
      setHearts((prev) => [
        ...prev.slice(-25), // Limit to max 25 active hearts for performance
        {
          id: Math.random(),
          x: Math.random() * 100,
          scale: Math.random() * 0.6 + 0.4,
          duration: Math.random() * 4 + 4,
          delay: 0,
        }
      ]);
    }, 800);

    return () => clearInterval(interval);
  }, [active]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ y: "105%", x: `${heart.x}%`, opacity: 0, scale: 0 }}
            animate={{ 
              y: "-10%", 
              opacity: [0, 0.7, 0.7, 0],
              x: [
                `${heart.x}%`, 
                `${heart.x + (Math.random() * 10 - 5)}%`, 
                `${heart.x + (Math.random() * 20 - 10)}%`
              ]
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: heart.duration, ease: "easeOut" }}
            className="absolute text-rosepink-400/35 text-2xl"
          >
            ❤️
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

// ==========================================
// SUBCOMPONENTS
// ==========================================

// Typewriter Text Reveal
const TypewriterText = ({ text, delay = 0, onComplete }) => {
  const [displayText, setDisplayText] = useState('');
  
  useEffect(() => {
    let index = 0;
    let timer;
    const startTimeout = setTimeout(() => {
      timer = setInterval(() => {
        const currentChar = text.charAt(index);
        setDisplayText((prev) => prev + currentChar);
        index++;
        if (index >= text.length) {
          clearInterval(timer);
          if (onComplete) onComplete();
        }
      }, 45); // Speed of typewriter typing
    }, delay * 1000);

    return () => {
      clearTimeout(startTimeout);
      clearInterval(timer);
    };
  }, [text, delay]);

  return <span>{displayText}</span>;
};

// ==========================================
// MAIN APP COMPONENT
// ==========================================

export default function App() {
  const [screen, setScreen] = useState('loading');
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  
  // Gallery Swiper State
  const [galleryIndex, setGalleryIndex] = useState(0);
  const galleryItems = [
    {
      title: "First Date at McDonald's 🍔",
      description: "Eating burgers & fries on our first date, when my Coke cup accidentally tipped over on the table! You laughed so beautifully.",
      image: "/gallery_first_date.png"
    },
    {
      title: "Watching Movies Together 🎬",
      description: "Sharing a bucket of popcorn, getting lost in the story side by side in the cozy theater.",
      image: "/gallery_movie_theatre.png"
    },
    {
      title: "Sunset City Ride 🏍️",
      description: "Riding together on our black Passion Pro BS6 motorcycle, with you sitting behind me shyly, maintaining a sweet distance and holding the grab rail.",
      image: "/gallery_bike_ride.png"
    },
    {
      title: "Shy Theatre Kiss 💋",
      description: "Gently kissing your cheek while you were focused on the screen, making you blush and feel shy in the dark cinema.",
      image: "/gallery_memories.png"
    }
  ];

  // 30 Heartfelt Reasons
  const reasons = [
    "Your smile has the power to fix my absolute worst days.",
    "The way your cheeks turn raspberry-pink when you laugh or blush.",
    "The perfect 10-inch height difference when I wrap my arms around you and you rest your head on my chest.",
    "You make even the simplest ordinary moments feel like a magical adventure.",
    "The way you believe in me, even on days when I struggle to believe in myself.",
    "Your laugh is my absolute favorite sound, and it's completely addictive.",
    "You look unbelievably adorable even when you're pretending to be angry at me.",
    "No matter where we are, being with you makes me feel like I'm finally home.",
    "I can be completely myself, silly and vulnerable around you without any fear.",
    "The way you listen to me and make me feel heard and understood.",
    "Sharing french fries and burgers with you at McDonald's will always be my favorite date night.",
    "The warm feeling I get when you hold my hand tightly while we walk.",
    "How adorable you look when you get super shy and blush when our eyes meet.",
    "How you rest your chin on my shoulder and look up at me with those beautiful eyes.",
    "The cute way you sit behind me on the bike, holding the grab rail and maintaining a shy distance, yet enjoying the ride.",
    "Your soft voice that immediately calms my racing mind and brings me peace.",
    "How you always notice the little details and remember things I've forgotten.",
    "Your pure heart and the endless kindness you show to everyone around you.",
    "The way we can sit in comfortable silence for hours and still feel completely connected.",
    "How you get excited over the smallest things, like a cup of hot chocolate or a movie night.",
    "The beautiful dreams we share of building our future house and life together.",
    "Your gentle reminder that everything is going to be okay whenever I feel stressed.",
    "The way my heart skips a beat every single time I see your name pop up as a notification.",
    "You are my best friend, my ultimate safe place, and the person I cherish the most.",
    "How your tiny hand fits so perfectly inside my larger hand.",
    "The absolute joy I feel when I see you sleeping peacefully, looking like an angel.",
    "The way we can turn a simple grocery shopping trip into a comedy show.",
    "Your patience with my silliness and your willingness to join in on the fun.",
    "The way you love me for exactly who I am, without wanting to change a thing.",
    "Because choosing you was the easiest and best decision I have ever made in my entire life."
  ];
  
  // Track flipped states for the 30 reasons
  const [flippedReasons, setFlippedReasons] = useState(Array(30).fill(false));

  const toggleReasonFlip = (index) => {
    setFlippedReasons((prev) => {
      const copy = [...prev];
      copy[index] = !copy[index];
      return copy;
    });
  };

  // Mini Love Notes State
  const [activeNote, setActiveNote] = useState(null);
  const loveNotes = [
    "I miss you every single second you're not around.",
    "I adore everything about you, Raspberry. Your quirks make you perfect.",
    "You are my absolute comfort. Just hearing your voice makes the world quiet.",
    "You're my favorite human on this entire planet, Mahek.",
    "My forever person. I don't want anyone else but you, ever.",
    "I still get butterflies in my stomach whenever you look at me and smile."
  ];

  // Proposal Button State
  const [maybeCount, setMaybeCount] = useState(0);
  const [maybeStyle, setMaybeStyle] = useState({});
  const [maybeText, setMaybeText] = useState("Maybe 😜");
  const [yesScale, setYesScale] = useState(1);

  // Playful messages when she taps "Maybe"
  const maybeMessages = [
    "Nice try, Raspberry 😂",
    "I know you smiled ❤️",
    "Think carefully 🥹",
    "My heart already chose you.",
    "You look adorable trying.",
  ];

  // Trigger continuous confetti/fireworks helper
  const triggerYesCelebration = () => {
    // 1. Burst Confetti
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 }
    });

    // 2. Continuous fireworks for 6 seconds
    const duration = 6 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);
  };

  // Relationship timer counter calculation (Anniversary: 2026-02-23)
  useEffect(() => {
    const anniversary = new Date("2026-02-23T00:00:00");
    
    const calculateTime = () => {
      const now = new Date();
      const diff = now.getTime() - anniversary.getTime();
      
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      
      setTimeLeft({ days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Loading screen automatic transition
  useEffect(() => {
    if (screen === 'loading') {
      const timer = setTimeout(() => {
        setScreen('welcome');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [screen]);

  // Audio Toggle Wrapper
  const handleMusicToggle = () => {
    if (isPlayingMusic) {
      synth.stop();
      setIsPlayingMusic(false);
    } else {
      synth.start();
      setIsPlayingMusic(true);
    }
  };

  const startProposalMusicAndProceed = () => {
    synth.start();
    setIsPlayingMusic(true);
    
    // Confetti pop on start
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 }
    });
    
    setScreen('story');
  };

  // Playful "Maybe" button hover/tap handler
  const handleMaybeClick = () => {
    const nextCount = maybeCount + 1;
    setMaybeCount(nextCount);
    
    // Make YES button grow and glow brighter
    setYesScale((prev) => prev + 0.15);
    
    // Cycle through messages
    setMaybeText(maybeMessages[(nextCount - 1) % maybeMessages.length]);

    if (nextCount < 6) {
      // Move button randomly within bounds
      // We calculate random Translate values
      const randomX = (Math.random() * 160 - 80); // range from -80px to 80px
      const randomY = (Math.random() * 160 - 80); // range from -80px to 80px
      
      setMaybeStyle({
        transform: `translate(${randomX}px, ${randomY}px)`,
        transition: 'transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)'
      });
    } else {
      // After 5 attempts, let her press it, but reset position
      setMaybeStyle({
        transform: `none`,
        transition: 'transform 0.5s ease'
      });
    }
  };

  // Reset proposal parameters
  const resetProposal = () => {
    setScreen('welcome');
    setMaybeCount(0);
    setMaybeStyle({});
    setMaybeText("Maybe 😜");
    setYesScale(1);
    setEnvelopeOpen(false);
    setFlippedReasons(Array(30).fill(false));
    setActiveNote(null);
  };

  return (
    <div className="min-h-screen bg-[#080211] flex items-center justify-center p-4 overflow-hidden relative font-sans">
      
      {/* Background aurora lights (full screen ambient background) */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#130329] via-[#090214] to-[#2b083c] opacity-90 z-0" />
      <div className="absolute top-10 left-10 w-96 h-96 bg-rosepink-500/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-lavender-500/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
      
      <TwinklingStars />
      <FloatingHearts active={screen !== 'loading' && screen !== 'welcome' && screen !== 'yes'} />

      {/* Persistent Audio Control (shown after loading screen) */}
      {screen !== 'loading' && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="absolute top-6 right-6 z-50 flex items-center gap-2"
        >
          <button 
            onClick={handleMusicToggle}
            className="p-3 rounded-full glass-premium text-rosepink-200 hover:text-rosepink-400 hover:scale-105 active:scale-95 transition-all duration-300"
            aria-label="Toggle romantic music"
          >
            {isPlayingMusic ? <Volume2 size={20} className="animate-pulse" /> : <VolumeX size={20} />}
          </button>
        </motion.div>
      )}

      {/* Main viewport frame targeting standard mobile size 390px x 844px */}
      <div className="w-full max-w-[390px] h-[820px] rounded-[36px] glass-heavy border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.6)] relative overflow-hidden flex flex-col justify-between z-10">
        
        <AnimatePresence mode="wait">
          
          {/* ==========================================
              1. LOADING SCREEN
             ========================================== */}
          {screen === 'loading' && (
            <motion.div
              key="loading"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
            >
              <div className="relative mb-6">
                {/* Pulsing Outer Glow */}
                <div className="absolute inset-0 bg-rosepink-500/30 rounded-full blur-xl animate-ping scale-75" />
                <motion.div
                  animate={{ 
                    scale: [1, 1.15, 1],
                  }}
                  transition={{ 
                    duration: 1.2, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="relative z-10 w-24 h-24 bg-gradient-to-tr from-rosepink-500 to-lavender-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(244,63,94,0.4)]"
                >
                  <Heart className="w-12 h-12 text-white fill-current" />
                </motion.div>
              </div>
              <motion.h2 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xl font-medium tracking-wide text-rosepink-200 animate-pulse"
              >
                Preparing a surprise for Raspberry ❤️
              </motion.h2>
              <p className="text-xs text-purple-300/60 mt-2">Loading Parthil's heart...</p>
            </motion.div>
          )}

          {/* ==========================================
              2. WELCOME SCREEN
             ========================================== */}
          {screen === 'welcome' && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex flex-col items-center justify-between p-8 text-center"
            >
              <div className="mt-8 flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full glass-premium border border-rosepink-400/20 text-xs text-rosepink-200">
                <SparklesIcon size={12} className="text-yellow-300 animate-spin" />
                <span>Crafted by Parthil just for you</span>
              </div>

              <div className="flex flex-col items-center justify-center flex-grow py-6">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={startProposalMusicAndProceed}
                  className="cursor-pointer relative mb-8 group"
                >
                  {/* Glowing halo rings */}
                  <div className="absolute inset-[-10px] bg-gradient-to-tr from-rosepink-500 to-gold-400 rounded-full opacity-40 blur-lg group-hover:opacity-70 transition duration-500 animate-pulse" />
                  <div className="relative w-36 h-36 bg-gradient-to-br from-rosepink-400 via-rosepink-600 to-lavender-700 rounded-full flex items-center justify-center shadow-[0_10px_35px_rgba(244,63,94,0.5)] border border-white/20">
                    <Heart className="w-18 h-18 text-white fill-current animate-pulse-slow" />
                  </div>
                </motion.div>

                <h1 className="text-3xl font-extrabold tracking-tight mb-3 font-title">
                  Hi <span className="text-rosepink-300 font-bold">Raspberry</span> ❤️
                </h1>
                
                <p className="text-sm text-purple-200/80 max-w-[280px] leading-relaxed mb-1">
                  "I've been hiding something inside my heart..."
                </p>
                <p className="text-xs text-purple-300/60 max-w-[240px] italic">
                  "I wanted you to discover it this way."
                </p>
              </div>

              <button
                onClick={startProposalMusicAndProceed}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-rosepink-500 to-lavender-600 hover:from-rosepink-600 hover:to-lavender-700 text-white font-semibold text-base shadow-[0_4px_20px_rgba(244,63,94,0.4)] active:scale-98 transition duration-300 border border-white/10 flex items-center justify-center gap-2"
              >
                <span>Touch Here</span>
                <Heart size={16} className="fill-current animate-bounce" />
              </button>
            </motion.div>
          )}

          {/* ==========================================
              3. STORY SCREEN
             ========================================== */}
          {screen === 'story' && (
            <motion.div
              key="story"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="absolute inset-0 flex flex-col justify-between p-8"
            >
              <div className="text-xs text-purple-300/40 uppercase tracking-widest text-center mt-4">
                Our Story Begins
              </div>

              <div className="flex-grow flex flex-col justify-center gap-4 text-left font-title text-[15px] leading-relaxed text-purple-100/90 py-4">
                <p className="text-rosepink-300 font-semibold text-lg border-b border-purple-500/20 pb-2 mb-2">
                  <TypewriterText text="Dear Raspberry..." delay={0.2} />
                </p>
                <p>
                  <TypewriterText text="I still remember the first time you made me smile." delay={1.8} />
                </p>
                <p>
                  <TypewriterText text="You unknowingly became the most beautiful part of my life." delay={4.0} />
                </p>
                <p>
                  <TypewriterText text="You became my peace." delay={6.5} />
                </p>
                <p>
                  <TypewriterText text="My safe place." delay={8.0} />
                </p>
                <p>
                  <TypewriterText text="My biggest happiness." delay={9.5} />
                </p>
                <p>
                  <TypewriterText text="My favourite notification." delay={11.0} />
                </p>
                <p>
                  <TypewriterText text="My favourite person." delay={12.5} />
                </p>
                <p className="text-gold-200 font-semibold border-t border-purple-500/20 pt-2 mt-2">
                  <TypewriterText text="And my favourite future." delay={14.0} />
                </p>
              </div>

              {/* Delayed Continue button to let her finish reading */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 15.5 }}
                className="w-full"
              >
                <button
                  onClick={() => setScreen('timeline')}
                  className="w-full py-4 rounded-2xl glass-premium-glow text-white font-semibold text-base border border-rosepink-500/30 hover:bg-rosepink-500/10 active:scale-98 transition duration-300 flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(244,63,94,0.2)]"
                >
                  <span>Continue</span>
                  <Heart size={14} className="fill-current text-rosepink-400" />
                </button>
              </motion.div>
            </motion.div>
          )}

          {/* ==========================================
              4. TIMELINE SCREEN
             ========================================== */}
          {screen === 'timeline' && (
            <motion.div
              key="timeline"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="absolute inset-0 flex flex-col justify-between p-6"
            >
              <div className="text-center mt-2">
                <h3 className="text-xs text-purple-300/40 uppercase tracking-widest">Chapters of Us</h3>
                <h2 className="text-lg font-bold text-rosepink-200 mt-1 font-title">Our Romantic Path</h2>
              </div>

              {/* Vertical Scrollable Timeline */}
              <div className="flex-grow my-4 overflow-y-auto pr-1 select-none space-y-4 text-left relative py-2">
                {/* Timeline center line overlay */}
                <div className="absolute left-4 top-4 bottom-4 w-[2px] bg-gradient-to-b from-rosepink-500/80 via-gold-400/50 to-lavender-500/20 pointer-events-none" />

                {/* Timeline Card 1 */}
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="relative pl-10"
                >
                  <div className="absolute left-2.5 top-1.5 w-3.5 h-3.5 rounded-full bg-rosepink-500 border-2 border-white shadow-[0_0_8px_#fb7185] z-10" />
                  <div className="glass-premium p-3.5 rounded-2xl border border-white/5">
                    <span className="text-[10px] text-rosepink-300 font-semibold block mb-1">💬 FEB 23, 2026</span>
                    <h4 className="text-sm font-semibold text-white">We Chatted First Time</h4>
                    <p className="text-xs text-purple-200/70 mt-1">The magical day our conversation started, and my phone screen lit up with the most special notification of my life.</p>
                  </div>
                </motion.div>

                {/* Timeline Card 2 */}
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="relative pl-10"
                >
                  <div className="absolute left-2.5 top-1.5 w-3.5 h-3.5 rounded-full bg-yellow-400 border-2 border-white shadow-[0_0_8px_#f2dd4d] z-10" />
                  <div className="glass-premium p-3.5 rounded-2xl border border-white/5">
                    <span className="text-[10px] text-yellow-300 font-semibold block mb-1">📱 APR 2, 2026</span>
                    <h4 className="text-sm font-semibold text-white">We Exchanged Numbers</h4>
                    <p className="text-xs text-purple-200/70 mt-1">Moving closer, talking day and night, sharing voice notes, and growing fonder of each other with every chat.</p>
                  </div>
                </motion.div>

                {/* Timeline Card 3 */}
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                  className="relative pl-10"
                >
                  <div className="absolute left-2.5 top-1.5 w-3.5 h-3.5 rounded-full bg-purple-500 border-2 border-white shadow-[0_0_8px_#c084fc] z-10" />
                  <div className="glass-premium p-3.5 rounded-2xl border border-white/5">
                    <span className="text-[10px] text-purple-300 font-semibold block mb-1">💖 APR 25, 2026</span>
                    <h4 className="text-sm font-semibold text-white">First "I Love You"</h4>
                    <p className="text-xs text-purple-200/70 mt-1">The day I couldn't hold my feelings back anymore. Parthil confessed his true feelings to his beloved Raspberry.</p>
                  </div>
                </motion.div>

                {/* Timeline Card 4 */}
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 }}
                  className="relative pl-10"
                >
                  <div className="absolute left-2.5 top-1.5 w-3.5 h-3.5 rounded-full bg-rosepink-400 border-2 border-white shadow-[0_0_8px_#fda4af] z-10" />
                  <div className="glass-premium p-3.5 rounded-2xl border border-white/5">
                    <span className="text-[10px] text-rosepink-300 font-semibold block mb-1">👩‍❤️‍👨 MAY 31, 2026</span>
                    <h4 className="text-sm font-semibold text-white">We Met First Time</h4>
                    <p className="text-xs text-purple-200/70 mt-1">The magical day we met in person. Our height difference was perfect, and spilling Coke at McDonald's became our favourite memory.</p>
                  </div>
                </motion.div>

                {/* Timeline Card 5 */}
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.0 }}
                  className="relative pl-10"
                >
                  <div className="absolute left-2.5 top-1.5 w-3.5 h-3.5 rounded-full bg-yellow-300 border-2 border-white shadow-[0_0_8px_#fbe785] z-10" />
                  <div className="glass-premium p-3.5 rounded-2xl border border-white/5">
                    <span className="text-[10px] text-yellow-200 font-semibold block mb-1">🤍 JUL 5, 2026</span>
                    <h4 className="text-sm font-semibold text-white">Second "I Love You"</h4>
                    <p className="text-xs text-purple-200/70 mt-1">Looking deep into your eyes and promising to protect your peace, support your dreams, and stand beside you forever.</p>
                  </div>
                </motion.div>
              </div>

              <button
                onClick={() => setScreen('love_counter')}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-rosepink-500 to-lavender-600 hover:from-rosepink-600 hover:to-lavender-700 text-white font-semibold text-base shadow-[0_4px_20px_rgba(244,63,94,0.3)] active:scale-98 transition duration-300 border border-white/10 flex items-center justify-center gap-2"
              >
                <span>Our Connection Journey</span>
                <Calendar size={16} />
              </button>
            </motion.div>
          )}

          {/* ==========================================
              5. LOVE COUNTER SCREEN
             ========================================== */}
          {screen === 'love_counter' && (
            <motion.div
              key="love_counter"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute inset-0 flex flex-col justify-between p-6 text-center"
            >
              <div className="mt-4">
                <h3 className="text-xs text-purple-300/40 uppercase tracking-widest">Our Connection Ticker</h3>
                <h2 className="text-xl font-bold text-rosepink-200 mt-1 font-title">Time Since Our First Hello</h2>
              </div>

              <div className="flex-grow flex flex-col justify-center items-center py-4">
                <div className="mb-6 p-4 rounded-2xl glass-premium border border-white/5 text-sm text-purple-100/90 leading-relaxed max-w-[280px]">
                  "Every second with you has been my favourite."
                </div>

                {/* Counter Grid */}
                <div className="grid grid-cols-2 gap-4 w-full px-4">
                  {/* Days */}
                  <motion.div 
                    whileHover={{ scale: 1.03 }}
                    className="glass-premium p-4 rounded-2xl border-gold-glow flex flex-col justify-center items-center"
                  >
                    <span className="text-3xl font-extrabold text-gold-200 tracking-tight font-title">
                      {timeLeft.days}
                    </span>
                    <span className="text-[10px] text-purple-300/80 font-medium uppercase mt-1">Days</span>
                  </motion.div>

                  {/* Hours */}
                  <motion.div 
                    whileHover={{ scale: 1.03 }}
                    className="glass-premium p-4 rounded-2xl border border-white/10 flex flex-col justify-center items-center"
                  >
                    <span className="text-3xl font-extrabold text-rosepink-300 tracking-tight font-title animate-pulse-slow">
                      {timeLeft.hours}
                    </span>
                    <span className="text-[10px] text-purple-300/80 font-medium uppercase mt-1">Hours</span>
                  </motion.div>

                  {/* Minutes */}
                  <motion.div 
                    whileHover={{ scale: 1.03 }}
                    className="glass-premium p-4 rounded-2xl border border-white/10 flex flex-col justify-center items-center"
                  >
                    <span className="text-3xl font-extrabold text-purple-300 tracking-tight font-title">
                      {timeLeft.minutes}
                    </span>
                    <span className="text-[10px] text-purple-300/80 font-medium uppercase mt-1">Minutes</span>
                  </motion.div>

                  {/* Seconds */}
                  <motion.div 
                    whileHover={{ scale: 1.03 }}
                    className="glass-premium p-4 rounded-2xl border-gold-glow flex flex-col justify-center items-center"
                  >
                    <span className="text-3xl font-extrabold text-yellow-300 tracking-tight font-title">
                      {timeLeft.seconds}
                    </span>
                    <span className="text-[10px] text-purple-300/80 font-medium uppercase mt-1">Seconds</span>
                  </motion.div>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-xs text-rosepink-300/60 font-medium">
                  <Heart size={10} className="fill-current text-rosepink-400" />
                  <span>Since our first chat on Feb 23, 2026</span>
                </div>
              </div>

              <button
                onClick={() => setScreen('gallery')}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-rosepink-500 to-lavender-600 hover:from-rosepink-600 hover:to-lavender-700 text-white font-semibold text-base shadow-[0_4px_20px_rgba(244,63,94,0.3)] active:scale-98 transition duration-300 border border-white/10 flex items-center justify-center gap-2"
              >
                <span>Browse Our Gallery</span>
                <Camera size={16} />
              </button>
            </motion.div>
          )}

          {/* ==========================================
              6. GALLERY SCREEN
             ========================================== */}
          {screen === 'gallery' && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="absolute inset-0 flex flex-col justify-between p-6"
            >
              <div className="text-center mt-2">
                <h3 className="text-xs text-purple-300/40 uppercase tracking-widest">Our Captured Hearts</h3>
                <h2 className="text-lg font-bold text-rosepink-200 mt-1 font-title">A Journey in Pictures</h2>
              </div>

              {/* Custom swipe carousel */}
              <div className="flex-grow flex flex-col justify-center items-center py-4 relative">
                
                {/* Image card wrapper */}
                <div className="relative w-full h-[320px] rounded-3xl overflow-hidden glass-premium border border-white/15 flex items-center justify-center shadow-xl group">
                  
                  {/* Actual generated digital illustration */}
                  <img
                    src={galleryItems[galleryIndex].image}
                    alt={galleryItems[galleryIndex].title}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Floating hearts overlay inside card */}
                  <div className="absolute top-3 right-3 bg-[#0c051a]/60 text-xs text-rosepink-300 px-2.5 py-1 rounded-full border border-white/10 backdrop-blur-md flex items-center gap-1 font-medium z-20">
                    <Heart size={10} className="fill-current text-rosepink-400" />
                    <span>Raspberry</span>
                  </div>

                  {/* Glassmorph Caption Overlay */}
                  <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent pt-12 text-left z-10">
                    <div className="glass-premium p-3 rounded-2xl border border-white/10 backdrop-blur-md">
                      <h4 className="text-sm font-bold text-white mb-0.5">{galleryItems[galleryIndex].title}</h4>
                      <p className="text-[11px] text-purple-200/90 leading-relaxed">{galleryItems[galleryIndex].description}</p>
                    </div>
                  </div>

                  {/* Carousel Left/Right Buttons overlay */}
                  <div className="absolute top-[40%] left-3 z-20">
                    <button
                      onClick={() => setGalleryIndex((prev) => (prev === 0 ? galleryItems.length - 1 : prev - 1))}
                      className="p-2.5 rounded-full bg-black/50 text-white border border-white/10 hover:bg-black/80 active:scale-90 transition duration-200"
                      aria-label="Previous slide"
                    >
                      <ChevronLeft size={16} />
                    </button>
                  </div>

                  <div className="absolute top-[40%] right-3 z-20">
                    <button
                      onClick={() => setGalleryIndex((prev) => (prev === galleryItems.length - 1 ? 0 : prev + 1))}
                      className="p-2.5 rounded-full bg-black/50 text-white border border-white/10 hover:bg-black/80 active:scale-90 transition duration-200"
                      aria-label="Next slide"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>

                {/* Dot Indicators */}
                <div className="flex gap-2 mt-4">
                  {galleryItems.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setGalleryIndex(i)}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === galleryIndex ? 'bg-rosepink-500 scale-125 shadow-[0_0_8px_#fb7185]' : 'bg-purple-300/30'}`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>

                <p className="text-[10px] text-purple-300/40 italic mt-3">Tip: You can use the arrows to swipe through our dates!</p>
              </div>

              <button
                onClick={() => setScreen('reasons')}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-rosepink-500 to-lavender-600 hover:from-rosepink-600 hover:to-lavender-700 text-white font-semibold text-base shadow-[0_4px_20px_rgba(244,63,94,0.3)] active:scale-98 transition duration-300 border border-white/10 flex items-center justify-center gap-2"
              >
                <span>30 Reasons Why I Love You</span>
                <Heart size={16} />
              </button>
            </motion.div>
          )}

          {/* ==========================================
              7. REASONS SCREEN
             ========================================== */}
          {screen === 'reasons' && (
            <motion.div
              key="reasons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute inset-0 flex flex-col justify-between p-5"
            >
              <div className="text-center mt-2">
                <h3 className="text-xs text-purple-300/40 uppercase tracking-widest">My Heart's Truth</h3>
                <h2 className="text-lg font-bold text-rosepink-200 mt-1 font-title">30 Reasons I Love Raspberry</h2>
              </div>

              {/* Reasons Deck Grid */}
              <div className="flex-grow my-4 overflow-y-auto pr-1 select-none py-2 grid grid-cols-2 gap-3.5 scrollbar-thin">
                {reasons.map((reason, index) => {
                  const isFlipped = flippedReasons[index];
                  return (
                    <div 
                      key={index}
                      onClick={() => toggleReasonFlip(index)}
                      className="w-full h-[120px] cursor-pointer perspective-1000"
                    >
                      <motion.div
                        animate={{ rotateY: isFlipped ? 180 : 0 }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="w-full h-full relative transform-style-3d shadow-md"
                      >
                        {/* Front Side */}
                        <div className="absolute inset-0 rounded-2xl glass-premium border border-white/10 flex flex-col justify-center items-center p-3 text-center backface-hidden">
                          <Heart size={20} className="text-rosepink-400 fill-current mb-2 animate-pulse-slow" />
                          <span className="text-xs font-bold text-gold-100">Reason #{index + 1}</span>
                          <span className="text-[9px] text-purple-300/50 mt-1 uppercase tracking-wider">Tap to Flip</span>
                        </div>

                        {/* Back Side */}
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-rosepink-700 to-lavender-900 border border-rosepink-400/30 flex justify-center items-center p-3 rotate-y-180 backface-hidden text-center overflow-y-auto">
                          <p className="text-[10.5px] leading-relaxed text-white font-medium">
                            {reason}
                          </p>
                        </div>
                      </motion.div>
                    </div>
                  );
                })}
              </div>

              <button
                onClick={() => setScreen('love_notes')}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-rosepink-500 to-lavender-600 hover:from-rosepink-600 hover:to-lavender-700 text-white font-semibold text-base shadow-[0_4px_20px_rgba(244,63,94,0.3)] active:scale-98 transition duration-300 border border-white/10 flex items-center justify-center gap-2"
              >
                <span>Read My Love Notes</span>
                <BookOpen size={16} />
              </button>
            </motion.div>
          )}

          {/* ==========================================
              8. LOVE NOTES SCREEN
             ========================================== */}
          {screen === 'love_notes' && (
            <motion.div
              key="love_notes"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col justify-between p-6 text-center"
            >
              <div className="mt-4">
                <h3 className="text-xs text-purple-300/40 uppercase tracking-widest">Sweet Reminders</h3>
                <h2 className="text-lg font-bold text-rosepink-200 mt-1 font-title">Mini Love Notes</h2>
                <p className="text-[11px] text-purple-300/60 mt-1 leading-relaxed">
                  Tap the floating envelopes to discover Parthil's sweet thoughts for Raspberry
                </p>
              </div>

              {/* Floating envelopes grid */}
              <div className="flex-grow flex flex-col justify-center py-6 relative">
                <div className="grid grid-cols-3 gap-5 px-3">
                  {loveNotes.map((note, index) => (
                    <motion.button
                      key={index}
                      whileHover={{ scale: 1.1, rotate: 3 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => {
                        setActiveNote(note);
                        // Trigger a small burst of confetti at note position
                        confetti({
                          particleCount: 20,
                          spread: 40,
                          origin: { y: 0.5 }
                        });
                      }}
                      className="h-20 rounded-2xl glass-premium border border-white/10 flex flex-col justify-center items-center gap-1.5 text-rosepink-300 hover:text-rosepink-100 hover:border-rosepink-400/30 transition-all duration-300 shadow-md"
                      aria-label="Read love note"
                    >
                      <Mail size={22} className="text-rosepink-400/90 animate-bounce" />
                      <span className="text-[9px] font-bold tracking-wider">Note #{index + 1}</span>
                    </motion.button>
                  ))}
                </div>

                {/* Pop Up Modal for Selected Note */}
                <AnimatePresence>
                  {activeNote && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="absolute inset-x-2 py-8 px-6 rounded-3xl glass-heavy border-gold-glow/50 shadow-2xl z-20 flex flex-col items-center"
                    >
                      <div className="w-12 h-12 rounded-full bg-rosepink-500/20 flex items-center justify-center text-rosepink-300 mb-4 border border-rosepink-400/20 shadow-inner">
                        <MailOpen size={24} className="text-rosepink-400 fill-current" />
                      </div>
                      
                      <h4 className="text-xs uppercase tracking-widest text-gold-200 font-bold mb-2">Message for Raspberry</h4>
                      
                      <p className="text-sm font-semibold text-white leading-relaxed italic my-2">
                        "{activeNote}"
                      </p>

                      <button
                        onClick={() => setActiveNote(null)}
                        className="mt-6 px-5 py-2.5 rounded-xl bg-gradient-to-r from-rosepink-500 to-lavender-600 hover:from-rosepink-600 hover:to-lavender-700 text-white text-xs font-bold shadow-md hover:shadow-lg active:scale-95 transition-all duration-200"
                      >
                        Close Note
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                onClick={() => setScreen('love_letter')}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-rosepink-500 to-lavender-600 hover:from-rosepink-600 hover:to-lavender-700 text-white font-semibold text-base shadow-[0_4px_20px_rgba(244,63,94,0.3)] active:scale-98 transition duration-300 border border-white/10 flex items-center justify-center gap-2"
              >
                <span>Read My Love Letter</span>
                <Mail size={16} />
              </button>
            </motion.div>
          )}

          {/* ==========================================
              9. LOVE LETTER SCREEN
             ========================================== */}
          {screen === 'love_letter' && (
            <motion.div
              key="love_letter"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute inset-0 flex flex-col justify-between p-6"
            >
              <div className="text-center mt-2">
                <h3 className="text-xs text-purple-300/40 uppercase tracking-widest">Handwritten For You</h3>
                <h2 className="text-lg font-bold text-rosepink-200 mt-1 font-title">From Parthil's Heart</h2>
              </div>

              {/* Envelope Letter Container */}
              <div className="flex-grow flex items-center justify-center relative overflow-hidden py-4 select-none">
                
                {!envelopeOpen ? (
                  // Closed Envelope View
                  <motion.div 
                    whileHover={{ scale: 1.03 }}
                    onClick={() => {
                      setEnvelopeOpen(true);
                      // Trigger a soft sound or sparkle confetti
                      confetti({
                        particleCount: 30,
                        spread: 60,
                        origin: { y: 0.6 }
                      });
                    }}
                    className="w-full max-w-[280px] h-[190px] bg-gradient-to-br from-lavender-900 via-[#1d0e3a] to-[#2b1049] rounded-2xl border border-rosepink-400/20 shadow-2xl flex flex-col items-center justify-center cursor-pointer p-4 group relative"
                  >
                    {/* Glowing Envelope border */}
                    <div className="absolute inset-0 rounded-2xl border-gold-glow/20 group-hover:border-gold-glow/40 transition duration-300" />
                    
                    <motion.div
                      animate={{ scale: [1, 1.08, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <Mail size={44} className="text-rosepink-400/90 group-hover:text-rosepink-300 transition duration-300" />
                    </motion.div>
                    <span className="text-sm font-semibold text-white mt-4 font-title group-hover:text-gold-200 transition duration-300">
                      Tap to Open
                    </span>
                    <span className="text-[10px] text-purple-300/50 mt-1 block">Private for Raspberry</span>
                  </motion.div>
                ) : (
                  // Open Letter View
                  <motion.div 
                    initial={{ y: 200, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: "spring", damping: 18, stiffness: 90 }}
                    className="w-full h-[400px] bg-amber-50 rounded-2xl shadow-2xl border border-amber-200/50 p-6 flex flex-col justify-between text-left text-neutral-800 font-handwritten relative"
                    style={{
                      backgroundImage: "linear-gradient(rgba(220, 200, 180, 0.15) 1px, transparent 1px)",
                      backgroundSize: "100% 24px"
                    }}
                  >
                    {/* Lined paper margin line red */}
                    <div className="absolute left-4 top-0 bottom-0 w-[1px] bg-rose-300/60" />
                    
                    <div className="overflow-y-auto pl-4 pr-1 mt-2 text-base leading-[24px] tracking-wide text-neutral-800/90 select-text flex-grow">
                      <p className="font-bold text-neutral-900 text-lg mb-2">Dear Raspberry,</p>
                      <p className="mb-3">
                        I still remember the first moment you walked into my life, unknowingly bringing with you a sense of peace and joy I had never known before. You became my comfort, my favorite notification, and my absolute favorite person.
                      </p>
                      <p className="mb-3 font-semibold text-rose-600 text-lg">
                        Raspberry...
                      </p>
                      <p className="mb-3 italic">
                        If I could choose again...
                      </p>
                      <p className="mb-3 font-semibold text-rose-700">
                        I would still choose you. Every single time.
                      </p>
                      <p className="mb-3">
                        I don't promise a perfect life. We will have our silly disagreements, our quiet moments, and our trials. But I promise you'll never face them alone. I will be right here, holding your hand, looking down at you (and enjoying our perfect height difference!), making you laugh, and choosing you every single day.
                      </p>
                      <p className="mb-3">
                        Thank you for being my peace, my safe place, and my favorite future.
                      </p>
                      <div className="mt-6 text-right font-bold text-lg text-neutral-900">
                        <p>Forever yours,</p>
                        <p className="text-rose-600 font-extrabold mt-1">Parthil ❤️</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              <button
                onClick={() => setScreen('proposal')}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-rosepink-500 to-lavender-600 hover:from-rosepink-600 hover:to-lavender-700 text-white font-semibold text-base shadow-[0_4px_20px_rgba(244,63,94,0.4)] active:scale-98 transition duration-300 border border-white/10 flex items-center justify-center gap-2"
                disabled={!envelopeOpen}
                style={{ opacity: envelopeOpen ? 1 : 0.5 }}
              >
                <span>For You, Mahek... 💍</span>
                <ArrowRight size={16} />
              </button>
            </motion.div>
          )}

          {/* ==========================================
              10. PROPOSAL SCREEN
             ========================================== */}
          {screen === 'proposal' && (
            <motion.div
              key="proposal"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute inset-0 flex flex-col justify-between p-8 text-center bg-[#0d041e] relative overflow-hidden"
            >
              {/* Special proposal magical background */}
              <div className="absolute inset-0 bg-radial-gradient from-purple-900/40 via-transparent to-transparent pointer-events-none" />
              
              <div className="mt-4 z-10">
                <h3 className="text-xs text-rosepink-300 uppercase tracking-widest font-semibold">My Heart is Ready</h3>
              </div>

              <div className="flex-grow flex flex-col justify-center items-center py-4 z-10">
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="space-y-4 max-w-[280px]"
                >
                  <p className="text-rosepink-200 text-xl font-bold tracking-tight">"Raspberry..."</p>
                  <p className="text-sm text-purple-200/80 leading-relaxed font-title">
                    "I've loved every chapter we've written together."
                  </p>
                  <p className="text-sm text-purple-200/80 leading-relaxed font-title">
                    "But my favourite chapter..."
                  </p>
                  <p className="text-gold-200 text-base font-bold italic">
                    "Hasn't been written yet."
                  </p>
                </motion.div>

                {/* Animated Glowing Ring Mockup */}
                <motion.div 
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 2.2, type: "spring", stiffness: 60 }}
                  className="relative w-28 h-28 my-8 flex items-center justify-center"
                >
                  {/* Golden Sparkle Glows */}
                  <div className="absolute w-20 h-20 rounded-full border-4 border-yellow-300/80 shadow-[0_0_20px_rgba(253,224,71,0.6)] animate-spin-slow" />
                  <div className="absolute top-1 w-6 h-6 rotate-45 bg-[#fef08a] border-2 border-[#eab308] shadow-[0_0_12px_rgba(254,240,138,1)] z-10" />
                  <Heart className="w-8 h-8 text-rosepink-400 fill-current animate-pulse-slow absolute z-20" />
                </motion.div>

                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 3.2 }}
                  className="text-lg font-extrabold text-white tracking-wide font-title mb-6"
                >
                  Will You Be My Girlfriend?
                </motion.p>
              </div>

              {/* Proposal Buttons Row */}
              <div className="flex flex-col gap-4 items-center w-full z-10 mb-2">
                
                {/* YES Button - Grows as maybe is clicked */}
                <button
                  onClick={() => {
                    setScreen('yes');
                    triggerYesCelebration();
                  }}
                  style={{ transform: `scale(${yesScale})` }}
                  className="w-full py-4.5 rounded-2xl bg-gradient-to-r from-rosepink-500 to-gold-500 hover:from-rosepink-600 hover:to-gold-600 text-white font-extrabold text-lg shadow-[0_0_30px_rgba(244,63,94,0.6)] active:scale-98 transition duration-300 border border-white/20 flex items-center justify-center gap-2 border-gold-glow"
                >
                  <span>YES ❤️</span>
                </button>

                {/* Playful MAYBE Button */}
                <button
                  onClick={handleMaybeClick}
                  onMouseEnter={handleMaybeClick}
                  style={maybeStyle}
                  className="px-6 py-2.5 rounded-xl bg-purple-900/60 hover:bg-purple-800/80 text-purple-200 text-sm font-semibold border border-purple-500/20 active:scale-95 duration-200 shadow-md cursor-pointer select-none"
                >
                  <span>{maybeText}</span>
                </button>
              </div>
            </motion.div>
          )}

          {/* ==========================================
              11. YES CELEBRATION SCREEN
             ========================================== */}
          {screen === 'yes' && (
            <motion.div
              key="yes"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute inset-0 flex flex-col justify-between p-8 text-center bg-[#0d021c]"
            >
              <div className="mt-4 z-10">
                <h3 className="text-xs text-gold-200 uppercase tracking-widest font-bold">Our Journey Begins</h3>
              </div>

              {/* Celebration Promises Details */}
              <div className="flex-grow flex flex-col justify-center items-center py-4 z-10 overflow-y-auto max-h-[500px] scrollbar-none pr-1">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 12 }}
                  className="w-20 h-20 bg-rosepink-500/20 rounded-full flex items-center justify-center border border-rosepink-400/30 mb-5 shadow-[0_0_20px_rgba(244,63,94,0.3)]"
                >
                  <Heart className="w-10 h-10 text-rosepink-500 fill-current animate-pulse" />
                </motion.div>

                <h2 className="text-2xl font-black text-white font-title mb-1.5">
                  <span className="text-rosepink-300">Raspberry</span> ❤️
                </h2>
                
                <p className="text-xs text-purple-200/80 mb-5 max-w-[280px]">
                  You just made Parthil the happiest man alive.
                </p>

                {/* Love Promises Cards */}
                <div className="w-full space-y-2.5 text-left text-xs text-purple-100/90 font-medium">
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                    className="glass-premium px-3.5 py-2.5 rounded-xl border border-white/5 flex items-center gap-3"
                  >
                    <Check size={14} className="text-gold-200 shrink-0" />
                    <span>I promise to love you, always.</span>
                  </motion.div>
                  
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.0 }}
                    className="glass-premium px-3.5 py-2.5 rounded-xl border border-white/5 flex items-center gap-3"
                  >
                    <Check size={14} className="text-gold-200 shrink-0" />
                    <span>I promise to respect and cherish you.</span>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.4 }}
                    className="glass-premium px-3.5 py-2.5 rounded-xl border border-white/5 flex items-center gap-3"
                  >
                    <Check size={14} className="text-gold-200 shrink-0" />
                    <span>I promise to support your biggest dreams.</span>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.8 }}
                    className="glass-premium px-3.5 py-2.5 rounded-xl border border-white/5 flex items-center gap-3"
                  >
                    <Check size={14} className="text-gold-200 shrink-0" />
                    <span>I promise to stand beside you in every season.</span>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 2.2 }}
                    className="glass-premium px-3.5 py-2.5 rounded-xl border border-white/5 flex items-center gap-3"
                  >
                    <Check size={14} className="text-gold-200 shrink-0" />
                    <span>I promise to keep choosing you, every day.</span>
                  </motion.div>
                </div>

                {/* Final decorative ring logo */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 2.8 }}
                  className="mt-6 border-t border-purple-500/20 pt-4 w-full flex flex-col items-center"
                >
                  <p className="text-[11px] font-bold tracking-widest text-gold-200 uppercase">Parthil + Raspberry</p>
                  <p className="text-[10px] text-purple-300/60 mt-0.5">Our New Chapter Begins Today ❤️</p>
                </motion.div>
              </div>

              <button
                onClick={() => setScreen('ending')}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-rosepink-500 to-gold-500 text-white font-semibold text-base shadow-lg active:scale-98 transition duration-300 border border-white/10 z-10"
              >
                Always... 🌸
              </button>
            </motion.div>
          )}

          {/* ==========================================
              12. ENDING SCREEN
             ========================================== */}
          {screen === 'ending' && (
            <motion.div
              key="ending"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col justify-between p-8 text-center"
            >
              <div className="mt-8">
                <h3 className="text-xs text-purple-300/40 uppercase tracking-widest font-semibold">Our Infinity</h3>
              </div>

              <div className="flex-grow flex flex-col justify-center items-center py-4">
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="relative mb-6"
                >
                  <Heart className="w-32 h-32 text-rosepink-500 fill-current shadow-inner drop-shadow-[0_0_15px_rgba(244,63,94,0.6)]" />
                </motion.div>

                <h2 className="text-xl font-extrabold text-white tracking-wide font-title leading-relaxed">
                  "You'll Always Be My <span className="text-rosepink-300">Raspberry</span> ❤️"
                </h2>
                
                <p className="text-xs text-purple-300/60 mt-3 max-w-[240px]">
                  Thank you for saying YES to Parthil Shekhada.
                </p>
              </div>

              <button
                onClick={resetProposal}
                className="w-full py-4 rounded-2xl glass-premium-glow text-white font-semibold text-base border border-rosepink-500/25 hover:bg-rosepink-500/10 active:scale-98 transition duration-300 flex items-center justify-center gap-2 shadow-md"
              >
                <RotateCcw size={16} />
                <span>Replay Our Love Story</span>
              </button>
            </motion.div>
          )}

        </AnimatePresence>

      </div>
    </div>
  );
}
