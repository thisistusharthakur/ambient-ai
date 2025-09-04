import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Play, Wand2, Music, Headphones } from 'lucide-react';

const HomePage = () => {
  const presetExamples = [
    {
      prompt: "Gentle forest rain with distant thunder",
      tags: ["Nature", "Calming", "Rain"],
      duration: "12s"
    },
    {
      prompt: "Crackling fireplace in a cozy cabin",
      tags: ["Cozy", "Fire", "Indoor"],
      duration: "15s"
    },
    {
      prompt: "Ocean waves on a pebble beach",
      tags: ["Ocean", "Peaceful", "Beach"],
      duration: "10s"
    },
    {
      prompt: "Wind through bamboo forest",
      tags: ["Nature", "Zen", "Wind"],
      duration: "8s"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full gradient-subtle flex items-center justify-center">
                <Music className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold">Ambient AI</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <Link to="/generate" className="text-gray-300 hover:text-white transition-colors">Generate</Link>
              <Link to="/presets" className="text-gray-300 hover:text-white transition-colors">Presets</Link>
              <Link to="/projects" className="text-gray-300 hover:text-white transition-colors">Projects</Link>
              <Link to="/account" className="text-gray-300 hover:text-white transition-colors">Account</Link>
            </div>
            <Link to="/generate">
              <Button className="gradient-subtle">
                <Wand2 className="w-4 h-4 mr-2" />
                Try Now
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Create Perfect
              <span className="block bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                Ambient Sounds
              </span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Transform any text prompt into professional-quality environmental audio. 
              Generate, customize, and export loopable soundscapes powered by AI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/generate">
                <Button size="lg" className="gradient-subtle text-lg px-8 py-6">
                  <Play className="w-5 h-5 mr-2" />
                  Start Creating
                </Button>
              </Link>
              <Link to="/presets">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-white/20 hover:bg-white/10">
                  <Headphones className="w-5 h-5 mr-2" />
                  Browse Presets
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Demo Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Try These Popular Presets</h2>
            <p className="text-gray-300 text-lg">Click any preset to generate and preview</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {presetExamples.map((preset, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
              >
                <Card className="p-6 glass hover:bg-white/10 transition-all duration-300 cursor-pointer group">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                      <Play className="w-4 h-4 text-blue-400" />
                    </div>
                    <span className="text-sm text-gray-400">{preset.duration}</span>
                  </div>
                  <h3 className="font-semibold mb-3 leading-snug">{preset.prompt}</h3>
                  <div className="flex flex-wrap gap-2">
                    {preset.tags.map((tag, tagIndex) => (
                      <span 
                        key={tagIndex}
                        className="px-2 py-1 text-xs rounded-full bg-white/10 text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional Audio Tools</h2>
            <p className="text-gray-300 text-lg">Everything you need to create, edit, and export perfect ambient sounds</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 glass text-center">
              <div className="w-16 h-16 rounded-full gradient-subtle mx-auto mb-6 flex items-center justify-center">
                <Wand2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">AI Generation</h3>
              <p className="text-gray-300">Transform text prompts into unique, high-quality ambient sounds with advanced AI models.</p>
            </Card>

            <Card className="p-8 glass text-center">
              <div className="w-16 h-16 rounded-full gradient-success mx-auto mb-6 flex items-center justify-center">
                <Music className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Pro Controls</h3>
              <p className="text-gray-300">Fine-tune generation with steps, guidance, speed controls, and professional audio effects.</p>
            </Card>

            <Card className="p-8 glass text-center">
              <div className="w-16 h-16 rounded-full gradient-warning mx-auto mb-6 flex items-center justify-center">
                <Headphones className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Export & Share</h3>
              <p className="text-gray-300">Export loop-ready WAV/MP3 files with metadata, or share interactive soundscapes.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Create Amazing Sounds?</h2>
            <p className="text-xl text-gray-300 mb-8">Join thousands of creators using Ambient AI for their projects</p>
            <Link to="/generate">
              <Button size="lg" className="gradient-subtle text-lg px-8 py-6">
                <Play className="w-5 h-5 mr-2" />
                Start Generating Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-6 h-6 rounded-full gradient-subtle flex items-center justify-center">
                <Music className="w-3 h-3 text-white" />
              </div>
              <span className="font-semibold">Ambient AI</span>
            </div>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;