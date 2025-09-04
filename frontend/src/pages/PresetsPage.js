import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  Music, 
  Play, 
  Search,
  Star,
  Sparkles,
  TreePine,
  Waves,
  Coffee,
  Mountain,
  Home,
  Zap
} from 'lucide-react';

const PresetsPage = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const presetCategories = [
    {
      id: 'nature',
      name: 'Nature',
      icon: TreePine,
      color: 'from-green-500 to-green-600',
      count: 24
    },
    {
      id: 'water',
      name: 'Water',
      icon: Waves,
      color: 'from-blue-500 to-blue-600',
      count: 18
    },
    {
      id: 'urban',
      name: 'Urban',
      icon: Coffee,
      color: 'from-gray-500 to-gray-600',
      count: 15
    },
    {
      id: 'atmospheric',
      name: 'Atmospheric',
      icon: Sparkles,
      color: 'from-purple-500 to-purple-600',
      count: 21
    },
    {
      id: 'indoor',
      name: 'Indoor',
      icon: Home,
      color: 'from-orange-500 to-orange-600',
      count: 12
    },
    {
      id: 'weather',
      name: 'Weather',
      icon: Zap,
      color: 'from-yellow-500 to-yellow-600',
      count: 16
    }
  ];

  const featuredPresets = [
    {
      id: 1,
      name: "Forest Rain Symphony",
      prompt: "Gentle rain falling on forest leaves with distant thunder and bird calls",
      category: "nature",
      tags: ["Rain", "Forest", "Thunder", "Birds"],
      duration: 15,
      popularity: 98,
      settings: { steps: 75, guidance: 8.5, speed: 1.0 }
    },
    {
      id: 2,
      name: "Cozy Fireplace",
      prompt: "Crackling fireplace with soft wood burning sounds in a quiet room",
      category: "indoor",
      tags: ["Fire", "Cozy", "Indoor", "Warm"],
      duration: 20,
      popularity: 94,
      settings: { steps: 60, guidance: 7.0, speed: 0.9 }
    },
    {
      id: 3,
      name: "Ocean Waves at Sunset",
      prompt: "Gentle ocean waves lapping on a peaceful beach with seagull calls",
      category: "water",
      tags: ["Ocean", "Beach", "Waves", "Peaceful"],
      duration: 12,
      popularity: 92,
      settings: { steps: 80, guidance: 9.0, speed: 1.1 }
    },
    {
      id: 4,
      name: "Coffee Shop Ambience",
      prompt: "Busy coffee shop with soft chatter, espresso machine, and light jazz background",
      category: "urban",
      tags: ["Coffee", "Urban", "Chatter", "Jazz"],
      duration: 18,
      popularity: 89,
      settings: { steps: 65, guidance: 7.5, speed: 1.0 }
    },
    {
      id: 5,
      name: "Mountain Wind",
      prompt: "Wind blowing through mountain peaks with distant echoes and alpine atmosphere",
      category: "atmospheric",
      tags: ["Wind", "Mountain", "Echo", "Alpine"],
      duration: 10,
      popularity: 87,
      settings: { steps: 70, guidance: 8.0, speed: 1.2 }
    },
    {
      id: 6,
      name: "Thunderstorm Approach",
      prompt: "Distant thunder getting closer with rain building up and wind intensifying",
      category: "weather",
      tags: ["Thunder", "Storm", "Rain", "Intense"],
      duration: 25,
      popularity: 91,
      settings: { steps: 85, guidance: 9.5, speed: 1.0 }
    }
  ];

  const communityPresets = [
    {
      id: 7,
      name: "Library Silence",
      prompt: "Quiet library atmosphere with soft page turning and distant whispers",
      category: "indoor",
      tags: ["Quiet", "Study", "Library", "Focus"],
      duration: 30,
      likes: 156,
      author: "StudyMaster",
      settings: { steps: 45, guidance: 6.0, speed: 0.8 }
    },
    {
      id: 8,
      name: "Desert Night",
      prompt: "Desert nighttime with wind through sand dunes and distant coyote calls",
      category: "atmospheric",
      tags: ["Desert", "Night", "Wind", "Wildlife"],
      duration: 14,
      likes: 132,
      author: "NatureLover",
      settings: { steps: 70, guidance: 8.5, speed: 1.0 }
    }
  ];

  const handleUsePreset = (preset) => {
    // Navigate to generate page with preset data
    navigate('/generate', { 
      state: { 
        preset: {
          prompt: preset.prompt,
          ...preset.settings,
          duration: preset.duration
        }
      }
    });
  };

  const filteredPresets = featuredPresets.filter(preset =>
    preset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    preset.prompt.toLowerCase().includes(searchTerm.toLowerCase()) ||
    preset.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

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
              <Link to="/generate">
                <Button className="gradient-subtle">Generate</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="pt-20 px-6 pb-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-4">Audio Presets</h1>
            <p className="text-gray-300">Curated prompts and settings for perfect ambient sounds</p>
          </div>

          {/* Search */}
          <div className="mb-8">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search presets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 glass border-white/20"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Browse by Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {presetCategories.map((category, index) => {
                const IconComponent = category.icon;
                return (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Card className="p-4 glass hover:bg-white/10 transition-all duration-300 cursor-pointer text-center group">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${category.color} mx-auto mb-3 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold mb-1">{category.name}</h3>
                      <p className="text-xs text-gray-400">{category.count} presets</p>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <Tabs defaultValue="featured" className="w-full">
            <TabsList>
              <TabsTrigger value="featured">Featured</TabsTrigger>
              <TabsTrigger value="community">Community</TabsTrigger>
              <TabsTrigger value="my-presets">My Presets</TabsTrigger>
            </TabsList>

            <TabsContent value="featured" className="mt-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPresets.map((preset, index) => (
                  <motion.div
                    key={preset.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Card className="p-6 glass hover:bg-white/10 transition-all duration-300 group">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm text-gray-400">{preset.popularity}% liked</span>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {preset.duration}s
                        </Badge>
                      </div>

                      <h3 className="font-semibold mb-2">{preset.name}</h3>
                      <p className="text-sm text-gray-300 mb-4 line-clamp-2">
                        {preset.prompt}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {preset.tags.map((tag, tagIndex) => (
                          <Badge 
                            key={tagIndex}
                            variant="outline" 
                            className="text-xs border-white/20"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="text-xs text-gray-400 mb-4">
                        Steps: {preset.settings.steps} • Guidance: {preset.settings.guidance} • Speed: {preset.settings.speed}x
                      </div>

                      <div className="flex space-x-2">
                        <Button
                          onClick={() => handleUsePreset(preset)}
                          className="flex-1 gradient-subtle"
                        >
                          <Play className="w-4 h-4 mr-2" />
                          Use Preset
                        </Button>
                        <Button size="sm" variant="outline" className="w-10 h-10 p-0">
                          <Star className="w-4 h-4" />
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="community" className="mt-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {communityPresets.map((preset, index) => (
                  <motion.div
                    key={preset.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Card className="p-6 glass hover:bg-white/10 transition-all duration-300 group">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-xs font-bold">
                            {preset.author[0]}
                          </div>
                          <span className="text-sm text-gray-400">{preset.author}</span>
                        </div>
                        <div className="flex items-center space-x-1 text-sm text-gray-400">
                          <Star className="w-3 h-3 fill-current text-yellow-400" />
                          {preset.likes}
                        </div>
                      </div>

                      <h3 className="font-semibold mb-2">{preset.name}</h3>
                      <p className="text-sm text-gray-300 mb-4 line-clamp-2">
                        {preset.prompt}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {preset.tags.map((tag, tagIndex) => (
                          <Badge 
                            key={tagIndex}
                            variant="outline" 
                            className="text-xs border-white/20"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex space-x-2">
                        <Button
                          onClick={() => handleUsePreset(preset)}
                          className="flex-1 gradient-subtle"
                        >
                          <Play className="w-4 h-4 mr-2" />
                          Use Preset
                        </Button>
                        <Button size="sm" variant="outline" className="w-10 h-10 p-0">
                          <Star className="w-4 h-4" />
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="my-presets" className="mt-6">
              <div className="text-center py-12">
                <Sparkles className="w-16 h-16 mx-auto mb-4 text-gray-400 opacity-50" />
                <h3 className="text-lg font-semibold mb-2">No custom presets yet</h3>
                <p className="text-gray-400 mb-6">Create and save your own preset configurations</p>
                <Button className="gradient-subtle">
                  Create Preset
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default PresetsPage;