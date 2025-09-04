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

  useEffect(() => {
    if (waveformRef.current && audioData) {
      // Initialize WaveSurfer
      wavesurferRef.current = WaveSurfer.create({
        container: waveformRef.current,
        waveColor: '#3b82f6',
        progressColor: '#1d4ed8',
        cursorColor: '#ffffff',
        barWidth: 2,
        barGap: 1,
        height: 120,
        normalize: true,
        backend: 'WebAudio',
        responsive: true,
      });

      // Load audio data (mock peaks for now)
      const peaks = audioData.waveformPeaks || generateMockPeaks(audioData.duration * 44100);
      wavesurferRef.current.load('', peaks);

      // Event listeners
      wavesurferRef.current.on('ready', () => {
        setDuration(wavesurferRef.current.getDuration());
        setIsPlaying(false);
      });

      wavesurferRef.current.on('audioprocess', () => {
        setCurrentTime(wavesurferRef.current.getCurrentTime());
      });

      wavesurferRef.current.on('play', () => {
        setIsPlaying(true);
      });

      wavesurferRef.current.on('pause', () => {
        setIsPlaying(false);
      });

      // Set initial volume
      wavesurferRef.current.setVolume(volume[0]);
    }

    return () => {
      if (wavesurferRef.current) {
        wavesurferRef.current.destroy();
      }
    };
  }, [audioData]);

  useEffect(() => {
    if (wavesurferRef.current) {
      wavesurferRef.current.setVolume(volume[0]);
    }
  }, [volume]);

  const generateMockPeaks = (length) => {
    const peaks = [];
    for (let i = 0; i < length; i++) {
      // Generate realistic audio waveform peaks
      const baseAmplitude = Math.sin(i / 1000) * 0.5;
      const noise = (Math.random() - 0.5) * 0.3;
      const envelope = Math.sin((i / length) * Math.PI) * 0.8;
      peaks.push((baseAmplitude + noise) * envelope);
    }
    return peaks;
  };

  const handlePlayPause = () => {
    if (wavesurferRef.current) {
      wavesurferRef.current.playPause();
    }
  };

  const handleRestart = () => {
    if (wavesurferRef.current) {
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