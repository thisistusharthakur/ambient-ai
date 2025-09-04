// Mock audio generation utilities
import { v4 as uuidv4 } from 'uuid';

// Audio context for Web Audio API
let audioContext = null;

const getAudioContext = () => {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioContext;
};

// Generate realistic waveform peaks based on prompt analysis
const generateWaveformPeaks = (prompt, duration, sampleRate = 44100) => {
  const length = Math.floor(duration * sampleRate / 100); // Reduced for performance
  const peaks = [];
  
  // Analyze prompt for audio characteristics
  const isNature = /forest|rain|ocean|wind|thunder|bird/i.test(prompt);
  const isWater = /rain|ocean|river|stream|wave/i.test(prompt);
  const isFire = /fire|crackling|flame/i.test(prompt);
  const isThunder = /thunder|storm/i.test(prompt);
  const isQuiet = /quiet|soft|gentle|whisper/i.test(prompt);
  
  for (let i = 0; i < length; i++) {
    let amplitude = 0;
    const progress = i / length;
    
    // Generate different patterns based on prompt content
    if (isWater) {
      // Water sounds - flowing pattern
      amplitude += Math.sin(i / 50) * 0.3;
      amplitude += Math.sin(i / 23) * 0.2;
      amplitude += (Math.random() - 0.5) * 0.4;
    }
    
    if (isFire) {
      // Fire sounds - crackling pattern
      amplitude += Math.random() * 0.6;
      if (Math.random() < 0.02) {
        amplitude += Math.random() * 0.8; // Random crackles
      }
    }
    
    if (isThunder) {
      // Thunder sounds - dramatic peaks
      if (Math.random() < 0.001) {
        amplitude += Math.random() * 1.5; // Thunder strikes
      }
      amplitude += Math.sin(i / 200) * 0.2;
    }
    
    if (isNature && !isWater && !isFire) {
      // General nature sounds
      amplitude += Math.sin(i / 80) * 0.4;
      amplitude += Math.sin(i / 150) * 0.2;
      amplitude += (Math.random() - 0.5) * 0.3;
    }
    
    // Default pattern for other prompts
    if (amplitude === 0) {
      amplitude = Math.sin(i / 100) * 0.5 + (Math.random() - 0.5) * 0.3;
    }
    
    // Apply volume envelope
    const fadeIn = Math.min(1, progress * 10);
    const fadeOut = Math.min(1, (1 - progress) * 10);
    const envelope = fadeIn * fadeOut;
    
    // Apply quiet modifier
    if (isQuiet) {
      amplitude *= 0.3;
    }
    
    peaks.push(amplitude * envelope);
  }
  
  return peaks;
};

// Generate mock audio data based on parameters
export const generateMockAudio = async (params) => {
  const { prompt, steps = 50, guidance = 7.5, speed = 1.0, duration = 10 } = params;
  
  // Simulate generation time based on steps
  const generationTime = Math.max(1000, (steps / 10) * 1000);
  
  return new Promise((resolve) => {
    setTimeout(() => {
      const audioData = {
        id: uuidv4(),
        prompt,
        steps,
        guidance,
        speed,
        duration,
        format: 'WAV',
        sampleRate: '44.1kHz',
        bitRate: '16-bit',
        size: Math.floor(duration * 176400), // Approximate WAV file size
        waveformPeaks: generateWaveformPeaks(prompt, duration),
        createdAt: new Date().toISOString(),
        tags: extractTagsFromPrompt(prompt),
        // Mock URLs (in real implementation, these would be actual file URLs)
        urls: {
          wav: `data:audio/wav;base64,${btoa('mock-wav-data')}`,
          mp3: `data:audio/mp3;base64,${btoa('mock-mp3-data')}`
        },
        metadata: {
          seed: Math.floor(Math.random() * 1000000),
          modelVersion: '2.1',
          processingTime: generationTime / 1000
        }
      };
      
      resolve(audioData);
    }, generationTime);
  });
};

// Extract relevant tags from prompt text
const extractTagsFromPrompt = (prompt) => {
  const tags = [];
  const text = prompt.toLowerCase();
  
  // Nature tags
  if (text.includes('rain')) tags.push('Rain');
  if (text.includes('forest')) tags.push('Forest');
  if (text.includes('ocean') || text.includes('sea')) tags.push('Ocean');
  if (text.includes('wind')) tags.push('Wind');
  if (text.includes('thunder')) tags.push('Thunder');
  if (text.includes('fire') || text.includes('crackling')) tags.push('Fire');
  if (text.includes('bird')) tags.push('Birds');
  if (text.includes('water') || text.includes('stream') || text.includes('river')) tags.push('Water');
  
  // Mood tags
  if (text.includes('peaceful') || text.includes('calm') || text.includes('gentle')) tags.push('Peaceful');
  if (text.includes('intense') || text.includes('dramatic')) tags.push('Intense');
  if (text.includes('cozy') || text.includes('warm')) tags.push('Cozy');
  if (text.includes('mysterious') || text.includes('dark')) tags.push('Mysterious');
  
  // Environment tags
  if (text.includes('indoor') || text.includes('room') || text.includes('house')) tags.push('Indoor');
  if (text.includes('outdoor') || text.includes('outside')) tags.push('Outdoor');
  if (text.includes('city') || text.includes('urban')) tags.push('Urban');
  if (text.includes('cafe') || text.includes('coffee')) tags.push('Cafe');
  
  return tags.slice(0, 5); // Limit to 5 tags
};

// Simulate background removal (mock implementation)
export const removeBackground = async (audioData, element) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const processedAudio = {
        ...audioData,
        id: uuidv4(),
        prompt: `${audioData.prompt} (${element} removed)`,
        createdAt: new Date().toISOString(),
        metadata: {
          ...audioData.metadata,
          backgroundRemoval: {
            removedElement: element,
            processedAt: new Date().toISOString()
          }
        }
      };
      resolve(processedAudio);
    }, 3000); // Simulate processing time
  });
};

// Simulate stem separation
export const separateStems = async (audioData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const stems = [
        {
          ...audioData,
          id: uuidv4(),
          name: 'Main Environment',
          type: 'environment'
        },
        {
          ...audioData,
          id: uuidv4(),
          name: 'Background Ambience',
          type: 'ambience'
        },
        {
          ...audioData,
          id: uuidv4(),
          name: 'Sound Effects',
          type: 'effects'
        }
      ];
      resolve(stems);
    }, 4000);
  });
};

// Web Audio API utilities for real-time processing
export const createOscillatorNode = (frequency = 440, type = 'sine') => {
  const ctx = getAudioContext();
  const oscillator = ctx.createOscillator();
  oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
  oscillator.type = type;
  return oscillator;
};

export const createGainNode = (gain = 1) => {
  const ctx = getAudioContext();
  const gainNode = ctx.createGain();
  gainNode.gain.setValueAtTime(gain, ctx.currentTime);
  return gainNode;
};

export const createFilterNode = (frequency = 1000, type = 'lowpass') => {
  const ctx = getAudioContext();
  const filter = ctx.createBiquadFilter();
  filter.frequency.setValueAtTime(frequency, ctx.currentTime);
  filter.type = type;
  return filter;
};

// Generate procedural ambient sound (basic Web Audio implementation)
export const generateProceduralAmbient = (type = 'rain', duration = 5) => {
  const ctx = getAudioContext();
  const bufferSize = ctx.sampleRate * duration;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const channelData = buffer.getChannelData(0);
  
  for (let i = 0; i < bufferSize; i++) {
    let sample = 0;
    
    switch (type) {
      case 'rain':
        // Pink noise for rain
        sample = (Math.random() - 0.5) * 0.1;
        if (Math.random() < 0.01) {
          sample += (Math.random() - 0.5) * 0.3; // Rain drops
        }
        break;
        
      case 'wind':
        // Filtered noise for wind
        sample = (Math.random() - 0.5) * 0.2;
        sample *= Math.sin(i / ctx.sampleRate * Math.PI * 0.1); // Low frequency modulation
        break;
        
      case 'fire':
        // Crackling fire
        sample = Math.random() * 0.1;
        if (Math.random() < 0.005) {
          sample += Math.random() * 0.5; // Crackle pops
        }
        break;
        
      default:
        sample = (Math.random() - 0.5) * 0.1;
    }
    
    channelData[i] = sample;
  }
  
  return buffer;
};

// Audio export utilities
export const exportAsWAV = (audioBuffer) => {
  const length = audioBuffer.length;
  const sampleRate = audioBuffer.sampleRate;
  const arrayBuffer = new ArrayBuffer(44 + length * 2);
  const view = new DataView(arrayBuffer);
  
  // WAV header
  const writeString = (offset, string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };
  
  writeString(0, 'RIFF');
  view.setUint32(4, 36 + length * 2, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(36, 'data');
  view.setUint32(40, length * 2, true);
  
  // Audio data
  const channelData = audioBuffer.getChannelData(0);
  let offset = 44;
  for (let i = 0; i < length; i++) {
    const sample = Math.max(-1, Math.min(1, channelData[i]));
    view.setInt16(offset, sample * 0x7FFF, true);
    offset += 2;
  }
  
  return new Blob([arrayBuffer], { type: 'audio/wav' });
};

// Download helper
export const downloadAudio = (blob, filename) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};