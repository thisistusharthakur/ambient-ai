import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  Music, 
  Play, 
  Download, 
  Trash2, 
  Plus,
  Search,
  FolderOpen,
  Heart,
  Clock
} from 'lucide-react';
import { useAudioStore } from '../store/audioStore';

const ProjectsPage = () => {
  const { projects, audioHistory, favorites } = useAudioStore();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredHistory = audioHistory.filter(audio =>
    audio.prompt.toLowerCase().includes(searchTerm.toLowerCase())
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
                <Button className="gradient-subtle">
                  <Plus className="w-4 h-4 mr-2" />
                  Generate
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="pt-20 px-6 pb-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-4">Your Audio Projects</h1>
            <p className="text-gray-300">Manage and organize your generated ambient sounds</p>
          </div>

          {/* Search */}
          <div className="mb-6">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search your audio..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 glass border-white/20"
              />
            </div>
          </div>

          <Tabs defaultValue="all" className="w-full">
            <TabsList>
              <TabsTrigger value="all">All Audio ({audioHistory.length})</TabsTrigger>
              <TabsTrigger value="favorites">Favorites ({favorites.length})</TabsTrigger>
              <TabsTrigger value="projects">Projects ({projects.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-6">
              {filteredHistory.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredHistory.map((audio, index) => (
                    <motion.div
                      key={audio.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <Card className="p-4 glass hover:bg-white/10 transition-all duration-300 group">
                        <div className="flex items-center justify-between mb-3">
                          <Button size="sm" className="w-10 h-10 rounded-full gradient-subtle">
                            <Play className="w-4 h-4" />
                          </Button>
                          <div className="flex items-center space-x-2">
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                              <Heart className="w-3 h-3" />
                            </Button>
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                              <Download className="w-3 h-3" />
                            </Button>
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-red-400 hover:text-red-300">
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>

                        <h3 className="font-semibold mb-2 line-clamp-2 leading-snug">
                          {audio.prompt}
                        </h3>

                        <div className="flex items-center justify-between text-xs text-gray-400 mb-3">
                          <span className="flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {audio.duration}s
                          </span>
                          <span>{new Date(audio.createdAt).toLocaleDateString()}</span>
                        </div>

                        <div className="flex flex-wrap gap-1 mb-3">
                          <Badge variant="secondary" className="text-xs">
                            Steps: {audio.steps}
                          </Badge>
                          <Badge variant="secondary" className="text-xs">
                            G: {audio.guidance}
                          </Badge>
                        </div>

                        <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full opacity-60"
                            style={{ width: `${Math.random() * 100}%` }}
                          />
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <FolderOpen className="w-16 h-16 mx-auto mb-4 text-gray-400 opacity-50" />
                  <h3 className="text-lg font-semibold mb-2">No audio found</h3>
                  <p className="text-gray-400 mb-6">
                    {searchTerm ? 'Try a different search term' : 'Start generating some ambient sounds!'}
                  </p>
                  <Link to="/generate">
                    <Button className="gradient-subtle">
                      <Plus className="w-4 h-4 mr-2" />
                      Generate Audio
                    </Button>
                  </Link>
                </div>
              )}
            </TabsContent>

            <TabsContent value="favorites" className="mt-6">
              <div className="text-center py-12">
                <Heart className="w-16 h-16 mx-auto mb-4 text-gray-400 opacity-50" />
                <h3 className="text-lg font-semibold mb-2">No favorites yet</h3>
                <p className="text-gray-400 mb-6">Heart your favorite sounds to see them here</p>
              </div>
            </TabsContent>

            <TabsContent value="projects" className="mt-6">
              <div className="text-center py-12">
                <FolderOpen className="w-16 h-16 mx-auto mb-4 text-gray-400 opacity-50" />
                <h3 className="text-lg font-semibold mb-2">No projects yet</h3>
                <p className="text-gray-400 mb-6">Organize your sounds into projects for better workflow</p>
                <Button className="gradient-subtle">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Project
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;