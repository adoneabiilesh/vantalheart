'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  ChevronUpIcon, 
  ChevronDownIcon, 
  MagnifyingGlassIcon,
  StarIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

// Competitor data interface
interface Competitor {
  id: string;
  name: string;
  category: 'Fashion NFT' | 'DeFi Platform' | 'Creator Economy' | 'Wear-to-Earn';
  offering: string;
  strengths: string[];
  weaknesses: string[];
  differentiation: string;
  marketCap?: string;
  users?: string;
  launchYear: number;
  blockchain: string;
  isCryptoCreator: boolean;
}

// Sample competitor data
const competitors: Competitor[] = [
  {
    id: 'crypto-creator',
    name: 'CryptoCreator (VantelHeart)',
    category: 'Wear-to-Earn',
    offering: 'Fashion-native DeFi protocol with NFC integration',
    strengths: ['NFC wear-to-earn', 'Polygon zkEVM integration', 'Creator tokenization', 'Physical-digital bridge'],
    weaknesses: ['New platform', 'Limited initial user base'],
    differentiation: 'First fashion-native protocol with NFC scanning rewards',
    marketCap: 'TBD',
    users: 'Growing',
    launchYear: 2024,
    blockchain: 'Polygon zkEVM',
    isCryptoCreator: true
  },
  {
    id: 'rtfkt',
    name: 'RTFKT',
    category: 'Fashion NFT',
    offering: 'Digital sneakers and fashion collectibles',
    strengths: ['Nike acquisition', 'Strong brand', 'High-quality 3D assets', 'Community engagement'],
    weaknesses: ['Limited DeFi features', 'High entry barriers', 'No physical integration'],
    differentiation: 'Premium digital fashion with AR/VR integration',
    marketCap: '$1.2B',
    users: '500K+',
    launchYear: 2020,
    blockchain: 'Ethereum',
    isCryptoCreator: false
  },
  {
    id: 'dressx',
    name: 'DressX',
    category: 'Fashion NFT',
    offering: 'Digital fashion marketplace and AR try-on',
    strengths: ['AR technology', 'Fashion partnerships', 'User-friendly interface', 'Sustainability focus'],
    weaknesses: ['No DeFi integration', 'Limited creator monetization', 'High gas fees'],
    differentiation: 'AR try-on technology and sustainable fashion',
    marketCap: '$50M',
    users: '200K+',
    launchYear: 2020,
    blockchain: 'Ethereum',
    isCryptoCreator: false
  },
  {
    id: 'stepn',
    name: 'STEPN',
    category: 'Wear-to-Earn',
    offering: 'Move-to-earn with NFT sneakers',
    strengths: ['Proven model', 'Large user base', 'Token utility', 'Gamification'],
    weaknesses: ['Limited to fitness', 'No fashion focus', 'Token volatility'],
    differentiation: 'Fitness-focused move-to-earn with NFT sneakers',
    marketCap: '$2.1B',
    users: '2M+',
    launchYear: 2021,
    blockchain: 'Solana',
    isCryptoCreator: false
  },
  {
    id: 'creator-token',
    name: 'Creator Token Platforms',
    category: 'Creator Economy',
    offering: 'Tokenization of creator communities',
    strengths: ['Creator monetization', 'Community building', 'Fan engagement'],
    weaknesses: ['No physical integration', 'Limited DeFi features', 'Complex onboarding'],
    differentiation: 'Creator community tokenization without fashion focus',
    marketCap: 'Varies',
    users: 'Varies',
    launchYear: 2021,
    blockchain: 'Multiple',
    isCryptoCreator: false
  },
  {
    id: 'opensea',
    name: 'OpenSea',
    category: 'Fashion NFT',
    offering: 'General NFT marketplace including fashion',
    strengths: ['Market leader', 'Large volume', 'Wide selection', 'Established ecosystem'],
    weaknesses: ['High fees', 'No DeFi features', 'Generic platform', 'No physical integration'],
    differentiation: 'Largest NFT marketplace with broad category coverage',
    marketCap: '$13.3B',
    users: '2M+',
    launchYear: 2017,
    blockchain: 'Ethereum',
    isCryptoCreator: false
  }
];

// Table column definitions
const columns = [
  {
    key: 'name',
    label: 'Platform',
    sortable: true,
    render: (competitor: Competitor) => (
      <div className="flex items-center space-x-2">
        {competitor.isCryptoCreator && (
          <StarIcon className="h-4 w-4 text-yellow-500" />
        )}
        <span className={`font-medium ${competitor.isCryptoCreator ? 'text-blue-600' : ''}`}>
          {competitor.name}
        </span>
      </div>
    )
  },
  {
    key: 'category',
    label: 'Category',
    sortable: true,
    render: (competitor: Competitor) => (
      <Badge variant={competitor.isCryptoCreator ? 'default' : 'secondary'}>
        {competitor.category}
      </Badge>
    )
  },
  {
    key: 'offering',
    label: 'Core Offering',
    sortable: false,
    render: (competitor: Competitor) => (
      <div className="max-w-xs">
        <p className="text-sm text-gray-700">{competitor.offering}</p>
      </div>
    )
  },
  {
    key: 'strengths',
    label: 'Strengths',
    sortable: false,
    render: (competitor: Competitor) => (
      <div className="space-y-1">
        {competitor.strengths.slice(0, 2).map((strength, index) => (
          <div key={index} className="flex items-center space-x-1">
            <CheckCircleIcon className="h-3 w-3 text-green-500 flex-shrink-0" />
            <span className="text-xs text-gray-600">{strength}</span>
          </div>
        ))}
        {competitor.strengths.length > 2 && (
          <span className="text-xs text-gray-400">+{competitor.strengths.length - 2} more</span>
        )}
      </div>
    )
  },
  {
    key: 'weaknesses',
    label: 'Weaknesses',
    sortable: false,
    render: (competitor: Competitor) => (
      <div className="space-y-1">
        {competitor.weaknesses.slice(0, 2).map((weakness, index) => (
          <div key={index} className="flex items-center space-x-1">
            <ExclamationTriangleIcon className="h-3 w-3 text-red-500 flex-shrink-0" />
            <span className="text-xs text-gray-600">{weakness}</span>
          </div>
        ))}
        {competitor.weaknesses.length > 2 && (
          <span className="text-xs text-gray-400">+{competitor.weaknesses.length - 2} more</span>
        )}
      </div>
    )
  },
  {
    key: 'marketCap',
    label: 'Market Cap',
    sortable: true,
    render: (competitor: Competitor) => (
      <span className="text-sm font-medium">{competitor.marketCap || 'N/A'}</span>
    )
  },
  {
    key: 'blockchain',
    label: 'Blockchain',
    sortable: true,
    render: (competitor: Competitor) => (
      <Badge variant="outline">{competitor.blockchain}</Badge>
    )
  }
];

export default function CompetitorAnalysis() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [sortKey, setSortKey] = useState<string>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  // Filter and sort data
  const filteredData = useMemo(() => {
    let filtered = competitors.filter(competitor => {
      const matchesSearch = competitor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          competitor.offering.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || competitor.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });

    // Sort data
    filtered.sort((a, b) => {
      let aValue = a[sortKey as keyof Competitor];
      let bValue = b[sortKey as keyof Competitor];

      // Handle undefined values
      if (aValue === undefined && bValue === undefined) return 0;
      if (aValue === undefined) return sortDirection === 'asc' ? 1 : -1;
      if (bValue === undefined) return sortDirection === 'asc' ? -1 : 1;

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [searchTerm, categoryFilter, sortKey, sortDirection]);

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  const categories = ['all', ...Array.from(new Set(competitors.map(c => c.category)))];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <StarIcon className="h-6 w-6 text-yellow-500" />
            <span>Competitive Landscape Analysis</span>
          </CardTitle>
          <CardDescription>
            Comprehensive analysis of fashion NFT and DeFi platforms in the creator economy space
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search platforms..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  {columns.map(column => (
                    <th
                      key={column.key}
                      className={`text-left py-3 px-4 font-medium text-gray-700 ${
                        column.sortable ? 'cursor-pointer hover:bg-gray-50' : ''
                      }`}
                      onClick={() => column.sortable && handleSort(column.key)}
                    >
                      <div className="flex items-center space-x-1">
                        <span>{column.label}</span>
                        {column.sortable && (
                          <div className="flex flex-col">
                            <ChevronUpIcon 
                              className={`h-3 w-3 ${
                                sortKey === column.key && sortDirection === 'asc' 
                                  ? 'text-blue-600' 
                                  : 'text-gray-400'
                              }`} 
                            />
                            <ChevronDownIcon 
                              className={`h-3 w-3 -mt-1 ${
                                sortKey === column.key && sortDirection === 'desc' 
                                  ? 'text-blue-600' 
                                  : 'text-gray-400'
                              }`} 
                            />
                          </div>
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredData.map((competitor) => (
                  <tr key={competitor.id} className="border-b hover:bg-gray-50">
                    {columns.map(column => (
                      <td key={column.key} className="py-4 px-4">
                        {column.render(competitor)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* CryptoCreator Advantages */}
          <div className="mt-8 p-6 bg-blue-50 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">
              CryptoCreator's Unique Advantages
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-medium text-blue-800">Technical Innovation</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• First fashion-native DeFi protocol</li>
                  <li>• NFC wear-to-earn integration</li>
                  <li>• Polygon zkEVM for low-cost transactions</li>
                  <li>• Physical-digital asset bridging</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-blue-800">Market Position</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Creator tokenization with utility</li>
                  <li>• Sustainable fashion focus</li>
                  <li>• Community-driven governance</li>
                  <li>• Cross-platform compatibility</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
