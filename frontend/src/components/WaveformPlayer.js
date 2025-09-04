import { useEffect, useRef, useState } from 'react';
import WaveSurfer from 'wavesurfer.js';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Play, Pause, RotateCcw, Volume2 } from 'lucide-react';

import { useEffect, useRef, useState } from 'react';
import WaveSurfer from 'wavesurfer.js';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Play, Pause, RotateCcw, Volume2 } from 'lucide-react';

const WaveformPlayer = ({ audioData }) => {
  const waveformRef = useRef(null);
  const wavesurferRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState([0.7]);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (waveformRef.current && audioData) {
      // Cleanup previous instance
      if (wavesurferRef.current) {
        wavesurferRef.current.destroy();
      }

      try {
        // Initialize WaveSurfer
        wavesurferRef.current = WaveSurfer.create({
          container: waveformRef.current,
          waveColor: '#3b82f6',
          progressColor: '#1d4ed8',
          cursorColor: '#ffffff',
          barWidth: 2,
          barGap: 1,
          height: 100,
          normalize: true,
          backend: 'WebAudio',
          responsive: true,
        });

        // Generate mock peaks if not provided
        const peaks = audioData.waveformPeaks || generateMockPeaks(audioData.duration * 1000);
        
        // Create an empty audio buffer and load it
        const sampleRate = 44100;
        const numSamples = audioData.duration * sampleRate;
        
        // Load with empty data first to initialize
        wavesurferRef.current.empty();
        wavesurferRef.current.load('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmccGjoAAA=');
        
        // Update with actual peaks
        setTimeout(() => {
          if (wavesurferRef.current && peaks) {
            wavesurferRef.current.loadBlob(generateAudioBlob(peaks, audioData.duration));
          }
        }, 100);

        // Event listeners
        wavesurferRef.current.on('ready', () => {
          console.log('WaveSurfer ready');
          setDuration(audioData.duration || 10);
          setIsReady(true);
          setIsPlaying(false);
        });

        wavesurferRef.current.on('audioprocess', () => {
          if (wavesurferRef.current) {
            setCurrentTime(wavesurferRef.current.getCurrentTime());
          }
        });

        wavesurferRef.current.on('play', () => {
          setIsPlaying(true);
        });

        wavesurferRef.current.on('pause', () => {
          setIsPlaying(false);
        });

        wavesurferRef.current.on('finish', () => {
          setIsPlaying(false);
          setCurrentTime(0);
        });

        // Set initial volume
        wavesurferRef.current.setVolume(volume[0]);

      } catch (error) {
        console.error('WaveSurfer error:', error);
        setIsReady(false);
      }
    }

    return () => {
      if (wavesurferRef.current) {
        try {
          wavesurferRef.current.destroy();
        } catch (error) {
          console.error('Error destroying WaveSurfer:', error);
        }
      }
    };
  }, [audioData]);

  useEffect(() => {
    if (wavesurferRef.current && isReady) {
      wavesurferRef.current.setVolume(volume[0]);
    }
  }, [volume, isReady]);

  const generateMockPeaks = (length) => {
    const peaks = [];
    for (let i = 0; i < Math.min(length, 2000); i++) { // Limit peaks for performance
      // Generate realistic audio waveform peaks
      const baseAmplitude = Math.sin(i / 100) * 0.5;
      const noise = (Math.random() - 0.5) * 0.3;
      const envelope = Math.sin((i / length) * Math.PI) * 0.8;
      peaks.push((baseAmplitude + noise) * envelope);
    }
    return peaks;
  };

  const generateAudioBlob = (peaks, duration) => {
    // Create a simple WAV file from peaks data
    const sampleRate = 44100;
    const numSamples = duration * sampleRate;
    const buffer = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buffer);
    
    // WAV header
    const writeString = (offset, string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
      }
    };
    
    writeString(0, 'RIFF');
    view.setUint32(4, 36 + numSamples * 2, true);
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
    view.setUint32(40, numSamples * 2, true);
    
    // Generate audio data from peaks
    let offset = 44;
    const peakRatio = peaks.length / numSamples;
    for (let i = 0; i < numSamples; i++) {
      const peakIndex = Math.floor(i * peakRatio);
      const sample = peaks[peakIndex] || 0;
      view.setInt16(offset, sample * 32767, true);
      offset += 2;
    }
    
    return new Blob([buffer], { type: 'audio/wav' });
  };

  const handlePlayPause = () => {
    if (wavesurferRef.current && isReady) {
      wavesurferRef.current.playPause();
    }
  };

  const handleRestart = () => {
    if (wavesurferRef.current && isReady) {
      wavesurferRef.current.seekTo(0);
      setCurrentTime(0);
    }
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (!audioData) {
    return (
      <div className="waveform-container flex items-center justify-center">
        <div className="text-gray-400">No audio loaded</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Waveform Display */}
      <div className="waveform-container">
        <div ref={waveformRef} className="w-full h-full" />
        {!isReady && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
            <div className="text-sm text-gray-400">Loading waveform...</div>
          </div>
        )}
      </div>

      {/* Player Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Button
            size="sm"
            onClick={handlePlayPause}
            disabled={!isReady}
            className="w-12 h-12 rounded-full gradient-subtle"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5" />
            )}
          </Button>
          
          <Button
            size="sm"
            variant="outline"
            onClick={handleRestart}
            disabled={!isReady}
            className="w-10 h-10 rounded-full"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>

          <div className="text-sm text-gray-400 font-mono">
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>
        </div>

        {/* Volume Control */}
        <div className="flex items-center space-x-2">
          <Volume2 className="w-4 h-4 text-gray-400" />
          <div className="w-20">
            <Slider
              value={volume}
              onValueChange={setVolume}
              max={1}
              min={0}
              step={0.01}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Audio Info */}
      <div className="text-xs text-gray-400 text-center">
        Loop-ready • {audioData.format || 'WAV'} • {audioData.sampleRate || '44.1kHz'}
        {!isReady && <span className="ml-2">• Preparing audio...</span>}
      </div>
    </div>
  );
};

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (!audioData) {
    return (
      <div className="waveform-container flex items-center justify-center">
        <div className="text-gray-400">No audio loaded</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Waveform Display */}
      <div className="waveform-container">
        <div ref={waveformRef} className="w-full h-full" />
      </div>

      {/* Player Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Button
            size="sm"
            onClick={handlePlayPause}
            className="w-12 h-12 rounded-full gradient-subtle"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5" />
            )}
          </Button>
          
          <Button
            size="sm"
            variant="outline"
            onClick={handleRestart}
            className="w-10 h-10 rounded-full"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>

          <div className="text-sm text-gray-400 font-mono">
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>
        </div>

        {/* Volume Control */}
        <div className="flex items-center space-x-2">
          <Volume2 className="w-4 h-4 text-gray-400" />
          <div className="w-20">
            <Slider
              value={volume}
              onValueChange={setVolume}
              max={1}
              min={0}
              step={0.01}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Audio Info */}
      <div className="text-xs text-gray-400 text-center">
        Loop-ready • {audioData.format || 'WAV'} • {audioData.sampleRate || '44.1kHz'}
      </div>
    </div>
  );
};

export default WaveformPlayer;