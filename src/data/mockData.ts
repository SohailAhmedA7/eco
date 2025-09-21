import { User, Quest, Achievement, LeaderboardEntry, EcoImpact } from '../types';

export const currentUser: User = {
  id: '1',
  name: 'Alex Green',
  avatar: {
    hairStyle: 'leafy-crown',
    hairColor: 'forest-green',
    outfit: 'eco-warrior-jacket',
    accessories: ['recycling-badge', 'tree-pendant'],
    superpower: 'plant-growth'
  },
  level: 12,
  totalPoints: 2450,
  ecoImpact: {
    treesPlanted: 15,
    plasticCleaned: 8.5,
    energySaved: 120,
    co2Reduced: 45,
    waterSaved: 200
  },
  achievements: [],
  joinedDate: new Date('2024-01-15')
};

export const availableQuests: Quest[] = [
  {
    id: '1',
    title: 'Plant a Tree Buddy',
    description: 'Plant a tree in your backyard or local park and watch it grow!',
    category: 'planting',
    difficulty: 'seedling',
    estimatedTime: 30,
    ecoPoints: 100,
    zone: 'forest',
    requirements: ['Find suitable location', 'Take before/after photos'],
    isCompleted: false,
    isLocked: false
  },
  {
    id: '2',
    title: 'Plastic Beach Cleanup',
    description: 'Join the fight against ocean pollution by cleaning up plastic waste!',
    category: 'cleaning',
    difficulty: 'sapling',
    estimatedTime: 60,
    ecoPoints: 200,
    zone: 'ocean',
    requirements: ['Bring gloves and bags', 'Take safety precautions', 'Document your cleanup'],
    isCompleted: true,
    isLocked: false
  },
  {
    id: '3',
    title: 'Energy Detective Mission',
    description: 'Investigate energy waste in your home and become an efficiency expert!',
    category: 'energy',
    difficulty: 'mighty-oak',
    estimatedTime: 120,
    ecoPoints: 300,
    zone: 'city',
    requirements: ['Energy audit checklist', 'Family cooperation', 'Before/after measurements'],
    isCompleted: false,
    isLocked: false
  },
  {
    id: '4',
    title: 'Eco Quiz Challenge 🎮',
    description: 'Test your environmental knowledge with fun interactive quizzes!',
    category: 'gaming',
    difficulty: 'seedling',
    estimatedTime: 20,
    ecoPoints: 150,
    zone: 'city',
    requirements: ['Complete 10 quiz questions', 'Score 80% or higher'],
    isCompleted: false,
    isLocked: false
  },
  {
    id: '5',
    title: 'Carbon Footprint Calculator Game 🎯',
    description: 'Play an interactive game to learn about reducing your carbon footprint!',
    category: 'gaming',
    difficulty: 'sapling',
    estimatedTime: 45,
    ecoPoints: 250,
    zone: 'city',
    requirements: ['Complete all game levels', 'Reduce virtual CO2 by 50%'],
    isCompleted: false,
    isLocked: false
  },
  {
    id: '6',
    title: 'Recycling Sorting Challenge ♻️',
    description: 'Master the art of recycling with our fun sorting game!',
    category: 'gaming',
    difficulty: 'seedling',
    estimatedTime: 25,
    ecoPoints: 120,
    zone: 'recycling',
    requirements: ['Sort 50 items correctly', 'Beat the time challenge'],
    isCompleted: false,
    isLocked: false
  },
  {
    id: '7',
    title: 'Ocean Cleanup Simulator 🌊',
    description: 'Navigate your cleanup boat and collect ocean plastic in this exciting game!',
    category: 'gaming',
    difficulty: 'sapling',
    estimatedTime: 35,
    ecoPoints: 200,
    zone: 'ocean',
    requirements: ['Clean 100 virtual plastic pieces', 'Avoid marine animals'],
    isCompleted: false,
    isLocked: false
  },
  {
    id: '8',
    title: 'Forest Guardian Adventure 🌲',
    description: 'Protect the forest from environmental threats in this action game!',
    category: 'gaming',
    difficulty: 'mighty-oak',
    estimatedTime: 60,
    ecoPoints: 350,
    zone: 'forest',
    requirements: ['Complete all 5 levels', 'Save 10 virtual trees'],
    isCompleted: false,
    isLocked: false
  }
];

export const achievements: Achievement[] = [
  {
    id: '1',
    title: 'First Steps',
    description: 'Completed your very first eco-quest!',
    icon: 'seedling',
    category: 'tree-whisperer',
    rarity: 'common',
    unlockedAt: new Date('2024-01-20')
  },
  {
    id: '2',
    title: 'Ocean Guardian',
    description: 'Cleaned up 10kg of ocean plastic waste!',
    icon: 'waves',
    category: 'ocean-protector',
    rarity: 'rare',
    unlockedAt: new Date('2024-02-15')
  }
];

export const globalStats = {
  totalTreesPlanted: 125847,
  totalPlasticCleaned: 8429,
  totalEnergySaved: 245891,
  activeHeroes: 15623
};

export const leaderboard: LeaderboardEntry[] = [
  {
    user: { ...currentUser, name: 'Sophia TreeHugger', totalPoints: 3200 },
    rank: 1,
    weeklyPoints: 450,
    monthlyPoints: 1200
  },
  {
    user: { ...currentUser, name: 'Marcus OceanSaver', totalPoints: 2950 },
    rank: 2,
    weeklyPoints: 380,
    monthlyPoints: 980
  },
  {
    user: currentUser,
    rank: 3,
    weeklyPoints: 320,
    monthlyPoints: 850
  }
];