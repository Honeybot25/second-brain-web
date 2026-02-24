'use client';

import { useState, useEffect } from 'react';
import { 
  Search, 
  FolderOpen, 
  Calendar, 
  Target, 
  BookOpen, 
  Archive,
  Brain,
  FileText,
  ChevronRight
} from 'lucide-react';

interface Note {
  id: string;
  title: string;
  category: 'daily' | 'projects' | 'areas' | 'resources' | 'archive';
  date?: string;
  excerpt: string;
  path: string;
}

const mockNotes: Note[] = [
  {
    id: '1',
    title: '2026-02-23 - Night Session',
    category: 'daily',
    date: '2026-02-23',
    excerpt: 'TraderBot backtest complete (+68.67%), StrategyBacktest deployed...',
    path: '/daily/2026-02-23'
  },
  {
    id: '2',
    title: 'StrategyBacktest',
    category: 'projects',
    excerpt: 'Trading strategy backtest platform - MVP deployed, revenue model: freemium...',
    path: '/projects/strategybacktest'
  },
  {
    id: '3',
    title: 'Trading Systems',
    category: 'areas',
    excerpt: 'Backtest strategies, deploy paper trading bots, manage risk rules...',
    path: '/areas/trading'
  },
  {
    id: '4',
    title: 'Dual MA Crossover Strategy',
    category: 'resources',
    excerpt: 'Strategy rules, backtest results, implementation notes...',
    path: '/resources/dual-ma-strategy'
  },
  {
    id: '5',
    title: 'Content Calendar Q1 2026',
    category: 'resources',
    excerpt: 'Weekly content plan, tweet drafts, engagement strategy...',
    path: '/resources/content-calendar'
  }
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [filteredNotes, setFilteredNotes] = useState(mockNotes);

  useEffect(() => {
    let filtered = mockNotes;
    
    if (searchQuery) {
      filtered = filtered.filter(note => 
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (selectedCategory) {
      filtered = filtered.filter(note => note.category === selectedCategory);
    }
    
    setFilteredNotes(filtered);
  }, [searchQuery, selectedCategory]);

  const categories = [
    { id: 'daily', name: 'Daily Notes', icon: Calendar, color: 'bg-blue-500', count: 1 },
    { id: 'projects', name: 'Projects', icon: Target, color: 'bg-green-500', count: 1 },
    { id: 'areas', name: 'Areas', icon: FolderOpen, color: 'bg-purple-500', count: 1 },
    { id: 'resources', name: 'Resources', icon: BookOpen, color: 'bg-orange-500', count: 2 },
    { id: 'archive', name: 'Archive', icon: Archive, color: 'bg-gray-500', count: 0 },
  ];

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Brain className="w-8 h-8 text-blue-400" />
              <div>
                <h1 className="text-2xl font-bold">Second Brain</h1>
                <p className="text-sm text-gray-400">PARA-organized knowledge base</p>
              </div>
            </div>
            <div className="text-sm text-gray-400">
              {mockNotes.length} notes • Last updated: Feb 23, 2026
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-2xl">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search your knowledge base..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
                className={`p-4 rounded-lg border transition-all text-left ${
                  selectedCategory === cat.id
                    ? 'border-blue-500 bg-gray-800'
                    : 'border-gray-700 bg-gray-800/50 hover:bg-gray-800'
                }`}
              >
                <div className={`${cat.color} w-10 h-10 rounded-lg flex items-center justify-center mb-3`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-semibold text-sm">{cat.name}</h3>
                <p className="text-xs text-gray-400 mt-1">{cat.count} notes</p>
              </button>
            );
          })}
        </div>

        {/* Filter indicator */}
        {(searchQuery || selectedCategory) && (
          <div className="flex items-center space-x-2 mb-4">
            <span className="text-sm text-gray-400">
              Showing {filteredNotes.length} result{filteredNotes.length !== 1 ? 's' : ''}
            </span>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory(null); }}
              className="text-sm text-blue-400 hover:text-blue-300"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Notes Grid */}
        <div className="grid gap-4">
          {filteredNotes.map((note) => (
            <div
              key={note.id}
              className="bg-gray-800 border border-gray-700 rounded-lg p-5 hover:border-gray-600 transition-colors cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <FileText className="w-4 h-4 text-gray-400" />
                    <h3 className="font-semibold text-lg">{note.title}</h3>
                    <span className="text-xs px-2 py-1 bg-gray-700 rounded-full text-gray-300 capitalize">
                      {note.category}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm mb-3">{note.excerpt}</p>
                  {note.date && (
                    <div className="flex items-center text-xs text-gray-500">
                      <Calendar className="w-3 h-3 mr-1" />
                      {note.date}
                    </div>
                  )}
                </div>
                <ChevronRight className="w-5 h-5 text-gray-500" />
              </div>
            </div>
          ))}
        </div>

        {filteredNotes.length === 0 && (
          <div className="text-center py-12">
            <Brain className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-400">No notes found</h3>
            <p className="text-sm text-gray-500 mt-2">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </main>
  );
}
