'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  UserGroupIcon,
  ChartBarIcon,
  DocumentTextIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon
} from '@heroicons/react/24/outline';
import { useBlockchain } from '@/contexts/blockchain-context';

// Types
interface Proposal {
  id: string;
  title: string;
  description: string;
  proposer: string;
  proposerAvatar: string;
  status: 'Active' | 'Passed' | 'Rejected' | 'Executed';
  category: 'Platform' | 'Tokenomics' | 'Features' | 'Treasury';
  startTime: string;
  endTime: string;
  votesFor: number;
  votesAgainst: number;
  totalVotes: number;
  quorum: number;
  userVote?: 'For' | 'Against' | null;
  userVotingPower: number;
  executionDelay?: number;
  executedAt?: string;
}

interface GovernanceStats {
  totalProposals: number;
  activeProposals: number;
  totalVoters: number;
  participationRate: number;
  treasuryBalance: number;
  votingPower: number;
}

// Mock data
const governanceStats: GovernanceStats = {
  totalProposals: 24,
  activeProposals: 3,
  totalVoters: 1250,
  participationRate: 68.5,
  treasuryBalance: 125000,
  votingPower: 2500,
};

const proposals: Proposal[] = [
  {
    id: 'prop-001',
    title: 'Increase Creator Token Rewards by 25%',
    description: 'This proposal suggests increasing the creator token rewards for NFC scanning by 25% to incentivize more user engagement and platform growth.',
    proposer: 'Alex Rivera',
    proposerAvatar: '/api/placeholder/40/40',
    status: 'Active',
    category: 'Tokenomics',
    startTime: '2024-01-15T00:00:00Z',
    endTime: '2024-01-22T00:00:00Z',
    votesFor: 1250,
    votesAgainst: 320,
    totalVotes: 1570,
    quorum: 1000,
    userVote: null,
    userVotingPower: 250,
    executionDelay: 48,
  },
  {
    id: 'prop-002',
    title: 'Add New DeFi Staking Pool for MONARCH Token',
    description: 'Create a new staking pool specifically for MONARCH tokens with 30% APY to provide more earning opportunities for token holders.',
    proposer: 'Maya Chen',
    proposerAvatar: '/api/placeholder/40/40',
    status: 'Active',
    category: 'Features',
    startTime: '2024-01-18T00:00:00Z',
    endTime: '2024-01-25T00:00:00Z',
    votesFor: 890,
    votesAgainst: 450,
    totalVotes: 1340,
    quorum: 1000,
    userVote: 'For',
    userVotingPower: 250,
    executionDelay: 48,
  },
  {
    id: 'prop-003',
    title: 'Platform Fee Reduction to 2.5%',
    description: 'Reduce the platform fee from 5% to 2.5% to make the platform more competitive and attract more creators and users.',
    proposer: 'StreetWearDAO',
    proposerAvatar: '/api/placeholder/40/40',
    status: 'Passed',
    category: 'Platform',
    startTime: '2024-01-10T00:00:00Z',
    endTime: '2024-01-17T00:00:00Z',
    votesFor: 2100,
    votesAgainst: 800,
    totalVotes: 2900,
    quorum: 1000,
    userVote: 'For',
    userVotingPower: 250,
    executionDelay: 48,
    executedAt: '2024-01-19T00:00:00Z',
  },
  {
    id: 'prop-004',
    title: 'Treasury Fund Allocation for Marketing',
    description: 'Allocate 50,000 CREATOR tokens from the treasury for marketing initiatives to increase platform awareness and user acquisition.',
    proposer: 'CryptoCreator Team',
    proposerAvatar: '/api/placeholder/40/40',
    status: 'Rejected',
    category: 'Treasury',
    startTime: '2024-01-05T00:00:00Z',
    endTime: '2024-01-12T00:00:00Z',
    votesFor: 600,
    votesAgainst: 1200,
    totalVotes: 1800,
    quorum: 1000,
    userVote: 'Against',
    userVotingPower: 250,
  },
];

const categories = ['All', 'Platform', 'Tokenomics', 'Features', 'Treasury'];
const statuses = ['All', 'Active', 'Passed', 'Rejected', 'Executed'];

export default function Governance() {
  const { isConnected, address, tokenBalances } = useBlockchain();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [filteredProposals, setFilteredProposals] = useState<Proposal[]>(proposals);
  const [selectedProposal, setSelectedProposal] = useState<Proposal | null>(null);

  // Filter proposals
  useEffect(() => {
    let filtered = proposals.filter(proposal => {
      const matchesCategory = selectedCategory === 'All' || proposal.category === selectedCategory;
      const matchesStatus = selectedStatus === 'All' || proposal.status === selectedStatus;
      return matchesCategory && matchesStatus;
    });
    setFilteredProposals(filtered);
  }, [selectedCategory, selectedStatus]);

  const handleVote = async (proposalId: string, vote: 'For' | 'Against') => {
    if (!isConnected) return;
    
    try {
      // TODO: Implement actual voting logic
      console.log(`Voting ${vote} on proposal ${proposalId}`);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update local state
      setFilteredProposals(prev => prev.map(proposal => 
        proposal.id === proposalId 
          ? { 
              ...proposal, 
              userVote: vote,
              votesFor: vote === 'For' ? proposal.votesFor + proposal.userVotingPower : proposal.votesFor,
              votesAgainst: vote === 'Against' ? proposal.votesAgainst + proposal.userVotingPower : proposal.votesAgainst,
              totalVotes: proposal.totalVotes + proposal.userVotingPower
            }
          : proposal
      ));
    } catch (error) {
      console.error('Voting failed:', error);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-blue-100 text-blue-800';
      case 'Passed':
        return 'bg-green-100 text-green-800';
      case 'Rejected':
        return 'bg-red-100 text-red-800';
      case 'Executed':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Platform':
        return 'bg-blue-100 text-blue-800';
      case 'Tokenomics':
        return 'bg-green-100 text-green-800';
      case 'Features':
        return 'bg-purple-100 text-purple-800';
      case 'Treasury':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const calculateVotingPower = () => {
    // In a real implementation, this would calculate based on token holdings
    const creatorToken = tokenBalances.find(token => token.symbol === 'CREATOR');
    return creatorToken ? parseFloat(creatorToken.balanceFormatted) : 0;
  };

  if (!isConnected) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <UserGroupIcon className="h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Connect Your Wallet</h3>
          <p className="text-gray-600 text-center mb-6">
            Connect your wallet to participate in governance and vote on proposals
          </p>
          <Button>Connect Wallet</Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Governance Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Proposals</p>
                <p className="text-2xl font-bold text-gray-900">{governanceStats.totalProposals}</p>
              </div>
              <DocumentTextIcon className="h-8 w-8 text-blue-500" />
            </div>
            <div className="flex items-center mt-2">
              <span className="text-sm text-gray-600">{governanceStats.activeProposals} active</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Participation Rate</p>
                <p className="text-2xl font-bold text-gray-900">{governanceStats.participationRate}%</p>
              </div>
              <ChartBarIcon className="h-8 w-8 text-green-500" />
            </div>
            <div className="flex items-center mt-2">
              <ArrowTrendingUpIcon className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-sm text-green-600">+5.2%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Treasury Balance</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(governanceStats.treasuryBalance)}</p>
              </div>
              <UserGroupIcon className="h-8 w-8 text-purple-500" />
            </div>
            <div className="flex items-center mt-2">
              <span className="text-sm text-gray-600">{governanceStats.totalVoters} voters</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Your Voting Power</p>
                <p className="text-2xl font-bold text-gray-900">{calculateVotingPower().toFixed(0)}</p>
              </div>
              <CheckCircleIcon className="h-8 w-8 text-orange-500" />
            </div>
            <div className="flex items-center mt-2">
              <span className="text-sm text-gray-600">CREATOR tokens</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4">
        <div className="flex space-x-2">
          {categories.map(category => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
        <div className="flex space-x-2">
          {statuses.map(status => (
            <Button
              key={status}
              variant={selectedStatus === status ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedStatus(status)}
            >
              {status}
            </Button>
          ))}
        </div>
      </div>

      {/* Proposals List */}
      <div className="space-y-4">
        {filteredProposals.map((proposal) => (
          <Card key={proposal.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-lg font-semibold">{proposal.title}</h3>
                    <Badge className={getStatusColor(proposal.status)}>
                      {proposal.status}
                    </Badge>
                    <Badge variant="outline" className={getCategoryColor(proposal.category)}>
                      {proposal.category}
                    </Badge>
                  </div>
                  <p className="text-gray-600 mb-3">{proposal.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <UserGroupIcon className="h-4 w-4" />
                      <span>by {proposal.proposer}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <ClockIcon className="h-4 w-4" />
                      <span>Ends {formatDate(proposal.endTime)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Voting Progress */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span>Voting Progress</span>
                  <span>{proposal.totalVotes} votes</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <CheckCircleIcon className="h-4 w-4 text-green-500" />
                      <span className="text-sm">For</span>
                    </div>
                    <span className="text-sm font-medium">{proposal.votesFor}</span>
                  </div>
                  <Progress 
                    value={(proposal.votesFor / proposal.totalVotes) * 100} 
                    className="h-2"
                  />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <XCircleIcon className="h-4 w-4 text-red-500" />
                      <span className="text-sm">Against</span>
                    </div>
                    <span className="text-sm font-medium">{proposal.votesAgainst}</span>
                  </div>
                  <Progress 
                    value={(proposal.votesAgainst / proposal.totalVotes) * 100} 
                    className="h-2"
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Quorum: {proposal.quorum} votes</span>
                  <span>
                    {proposal.totalVotes >= proposal.quorum ? 'Quorum reached' : `Need ${proposal.quorum - proposal.totalVotes} more votes`}
                  </span>
                </div>
              </div>

              {/* Voting Actions */}
              {proposal.status === 'Active' && (
                <div className="flex items-center justify-between mt-4 pt-4 border-t">
                  <div className="text-sm text-gray-600">
                    Your voting power: {proposal.userVotingPower} tokens
                  </div>
                  <div className="flex space-x-2">
                    {proposal.userVote ? (
                      <Badge className="bg-green-100 text-green-800">
                        Voted {proposal.userVote}
                      </Badge>
                    ) : (
                      <>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleVote(proposal.id, 'Against')}
                          className="text-red-600 hover:text-red-700"
                        >
                          <XCircleIcon className="h-4 w-4 mr-1" />
                          Vote Against
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleVote(proposal.id, 'For')}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <CheckCircleIcon className="h-4 w-4 mr-1" />
                          Vote For
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* Execution Status */}
              {proposal.status === 'Passed' && proposal.executionDelay && (
                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">
                      {proposal.executedAt 
                        ? `Executed on ${formatDate(proposal.executedAt)}`
                        : `Will execute in ${proposal.executionDelay} hours`
                      }
                    </span>
                    {!proposal.executedAt && (
                      <Button size="sm" variant="outline">
                        Execute
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Create Proposal Button */}
      <div className="text-center">
        <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600">
          <DocumentTextIcon className="h-5 w-5 mr-2" />
          Create New Proposal
        </Button>
      </div>
    </div>
  );
}