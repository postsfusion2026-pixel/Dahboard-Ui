import { create } from 'zustand';

export type FilterPeriod = 'last7' | 'last30' | 'last3months' | 'alltime';

export interface PostIdea {
  id: string;
  title: string;
  hook: string;
  description: string;
  hashtags: string[];
  content: string;
  imageUrl?: string;
}

export interface TrendTopic {
  id: string;
  title: string;
  platform: 'LinkedIn' | 'Instagram' | 'Twitter' | 'Facebook';
  description: string;
  engagementPotential: 'High' | 'Medium' | 'Low';
  hashtags: string[];
  badge: 'Hot' | 'New' | null;
  dateAdded: string;
  postIdeas: PostIdea[];
}

interface PostsFusionStore {
  filterPeriod: FilterPeriod;
  setFilterPeriod: (period: FilterPeriod) => void;

  selectedTopic: TrendTopic | null;
  setSelectedTopic: (topic: TrendTopic | null) => void;

  selectedPostIdea: PostIdea | null;
  setSelectedPostIdea: (idea: PostIdea | null) => void;

  connectedPlatforms: string[];
  connectPlatform: (platform: string) => void;
  disconnectPlatform: (platform: string) => void;
}

export const useStore = create<PostsFusionStore>((set) => ({
  filterPeriod: 'last7',
  setFilterPeriod: (period) => set({ filterPeriod: period }),

  selectedTopic: null,
  setSelectedTopic: (topic) => set({ selectedTopic: topic }),

  selectedPostIdea: null,
  setSelectedPostIdea: (idea) => set({ selectedPostIdea: idea }),

  connectedPlatforms: ['LinkedIn'],
  connectPlatform: (platform) =>
    set((state) => ({
      connectedPlatforms: state.connectedPlatforms.includes(platform)
        ? state.connectedPlatforms
        : [...state.connectedPlatforms, platform],
    })),
  disconnectPlatform: (platform) =>
    set((state) => ({
      connectedPlatforms: state.connectedPlatforms.filter((p) => p !== platform),
    })),
}));
