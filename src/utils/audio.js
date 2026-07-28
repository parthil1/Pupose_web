class RomanticSynthesizer {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.intervalId = null;
    this.delayNode = null;
    this.mainGain = null;
    
    // Soft romantic chord progression: Cmaj9 -> Am9 -> Fmaj9 -> G6 (frequencies)
    this.chords = [
      [130.81, 164.81, 196.00, 246.94, 293.66], // Cmaj9 (C3, E3, G3, B3, D4)
      [110.00, 146.83, 174.61, 220.00, 293.66], // Am9 (A2, D3, F3, A3, D4)
      [87.31, 130.81, 174.61, 218.08, 261.63],  // Fmaj9 (F2, C3, F3, A3, C4)
      [98.00, 146.83, 196.00, 246.94, 293.66]   // G6 (G2, D3, G3, B3, D4)
    ];
    
    // Pentatonic scale frequencies for a sweet, harmonious melody
    this.melodyNotes = [329.63, 392.00, 440.00, 493.88, 587.33, 659.25, 783.99, 880.00]; // E4, G4, A4, B4, D5, E5, G5, A5
    this.chordIndex = 0;
    this.step = 0;
  }

  init() {
    if (this.ctx) return;
    
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioContextClass();
    
    // Main volume gain
    this.mainGain = this.ctx.createGain();
    this.mainGain.gain.setValueAtTime(0.08, this.ctx.currentTime); // Soft background volume
    
    // Lowpass filter to smooth the synthesizer oscillators
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(900, this.ctx.currentTime);
    
    // Delay effect node
    this.delayNode = this.ctx.createDelay(1.0);
    this.delayNode.delayTime.setValueAtTime(0.45, this.ctx.currentTime);
    
    // Delay feedback loop gain
    const delayGain = this.ctx.createGain();
    delayGain.gain.setValueAtTime(0.35, this.ctx.currentTime);
    
    // Connect delay feedback loop
    this.delayNode.connect(delayGain);
    delayGain.connect(this.delayNode);
    
    // Audio graph connections
    filter.connect(this.mainGain);
    filter.connect(this.delayNode);
    this.delayNode.connect(this.mainGain);
    this.mainGain.connect(this.ctx.destination);
  }

  start() {
    this.init();
    if (this.isPlaying) return;
    
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    
    this.isPlaying = true;
    this.step = 0;
    this.chordIndex = 0;
    
    // Schedule notes playing every 550ms
    this.intervalId = setInterval(() => {
      this.playStep();
    }, 550);
  }

  stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend();
    }
  }

  playStep() {
    if (!this.ctx || this.ctx.state === 'suspended') return;
    const time = this.ctx.currentTime;
    
    // Shift chord every 16 steps
    if (this.step % 16 === 0) {
      this.chordIndex = (this.chordIndex + 1) % this.chords.length;
    }
    
    const currentChord = this.chords[this.chordIndex];
    
    // Bass note every 8 steps
    if (this.step % 8 === 0) {
      this.playNote(currentChord[0], 0.05, 3.5, 'triangle', time);
    }
    
    // Arpeggiated chord plucks every 4 steps
    if (this.step % 4 === 0) {
      const noteFreq = currentChord[1 + Math.floor(Math.random() * (currentChord.length - 1))];
      this.playNote(noteFreq, 0.03, 2.0, 'sine', time);
    }
    
    // Playful melody note plucks randomly on off-beats
    if (Math.random() > 0.45 && this.step % 2 !== 0) {
      const idx = Math.floor(Math.random() * this.melodyNotes.length);
      const melodyFreq = this.melodyNotes[idx];
      this.playNote(melodyFreq, 0.02, 1.5, 'sine', time);
    }
    
    this.step++;
  }

  playNote(frequency, gainVal, duration, type, startTime) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, startTime);
    
    // Envelope: Soft attack, exponential decay and release
    gainNode.gain.setValueAtTime(0, startTime);
    gainNode.gain.linearRampToValueAtTime(gainVal, startTime + 0.15);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    
    // Node-specific filtering
    const noteFilter = this.ctx.createBiquadFilter();
    noteFilter.type = 'lowpass';
    noteFilter.frequency.setValueAtTime(type === 'triangle' ? 400 : 1000, startTime);
    
    osc.connect(noteFilter);
    noteFilter.connect(gainNode);
    
    // Connect note output to delay and main volume
    gainNode.connect(this.delayNode);
    gainNode.connect(this.mainGain);
    
    osc.start(startTime);
    osc.stop(startTime + duration);
  }
  
  setVolume(volume) {
    if (this.mainGain && this.ctx) {
      this.mainGain.gain.setValueAtTime(volume * 0.08, this.ctx.currentTime);
    }
  }
}

const synth = new RomanticSynthesizer();
export default synth;
