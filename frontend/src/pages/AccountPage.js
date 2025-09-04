import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { 
  Music, 
  User, 
  Settings,
  CreditCard,
  Download,
  Star,
  Volume2,
  Palette,
  Bell,
  Shield,
  HelpCircle
} from 'lucide-react';

const AccountPage = () => {
  const [profile, setProfile] = useState({
    name: 'Audio Creator',
    email: 'creator@example.com',
    avatar: null
  });

  const [preferences, setPreferences] = useState({
    defaultDuration: 10,
    defaultSteps: 50,
    defaultGuidance: 7.5,
    autoSave: true,
    highQualityPreview: true,
    notifications: true
  });

  const usageStats = {
    totalGenerations: 247,
    totalDuration: '8h 32m',
    favoriteTags: ['Rain', 'Forest', 'Ocean', 'Fire'],
    creditsUsed: 892,
    creditsRemaining: 108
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
              <Link to="/generate">
                <Button className="gradient-subtle">Generate</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="pt-20 px-6 pb-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-xl font-bold">
                {profile.name[0]}
              </div>
              <div>
                <h1 className="text-2xl font-bold">{profile.name}</h1>
                <p className="text-gray-400">{profile.email}</p>
              </div>
            </div>
          </div>

          <Tabs defaultValue="profile" className="w-full">
            <TabsList className="grid grid-cols-4 w-full">
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="usage">Usage</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
              <TabsTrigger value="billing">Billing</TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="mt-6 space-y-6">
              <Card className="p-6 glass">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <User className="w-5 h-5 mr-2" />
                  Profile Information
                </h3>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={profile.name}
                      onChange={(e) => setProfile({...profile, name: e.target.value})}
                      className="glass border-white/20 mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({...profile, email: e.target.value})}
                      className="glass border-white/20 mt-1"
                    />
                  </div>
                  <Button className="gradient-subtle">
                    Save Changes
                  </Button>
                </div>
              </Card>

              <Card className="p-6 glass">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <Shield className="w-5 h-5 mr-2" />
                  Account Security
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Password</p>
                      <p className="text-sm text-gray-400">Last changed 3 months ago</p>
                    </div>
                    <Button variant="outline">Change Password</Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Two-factor Authentication</p>
                      <p className="text-sm text-gray-400">Add an extra layer of security</p>
                    </div>
                    <Button variant="outline">Enable 2FA</Button>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="usage" className="mt-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 glass">
                  <h3 className="text-lg font-semibold mb-4">Generation Stats</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Total Generations</span>
                      <span className="font-semibold">{usageStats.totalGenerations}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Total Duration</span>
                      <span className="font-semibold">{usageStats.totalDuration}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Credits Used</span>
                      <span className="font-semibold">{usageStats.creditsUsed}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Credits Remaining</span>
                      <span className="font-semibold text-green-400">{usageStats.creditsRemaining}</span>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 glass">
                  <h3 className="text-lg font-semibold mb-4">Favorite Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {usageStats.favoriteTags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="flex items-center space-x-1">
                        <Star className="w-3 h-3 fill-current" />
                        <span>{tag}</span>
                      </Badge>
                    ))}
                  </div>
                </Card>
              </div>

              <Card className="p-6 glass">
                <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2 border-b border-white/10">
                    <div>
                      <p className="font-medium">Forest Rain Symphony</p>
                      <p className="text-sm text-gray-400">Generated 2 hours ago</p>
                    </div>
                    <Badge variant="secondary">15s</Badge>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-white/10">
                    <div>
                      <p className="font-medium">Ocean Waves</p>
                      <p className="text-sm text-gray-400">Generated 5 hours ago</p>
                    </div>
                    <Badge variant="secondary">12s</Badge>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <div>
                      <p className="font-medium">Crackling Fire</p>
                      <p className="text-sm text-gray-400">Generated yesterday</p>
                    </div>
                    <Badge variant="secondary">20s</Badge>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="mt-6 space-y-6">
              <Card className="p-6 glass">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <Volume2 className="w-5 h-5 mr-2" />
                  Audio Preferences
                </h3>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="defaultDuration">Default Duration (seconds)</Label>
                    <Input
                      id="defaultDuration"
                      type="number"
                      value={preferences.defaultDuration}
                      onChange={(e) => setPreferences({...preferences, defaultDuration: parseInt(e.target.value)})}
                      className="glass border-white/20 mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="defaultSteps">Default Steps</Label>
                    <Input
                      id="defaultSteps"
                      type="number"
                      value={preferences.defaultSteps}
                      onChange={(e) => setPreferences({...preferences, defaultSteps: parseInt(e.target.value)})}
                      className="glass border-white/20 mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="defaultGuidance">Default Guidance</Label>
                    <Input
                      id="defaultGuidance"
                      type="number"
                      step="0.1"
                      value={preferences.defaultGuidance}
                      onChange={(e) => setPreferences({...preferences, defaultGuidance: parseFloat(e.target.value)})}
                      className="glass border-white/20 mt-1"
                    />
                  </div>
                </div>
              </Card>

              <Card className="p-6 glass">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <Settings className="w-5 h-5 mr-2" />
                  App Preferences
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Auto-save generations</p>
                      <p className="text-sm text-gray-400">Automatically save all generated audio</p>
                    </div>
                    <Button variant="outline" size="sm">
                      {preferences.autoSave ? 'Enabled' : 'Disabled'}
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">High quality preview</p>
                      <p className="text-sm text-gray-400">Use higher bitrate for preview playback</p>
                    </div>
                    <Button variant="outline" size="sm">
                      {preferences.highQualityPreview ? 'Enabled' : 'Disabled'}
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Notifications</p>
                      <p className="text-sm text-gray-400">Get notified about generation completion</p>
                    </div>
                    <Button variant="outline" size="sm">
                      {preferences.notifications ? 'Enabled' : 'Disabled'}
                    </Button>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="billing" className="mt-6 space-y-6">
              <Card className="p-6 glass">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Current Plan
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Pro Plan</p>
                      <p className="text-sm text-gray-400">1000 credits per month</p>
                    </div>
                    <Badge className="gradient-subtle">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Credits Used</span>
                    <span className="font-semibold">{usageStats.creditsUsed} / 1000</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-blue-400 h-2 rounded-full" 
                      style={{ width: `${(usageStats.creditsUsed / 1000) * 100}%` }}
                    />
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" className="flex-1">
                      Upgrade Plan
                    </Button>
                    <Button variant="outline" className="flex-1">
                      Buy Credits
                    </Button>
                  </div>
                </div>
              </Card>

              <Card className="p-6 glass">
                <h3 className="text-lg font-semibold mb-4">Billing History</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2 border-b border-white/10">
                    <div>
                      <p className="font-medium">Pro Plan - Monthly</p>
                      <p className="text-sm text-gray-400">Jan 1, 2024</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">$19.99</p>
                      <Button variant="ghost" size="sm">
                        <Download className="w-3 h-3 mr-1" />
                        Receipt
                      </Button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-white/10">
                    <div>
                      <p className="font-medium">Extra Credits</p>
                      <p className="text-sm text-gray-400">Dec 15, 2023</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">$9.99</p>
                      <Button variant="ghost" size="sm">
                        <Download className="w-3 h-3 mr-1" />
                        Receipt
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;