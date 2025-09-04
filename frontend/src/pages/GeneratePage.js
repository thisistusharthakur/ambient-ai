import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Slider } from '../components/ui/slider';
import { Card } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { 
  Play, 
  Pause, 
  Download, 
  Save, 
  Shuffle, 
  Music, 
  Settings,
  History,
  Volume2,
  RotateCcw,
  Heart,
  Share2
} from 'lucide-react';
import WaveformPlayer from '../components/WaveformPlayer';
import { useAudioStore } from '../store/audioStore';
import { generateMockAudio } from '../utils/audioUtils';

const GeneratePage = () => {
  const location = useLocation();
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentAudio, setCurrentAudio] = useState(null);
  
  // Audio controls state
  const [steps, setSteps] = useState([50]);
  const [guidance, setGuidance] = useState([7.5]);
  const [speed, setSpeed] = useState([1.0]);
  const [duration, setDuration] = useState([10]);
  
  const { 
    audioHistory, 
    addToHistory, 
    currentProject,
    addToProject 
  } = useAudioStore();

  // Handle preset data from navigation
  useEffect(() => {
    if (location.state?.preset) {
      const preset = location.state.preset;
      setPrompt(preset.prompt || '');
      setSteps([preset.steps || 50]);
      setGuidance([preset.guidance || 7.5]);
      setSpeed([preset.speed || 1.0]);
      setDuration([preset.duration || 10]);
    }
  }, [location.state]);

  const quickPrompts = [
    "Gentle rain on leaves with distant thunder",
    "Crackling campfire with light wind",
    "Ocean waves on a peaceful shore",
    "Mountain stream flowing over rocks",
    "Wind through pine trees",
    "Coffee shop ambient noise",
    "City rain on windows",
    "Desert wind and sand"
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    
    try {
      // Simulate API call with mock audio generation
      const audioData = await generateMockAudio({
        prompt,
        steps: steps[0],
        guidance: guidance[0],
        speed: speed[0],
        duration: duration[0]
      });
      
      setCurrentAudio(audioData);
      addToHistory(audioData);
    } catch (error) {
      console.error('Generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = () => {
    if (currentAudio) {
      addToProject(currentAudio);
    }
  };

  const handleQuickPrompt = (quickPrompt) => {
    setPrompt(quickPrompt);
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full gradient-subtle flex items-center justify-center">
                <Music className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold">Ambient AI</span>
            </Link>
            <div className="flex items-center space-x-4">
              <Link to="/presets">
                <Button variant="ghost" size="sm">Presets</Button>
              </Link>
              <Link to="/projects">
                <Button variant="ghost" size="sm">
                  <History className="w-4 h-4 mr-2" />
                  Projects
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="pt-20">
        {/* Desktop Layout */}
        <div className="hidden lg:grid lg:grid-cols-12 h-screen max-h-screen">
          {/* Left Panel - Prompt & Controls */}
          <div className="col-span-4 p-6 border-r border-white/10 overflow-y-auto">
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4">Generate Audio</h2>
                <Textarea
                  placeholder="Describe the ambient sound you want to create..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-24 glass border-white/20 text-white placeholder:text-gray-400"
                />
              </div>

              {/* Quick Prompts */}
              <div>
                <h3 className="font-semibold mb-3">Quick Prompts</h3>
                <div className="flex flex-wrap gap-2">
                  {quickPrompts.slice(0, 4).map((quickPrompt, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="cursor-pointer hover:bg-blue-500/20 text-xs"
                      onClick={() => handleQuickPrompt(quickPrompt)}
                    >
                      {quickPrompt}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Audio Controls */}
              <div className="space-y-6">
                <h3 className="font-semibold">Generation Controls</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Steps: {steps[0]} <span className="text-gray-400">(Quality vs Speed)</span>
                    </label>
                    <Slider
                      value={steps}
                      onValueChange={setSteps}
                      max={100}
                      min={10}
                      step={5}
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Guidance: {guidance[0]} <span className="text-gray-400">(Prompt Adherence)</span>
                    </label>
                    <Slider
                      value={guidance}
                      onValueChange={setGuidance}
                      max={15}
                      min={1}
                      step={0.5}
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Speed: {speed[0]}x <span className="text-gray-400">(Playback Rate)</span>
                    </label>
                    <Slider
                      value={speed}
                      onValueChange={setSpeed}
                      max={2}
                      min={0.5}
                      step={0.1}
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Duration: {duration[0]}s
                    </label>
                    <Slider
                      value={duration}
                      onValueChange={setDuration}
                      max={30}
                      min={2}
                      step={1}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>

              {/* Generate Button */}
              <div className="space-y-3">
                <Button
                  onClick={handleGenerate}
                  disabled={!prompt.trim() || isGenerating}
                  className="w-full gradient-subtle py-6 text-lg"
                >
                  {isGenerating ? (
                    <div className="flex items-center">
                      <div className="loading-dots mr-2">
                        <span>.</span><span>.</span><span>.</span>
                      </div>
                      Generating
                    </div>
                  ) : (
                    <>
                      <Play className="w-5 h-5 mr-2" />
                      Generate Audio
                    </>
                  )}
                </Button>

                {currentAudio && (
                  <div className="flex gap-2">
                    <Button onClick={handleSave} variant="outline" className="flex-1">
                      <Save className="w-4 h-4 mr-2" />
                      Save
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Center Panel - Visualizer */}
          <div className="col-span-5 p-6 flex flex-col">
            <div className="flex-1 flex flex-col justify-center">
              {currentAudio ? (
                <WaveformPlayer audioData={currentAudio} />
              ) : (
                <div className="text-center text-gray-400">
                  <Music className="w-16 h-16 mx-auto mb-4 opacity-30" />
                  <p className="text-lg">Enter a prompt and click generate to create your ambient sound</p>
                </div>
              )}
            </div>

            {/* Current Audio Info */}
            {currentAudio && (
              <Card className="p-4 glass mt-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold truncate">{currentAudio.prompt}</h3>
                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="ghost">
                      <Heart className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost">
                      <Share2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-400">
                  <span>{currentAudio.duration}s</span>
                  <span>Steps: {currentAudio.steps} | Guidance: {currentAudio.guidance}</span>
                </div>
              </Card>
            )}
          </div>

          {/* Right Panel - History */}
          <div className="col-span-3 p-6 border-l border-white/10 overflow-y-auto">
            <h3 className="font-semibold mb-4">Recent Generations</h3>
            <div className="space-y-3">
              {audioHistory.map((audio, index) => (
                <Card 
                  key={audio.id} 
                  className="p-3 glass hover:bg-white/10 cursor-pointer transition-all"
                  onClick={() => setCurrentAudio(audio)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                      <Play className="w-3 h-3" />
                    </Button>
                    <span className="text-xs text-gray-400">{audio.duration}s</span>
                  </div>
                  <p className="text-sm font-medium truncate mb-1">{audio.prompt}</p>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>Steps: {audio.steps}</span>
                    <span>{new Date(audio.createdAt).toLocaleTimeString()}</span>
                  </div>
                </Card>
              ))}
              
              {audioHistory.length === 0 && (
                <div className="text-center text-gray-400 py-8">
                  <History className="w-8 h-8 mx-auto mb-2 opacity-30" />
                  <p className="text-sm">No generations yet</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden px-4 py-6 space-y-6">
          <Tabs defaultValue="generate" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="generate">Generate</TabsTrigger>
              <TabsTrigger value="player">Player</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
            </TabsList>
            
            <TabsContent value="generate" className="space-y-6 mt-6">
              <div>
                <h2 className="text-2xl font-bold mb-4">Generate Audio</h2>
                <Textarea
                  placeholder="Describe the ambient sound you want to create..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-24 glass border-white/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                {quickPrompts.slice(0, 4).map((quickPrompt, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="cursor-pointer hover:bg-blue-500/20 text-xs p-2 text-center"
                    onClick={() => handleQuickPrompt(quickPrompt)}
                  >
                    {quickPrompt}
                  </Badge>
                ))}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Steps: {steps[0]}</label>
                  <Slider value={steps} onValueChange={setSteps} max={100} min={10} step={5} />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Guidance: {guidance[0]}</label>
                  <Slider value={guidance} onValueChange={setGuidance} max={15} min={1} step={0.5} />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Speed: {speed[0]}x</label>
                  <Slider value={speed} onValueChange={setSpeed} max={2} min={0.5} step={0.1} />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Duration: {duration[0]}s</label>
                  <Slider value={duration} onValueChange={setDuration} max={30} min={2} step={1} />
                </div>
              </div>

              <Button
                onClick={handleGenerate}
                disabled={!prompt.trim() || isGenerating}
                className="w-full gradient-subtle py-6 text-lg"
              >
                {isGenerating ? 'Generating...' : 'Generate Audio'}
              </Button>
            </TabsContent>

            <TabsContent value="player" className="mt-6">
              {currentAudio ? (
                <div className="space-y-4">
                  <WaveformPlayer audioData={currentAudio} />
                  <Card className="p-4 glass">
                    <h3 className="font-semibold mb-2">{currentAudio.prompt}</h3>
                    <div className="flex justify-between text-sm text-gray-400 mb-4">
                      <span>{currentAudio.duration}s</span>
                      <span>Steps: {currentAudio.steps}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={handleSave} variant="outline" className="flex-1">
                        <Save className="w-4 h-4 mr-2" />
                        Save
                      </Button>
                      <Button variant="outline" className="flex-1">
                        <Download className="w-4 h-4 mr-2" />
                        Export
                      </Button>
                    </div>
                  </Card>
                </div>
              ) : (
                <div className="text-center text-gray-400 py-12">
                  <Music className="w-16 h-16 mx-auto mb-4 opacity-30" />
                  <p>No audio generated yet</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="history" className="mt-6">
              <div className="space-y-3">
                {audioHistory.map((audio) => (
                  <Card 
                    key={audio.id} 
                    className="p-3 glass hover:bg-white/10 cursor-pointer"
                    onClick={() => setCurrentAudio(audio)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                        <Play className="w-3 h-3" />
                      </Button>
                      <span className="text-xs text-gray-400">{audio.duration}s</span>
                    </div>
                    <p className="text-sm font-medium truncate mb-1">{audio.prompt}</p>
                    <div className="text-xs text-gray-400">
                      Steps: {audio.steps} | {new Date(audio.createdAt).toLocaleTimeString()}
                    </div>
                  </Card>
                ))}
                
                {audioHistory.length === 0 && (
                  <div className="text-center text-gray-400 py-8">
                    <History className="w-8 h-8 mx-auto mb-2 opacity-30" />
                    <p className="text-sm">No generations yet</p>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default GeneratePage;