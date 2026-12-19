/**
 * ============================================================================
 * LO-FI CHILL AUDIO ENGINE (HYBRID MP3 + WEB AUDIO SYNTH)
 * - Nếu track trong siteConfig.js có`src` (ví dụ'/audio/song.mp3'),
 * trình phát sẽ phát trực tiếp file MP3 đó.
 * - Nếu`src` để trống hoặc lỗi tải, engine tự động chơi nhạc Lo-Fi Chill
 * êm ái (Rhodes piano + warm ambient echo + nhịp chill nhẹ) bằng Web Audio API
 * để trang web luôn có nhạc mượt mà ngay lập tức.
 * ============================================================================
 */

const PRESETS = {
  sakura: {
    bpm: 72,
    // Fmaj7 -> Em7 -> Dm9 -> Cmaj7
    chords: [
      [174.61, 220.0, 261.63, 329.63],
      [164.81, 196.0, 246.94, 293.66],
      [146.83, 220.0, 261.63, 329.63],
      [130.81, 196.0, 246.94, 329.63],
    ],
    melodyPool: [523.25, 587.33, 659.25, 783.99, 880.0],
  },
  clove: {
    bpm: 68,
    // Am9 -> Fmaj7 -> Cmaj7 -> G6
    chords: [
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
      [130.81, 196.0, 246.94, 329.63],
      [196.0, 246.94, 293.66, 329.63],
    ],
    melodyPool: [440.0, 523.25, 587.33, 659.25, 783.99],
  },
  matcha: {
    bpm: 76,
    // Dmaj7 -> Bm7 -> Gmaj7 -> A6
    chords: [
      [146.83, 185.0, 220.0, 277.18],
      [123.47, 185.0, 220.0, 293.66],
      [196.0, 246.94, 293.66, 369.99],
      [220.0, 277.18, 329.63, 369.99],
    ],
    melodyPool: [587.33, 659.25, 739.99, 880.0, 987.77],
  },
};

class HybridLofiPlayer {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.vinylNode = null;
    this.audioEl = null;
    this.schedulerTimer = null;
    this.isPlaying = false;
    this.volume = 0.42;
    this.muted = false;
    this.currentTrack = null;
    this.step = 0;
    this.mode ='synth'; //'mp3' |'synth'
  }

  initContext() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContextClass();

      // Master gain -> Warm lowpass -> Destination
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted? 0: this.volume;

      this.lowpass = this.ctx.createBiquadFilter();
      this.lowpass.type ='lowpass';
      this.lowpass.frequency.value = 1450;
      this.lowpass.Q.value = 0.7;

      // Subtle lo-fi echo for dreamy space
      this.delay = this.ctx.createDelay(1.0);
      this.delay.delayTime.value = 0.36;
      this.delayFeedback = this.ctx.createGain();
      this.delayFeedback.gain.value = 0.24;
      this.delayFilter = this.ctx.createBiquadFilter();
      this.delayFilter.type ='lowpass';
      this.delayFilter.frequency.value = 950;

      this.masterGain.connect(this.lowpass);
      this.lowpass.connect(this.ctx.destination);

      // Delay wet loop
      this.lowpass.connect(this.delay);
      this.delay.connect(this.delayFilter);
      this.delayFilter.connect(this.delayFeedback);
      this.delayFeedback.connect(this.delay);
      this.delayFilter.connect(this.ctx.destination);
    }

    if (this.ctx.state ==='suspended') {
      this.ctx.resume();
    }
  }

  startVinylNoise() {
    if (!this.ctx || this.vinylNode) return;
    const bufferSize = this.ctx.sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // Soft pink-ish noise + tiny vinyl dust crackles
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      if (Math.random() > 0.9994) {
        data[i] += (Math.random() * 2 - 1) * 0.22;
      }
      data[i] *= 0.28;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type ='bandpass';
    filter.frequency.value = 1850;
    filter.Q.value = 0.9;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.032;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start();

    this.vinylNode = { noise, gain };
  }

  stopVinylNoise() {
    if (this.vinylNode) {
      try {
        this.vinylNode.noise.stop();
        this.vinylNode.noise.disconnect();
      } catch {
        // Ignore already stopped
      }
      this.vinylNode = null;
    }
  }

  playRhodesNote(freq, startTime, duration, velocity = 0.09) {
    if (!this.ctx ||!this.masterGain) return;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const overtoneGain = this.ctx.createGain();

    osc1.type ='sine';
    osc2.type ='triangle';
    // Slight warm analog detune
    const detune = (Math.random() - 0.5) * 4;
    osc1.frequency.setValueAtTime(freq, startTime);
    osc1.detune.setValueAtTime(detune, startTime);
    osc2.frequency.setValueAtTime(freq * 2, startTime);
    osc2.detune.setValueAtTime(-detune, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(velocity, startTime + 0.045);
    gain.gain.exponentialRampToValueAtTime(velocity * 0.48, startTime + duration * 0.55);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    overtoneGain.gain.setValueAtTime(0.0001, startTime);
    overtoneGain.gain.linearRampToValueAtTime(velocity * 0.18, startTime + 0.02);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.35);

    osc1.connect(gain);
    osc2.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(this.masterGain);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 0.06);
    osc2.stop(startTime + duration + 0.06);
  }

  playSoftKick(startTime) {
    if (!this.ctx ||!this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type ='sine';
    osc.frequency.setValueAtTime(105, startTime);
    osc.frequency.exponentialRampToValueAtTime(42, startTime + 0.14);

    gain.gain.setValueAtTime(0.14, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.22);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(startTime);
    osc.stop(startTime + 0.24);
  }

  playSoftHat(startTime) {
    if (!this.ctx ||!this.masterGain) return;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.045);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28));
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type ='highpass';
    filter.frequency.value = 5200;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.032;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start(startTime);
  }

  startSynthLoop(presetName ='sakura') {
    this.stopSynthLoop();
    this.initContext();
    this.startVinylNoise();

    const preset = PRESETS[presetName] || PRESETS.sakura;
    const eighthMs = ((60 / preset.bpm) / 2) * 1000;
    const beatSec = 60 / preset.bpm;

    const tick = () => {
      if (!this.isPlaying || this.mode!=='synth' ||!this.ctx) return;

      const now = this.ctx.currentTime + 0.04;
      const barStep = this.step % 8;
      const chordIdx = Math.floor(this.step / 8) % preset.chords.length;
      const chord = preset.chords[chordIdx];

      // Play lush strummed chord at start of each bar
      if (barStep === 0) {
        chord.forEach((freq, i) => {
          this.playRhodesNote(freq, now + i * 0.032, beatSec * 3.8, 0.065);
        });
      }

      // Soft warm re-voicing on beat 3.5 for lo-fi bounce
      if (barStep === 5) {
        this.playRhodesNote(chord[1], now, beatSec * 1.4, 0.035);
        this.playRhodesNote(chord[3], now + 0.02, beatSec * 1.4, 0.038);
      }

      // Gentle chilled beat (kick on 0 and 4.5 feel, soft hi-hat pulse)
      if (barStep === 0 || barStep === 5) {
        this.playSoftKick(now);
      }
      if (barStep % 2 === 0) {
        this.playSoftHat(now + (barStep === 2 || barStep === 6? 0.015: 0));
      }

      // Delicate top sparkle melody notes occasionally
      if ((barStep === 2 || barStep === 6) && Math.random() > 0.35) {
        const note = preset.melodyPool[Math.floor(Math.random() * preset.melodyPool.length)];
        this.playRhodesNote(note, now + 0.01, beatSec * 1.6, 0.042);
      }

      this.step += 1;
    };

    tick();
    this.schedulerTimer = window.setInterval(tick, eighthMs);
  }

  stopSynthLoop() {
    if (this.schedulerTimer) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    this.stopVinylNoise();
  }

  stopMp3() {
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.currentTime = 0;
    }
  }

  async playTrack(track) {
    this.currentTrack = track;
    this.isPlaying = true;
    this.step = 0;

    if (track?.src && track.src.trim().length > 0) {
      this.stopSynthLoop();
      this.mode ='mp3';
      try {
        if (!this.audioEl) {
          this.audioEl = new Audio();
          this.audioEl.loop = true;
        }
        this.audioEl.src = encodeURI(track.src);
        this.audioEl.volume = this.muted? 0: this.volume;
        await this.audioEl.play();
        return;
      } catch {
        // Fallback gracefully to Web Audio lo-fi synth if custom MP3 fails
        this.mode ='synth';
      }
    } else {
      this.stopMp3();
      this.mode ='synth';
    }

    this.startSynthLoop(track?.synthPreset ||'sakura');
  }

  pause() {
    this.isPlaying = false;
    if (this.mode ==='mp3' && this.audioEl) {
      this.audioEl.pause();
    } else {
      this.stopSynthLoop();
    }
  }

  resume() {
    if (!this.currentTrack) return;
    this.isPlaying = true;
    if (this.mode ==='mp3' && this.audioEl) {
      this.audioEl.play().catch(() => {
        this.mode ='synth';
        this.startSynthLoop(this.currentTrack?.synthPreset ||'sakura');
      });
    } else {
      this.startSynthLoop(this.currentTrack?.synthPreset ||'sakura');
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.audioEl) {
      this.audioEl.volume = this.muted? 0: this.volume;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.muted? 0: this.volume,
        this.ctx.currentTime,
        0.04
      );
    }
  }

  setMuted(muted) {
    this.muted = muted;
    this.setVolume(this.volume);
  }
}

export const lofiPlayer = new HybridLofiPlayer();
