import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAudioStore = create(
  persist(
    (set, get) => ({
      // Audio history
      audioHistory: [],
      
      // Current project
      currentProject: null,
      
      // Projects
      projects: [],
      
      // Favorites
      favorites: [],
      
      // Current playing audio
      currentAudio: null,
      
      // Player state
      isPlaying: false,
      volume: 0.7,
      
      // Actions
      addToHistory: (audioData) =>
        set((state) => ({
          audioHistory: [audioData, ...state.audioHistory.slice(0, 49)] // Keep last 50
        })),
      
      removeFromHistory: (audioId) =>
        set((state) => ({
          audioHistory: state.audioHistory.filter(audio => audio.id !== audioId)
        })),
      
      clearHistory: () =>
        set({ audioHistory: [] }),
      
      addToFavorites: (audioData) =>
        set((state) => ({
          favorites: [...state.favorites, audioData]
        })),
      
      removeFromFavorites: (audioId) =>
        set((state) => ({
          favorites: state.favorites.filter(audio => audio.id !== audioId)
        })),
      
      createProject: (projectData) => {
        const newProject = {
          id: Date.now().toString(),
          ...projectData,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          audioIds: []
        };
        
        set((state) => ({
          projects: [...state.projects, newProject],
          currentProject: newProject
        }));
        
        return newProject;
      },
      
      addToProject: (audioData, projectId = null) => {
        const targetProjectId = projectId || get().currentProject?.id;
        
        if (!targetProjectId) {
          // Create default project if none exists
          const defaultProject = get().createProject({
            name: 'My Sounds',
            description: 'Generated ambient sounds'
          });
          
          set((state) => ({
            projects: state.projects.map(project =>
              project.id === defaultProject.id
                ? { ...project, audioIds: [...project.audioIds, audioData.id] }
                : project
            )
          }));
        } else {
          set((state) => ({
            projects: state.projects.map(project =>
              project.id === targetProjectId
                ? { 
                    ...project, 
                    audioIds: [...project.audioIds, audioData.id],
                    updatedAt: new Date().toISOString()
                  }
                : project
            )
          }));
        }
      },
      
      removeFromProject: (audioId, projectId) =>
        set((state) => ({
          projects: state.projects.map(project =>
            project.id === projectId
              ? { 
                  ...project, 
                  audioIds: project.audioIds.filter(id => id !== audioId),
                  updatedAt: new Date().toISOString()
                }
              : project
          )
        })),
      
      deleteProject: (projectId) =>
        set((state) => ({
          projects: state.projects.filter(project => project.id !== projectId),
          currentProject: state.currentProject?.id === projectId ? null : state.currentProject
        })),
      
      setCurrentProject: (project) =>
        set({ currentProject: project }),
      
      setCurrentAudio: (audioData) =>
        set({ currentAudio: audioData }),
      
      setIsPlaying: (playing) =>
        set({ isPlaying: playing }),
      
      setVolume: (volume) =>
        set({ volume }),
      
      // Export functions
      exportAudio: async (audioData, format = 'wav') => {
        // Mock export function - would integrate with actual audio processing
        return new Promise((resolve) => {
          setTimeout(() => {
            resolve({
              url: `data:audio/${format};base64,mock-audio-data`,
              filename: `${audioData.prompt.slice(0, 30)}.${format}`,
              size: Math.floor(Math.random() * 1000000) + 100000 // Mock file size
            });
          }, 1000);
        });
      },
      
      exportProject: async (projectId, format = 'zip') => {
        const project = get().projects.find(p => p.id === projectId);
        if (!project) return null;
        
        return new Promise((resolve) => {
          setTimeout(() => {
            resolve({
              url: `data:application/zip;base64,mock-project-data`,
              filename: `${project.name}.${format}`,
              size: Math.floor(Math.random() * 10000000) + 1000000 // Mock file size
            });
          }, 2000);
        });
      }
    }),
    {
      name: 'ambient-ai-store',
      partialize: (state) => ({
        audioHistory: state.audioHistory,
        projects: state.projects,
        favorites: state.favorites,
        currentProject: state.currentProject,
        volume: state.volume
      })
    }
  )
);