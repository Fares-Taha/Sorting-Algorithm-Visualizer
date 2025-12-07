/**
 * Sound effects utility for sorting visualizer
 * Uses Web Audio API to generate sounds
 */

class SoundManager {
  private audioContext: AudioContext | null = null;
  private enabled: boolean = true;

  constructor() {
    // Initialize audio context lazily (on first use)
    this.initAudioContext();
  }

  private initAudioContext() {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.audioContext = new AudioContextClass();
      }
    } catch (error) {
      console.warn('Web Audio API not supported:', error);
    }
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  /**
   * Play a comparison sound (higher pitch for comparing)
   */
  playCompare(value1: number = 50, value2: number = 50) {
    if (!this.enabled || !this.audioContext) return;

    try {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      // Frequency based on values (higher values = higher pitch)
      const avgValue = (value1 + value2) / 2;
      const frequency = 200 + (avgValue * 5); // 200-700 Hz range

      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;

      // Quick fade in/out
      gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.1, this.audioContext.currentTime + 0.01);
      gainNode.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + 0.08);

      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + 0.08);
    } catch (error) {
      console.warn('Error playing compare sound:', error);
    }
  }

  /**
   * Play a swap sound (distinctive beep)
   */
  playSwap(value1: number = 50, value2: number = 50) {
    if (!this.enabled || !this.audioContext) return;

    try {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      // Lower frequency for swaps
      const avgValue = (value1 + value2) / 2;
      const frequency = 150 + (avgValue * 3); // 150-450 Hz range

      oscillator.type = 'square';
      oscillator.frequency.value = frequency;

      gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.15, this.audioContext.currentTime + 0.01);
      gainNode.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + 0.12);

      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + 0.12);
    } catch (error) {
      console.warn('Error playing swap sound:', error);
    }
  }

  /**
   * Play a sorted element sound (pleasant chime)
   */
  playSorted(value: number = 50) {
    if (!this.enabled || !this.audioContext) return;

    try {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      // Higher, pleasant frequency
      const frequency = 400 + (value * 8); // 400-1200 Hz range

      oscillator.type = 'triangle';
      oscillator.frequency.value = frequency;

      gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.08, this.audioContext.currentTime + 0.02);
      gainNode.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + 0.2);

      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + 0.2);
    } catch (error) {
      console.warn('Error playing sorted sound:', error);
    }
  }

  /**
   * Play completion sound (celebratory melody)
   */
  playComplete() {
    if (!this.enabled || !this.audioContext) return;

    try {
      const notes = [523.25, 659.25, 783.99]; // C5, E5, G5 - major chord

      notes.forEach((frequency, index) => {
        const oscillator = this.audioContext!.createOscillator();
        const gainNode = this.audioContext!.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext!.destination);

        oscillator.type = 'sine';
        oscillator.frequency.value = frequency;

        const startTime = this.audioContext!.currentTime + (index * 0.1);
        
        gainNode.gain.setValueAtTime(0, startTime);
        gainNode.gain.linearRampToValueAtTime(0.2, startTime + 0.05);
        gainNode.gain.linearRampToValueAtTime(0, startTime + 0.4);

        oscillator.start(startTime);
        oscillator.stop(startTime + 0.4);
      });
    } catch (error) {
      console.warn('Error playing complete sound:', error);
    }
  }

  /**
   * Play a pivot selection sound
   */
  playPivot(value: number = 50) {
    if (!this.enabled || !this.audioContext) return;

    try {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      const frequency = 300 + (value * 4);

      oscillator.type = 'sawtooth';
      oscillator.frequency.value = frequency;

      gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.12, this.audioContext.currentTime + 0.02);
      gainNode.gain.linearRampToValueAtTime(0, this.audioContext.currentTime + 0.15);

      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + 0.15);
    } catch (error) {
      console.warn('Error playing pivot sound:', error);
    }
  }
}

// Singleton instance
export const soundManager = new SoundManager();
