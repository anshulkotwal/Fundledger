import React, { useState, useEffect } from 'react';
import { Plus, Wallet, Search, Calendar, Target, Users, TrendingUp, Shield, Globe, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const FundledgerPlatform = () => {
  const [currentView, setCurrentView] = useState('home');
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [campaigns, setCampaigns] = useState([
    {
      id: 1,
      title: "Pollution",
      description: "Pollution is the introduction of harmful materials into the environment. These harmful materials are called pollutants. Pollutants can be natural, such as volcanic ash.",
      targetAmount: "100.0 ETH",
      raisedAmount: "0.0 ETH",
      deadline: "2025-12-31",
      category: "Environment",
      image: "https://images.unsplash.com/photo-1569163139394-de4e4f43e4e3?w=400&h=250&fit=crop",
      progress: 0,
      backers: 0
    },
    {
      id: 2,
      title: "Clean Water Initiative",
      description: "Providing clean and safe drinking water to remote communities through innovative filtration systems.",
      targetAmount: "75.0 ETH",
      raisedAmount: "25.3 ETH",
      deadline: "2025-11-15",
      category: "Social Impact",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop",
      progress: 33.7,
      backers: 42
    },
    {
      id: 3,
      title: "Renewable Energy Hub",
      description: "Building sustainable solar power stations in developing regions to combat climate change.",
      targetAmount: "200.0 ETH",
      raisedAmount: "145.8 ETH",
      deadline: "2025-10-30",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=250&fit=crop",
      progress: 72.9,
      backers: 128
    }
  ]);

  const [newCampaign, setNewCampaign] = useState({
    title: '',
    description: '',
    targetAmount: '',
    deadline: '',
    category: 'Environment'
  });

  const connectWallet = async () => {
    // Simulate wallet connection
    setTimeout(() => {
      setWalletConnected(true);
      setWalletAddress('0x5FbDB...80a63');
    }, 1000);
  };

  const createCampaign = () => {
    if (newCampaign.title && newCampaign.description && newCampaign.targetAmount && newCampaign.deadline) {
      const campaign = {
        id: campaigns.length + 1,
        ...newCampaign,
        targetAmount: `${newCampaign.targetAmount} ETH`,
        raisedAmount: "0.0 ETH",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=250&fit=crop",
        progress: 0,
        backers: 0
      };
      setCampaigns([...campaigns, campaign]);
      setNewCampaign({ title: '', description: '', targetAmount: '', deadline: '', category: 'Environment' });
      setShowCreateForm(false);
      setCurrentView('campaigns');
    }
  };

  const HomePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Hero Section */}
      <div className="flex items-center justify-center min-h-screen px-6">
        <div className="flex flex-col lg:flex-row items-center max-w-7xl mx-auto gap-12">
          <div className="flex-1 text-center lg:text-left">
            <div className="mb-8">
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
                Welcome to....
              </h1>
              <h2 className="text-4xl lg:text-6xl font-bold mb-8 text-white">
                Fundledger Platform
              </h2>
              <p className="text-xl lg:text-2xl text-gray-300 mb-8 leading-relaxed">
                Join Fundledger and create campaigns to raise funds for causes that matter to you. 
                Secure, transparent and effective.
              </p>
              <button 
                onClick={() => setCurrentView('about')}
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl"
              >
                Learn more
                <TrendingUp className="ml-2 h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="flex-1 max-w-md">
            {showCreateForm ? (
              <CreateCampaignForm />
            ) : (
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20">
                <h3 className="text-2xl font-bold mb-6 text-center text-white">Create Campaign</h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Title</label>
                    <input 
                      type="text" 
                      placeholder="Campaign title"
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                      value={newCampaign.title}
                      onChange={(e) => setNewCampaign({...newCampaign, title: e.target.value})}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                    <textarea 
                      placeholder="Describe your campaign"
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400 h-24 resize-none"
                      value={newCampaign.description}
                      onChange={(e) => setNewCampaign({...newCampaign, description: e.target.value})}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Target Amount</label>
                    <input 
                      type="number" 
                      placeholder="Amount in ETH"
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                      value={newCampaign.targetAmount}
                      onChange={(e) => setNewCampaign({...newCampaign, targetAmount: e.target.value})}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Deadline</label>
                    <input 
                      type="date"
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                      value={newCampaign.deadline}
                      onChange={(e) => setNewCampaign({...newCampaign, deadline: e.target.value})}
                    />
                  </div>
                  
                  <button 
                    onClick={createCampaign}
                    className="w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    Create Campaign
                  </button>
                </div>
                
                <p className="text-center text-gray-400 text-sm mt-6">
                  Create your Campaign for raise funds
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const CampaignsPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            All Listed Campaigns
          </h1>
          <button 
            onClick={() => setShowCreateForm(true)}
            className="flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
          >
            <Plus className="mr-2 h-5 w-5" />
            New Campaign
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaigns.map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}
        </div>
      </div>
    </div>
  );

  const CampaignCard = ({ campaign }) => {
    const [showDonationModal, setShowDonationModal] = useState(false);
    const [donationAmount, setDonationAmount] = useState('');

    const handleDonate = () => {
      if (donationAmount && walletConnected) {
        // Simulate donation
        alert(`Donating ${donationAmount} ETH to ${campaign.title}`);
        setShowDonationModal(false);
        setDonationAmount('');
      }
    };

    return (
      <>
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl overflow-hidden shadow-2xl border border-white/20 hover:border-blue-500/50 transition-all duration-300 transform hover:scale-105">
          <div className="relative">
            <img 
              src={campaign.image} 
              alt={campaign.title}
              className="w-full h-48 object-cover"
            />
            <div className="absolute top-4 left-4">
              <span className="bg-blue-600/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
                {campaign.category}
              </span>
            </div>
          </div>
          
          <div className="p-6">
            <h3 className="text-xl font-bold mb-3 text-white">{campaign.title}</h3>
            <p className="text-gray-300 text-sm mb-4 line-clamp-3">{campaign.description}</p>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Progress</span>
                <span className="text-white font-medium">{campaign.progress.toFixed(1)}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(campaign.progress, 100)}%` }}
                ></div>
              </div>
              
              <div className="flex justify-between items-center text-sm">
                <div>
                  <span className="text-gray-400">Raised: </span>
                  <span className="text-green-400 font-medium">{campaign.raisedAmount}</span>
                </div>
                <div>
                  <span className="text-gray-400">Target: </span>
                  <span className="text-white font-medium">{campaign.targetAmount}</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center text-gray-400">
                  <Users className="h-4 w-4 mr-1" />
                  <span>{campaign.backers} backers</span>
                </div>
                <div className="flex items-center text-gray-400">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>{new Date(campaign.deadline).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => setShowDonationModal(true)}
              className="w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105"
            >
              Donate Now
            </button>
          </div>
        </div>

        {/* Donation Modal */}
        {showDonationModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-gray-900 rounded-3xl p-6 max-w-md w-full border border-gray-700">
              <h3 className="text-xl font-bold mb-4 text-white">{campaign.title}</h3>
              <p className="text-gray-400 text-sm mb-6">{campaign.description}</p>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-400 mb-2">Donation Amount (ETH)</label>
                <input 
                  type="number"
                  placeholder="Enter amount"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 text-white"
                  value={donationAmount}
                  onChange={(e) => setDonationAmount(e.target.value)}
                />
              </div>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setShowDonationModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-600 text-gray-400 rounded-xl hover:bg-gray-800 transition-colors"
                >
                  Close
                </button>
                <button 
                  onClick={handleDonate}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-xl hover:from-green-600 hover:to-blue-700 transition-all"
                >
                  Donate
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  };

  const AboutPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          About Fundledger
        </h1>
        
        <div className="space-y-6 text-gray-300">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <h2 className="text-2xl font-bold mb-4 text-white flex items-center">
              <Shield className="mr-3 h-6 w-6 text-blue-400" />
              Secure & Transparent
            </h2>
            <p className="text-lg leading-relaxed">
              Fundledger is a revolutionary blockchain-based crowdfunding platform that ensures complete transparency and security for all transactions. Built on Ethereum, every donation is recorded immutably on the blockchain.
            </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <h2 className="text-2xl font-bold mb-4 text-white flex items-center">
              <Globe className="mr-3 h-6 w-6 text-green-400" />
              Global Impact
            </h2>
            <p className="text-lg leading-relaxed">
              Our platform enables creators worldwide to raise funds for causes that matter most - from environmental protection to social impact initiatives. Join thousands of backers supporting meaningful projects.
            </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <h2 className="text-2xl font-bold mb-4 text-white flex items-center">
              <TrendingUp className="mr-3 h-6 w-6 text-purple-400" />
              Smart Contracts
            </h2>
            <p className="text-lg leading-relaxed">
              All campaigns are powered by smart contracts that automatically handle fund distribution, ensuring donors' money reaches the intended recipients only when campaign goals are met.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const CreateCampaignForm = () => (
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20">
      <h3 className="text-2xl font-bold mb-6 text-center text-white">Create New Campaign</h3>
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Title</label>
          <input 
            type="text" 
            placeholder="Campaign title"
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
            value={newCampaign.title}
            onChange={(e) => setNewCampaign({...newCampaign, title: e.target.value})}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
          <textarea 
            placeholder="Describe your campaign"
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400 h-32 resize-none"
            value={newCampaign.description}
            onChange={(e) => setNewCampaign({...newCampaign, description: e.target.value})}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
          <select 
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl focus:ring-2 focus:ring-blue-500 text-white"
            value={newCampaign.category}
            onChange={(e) => setNewCampaign({...newCampaign, category: e.target.value})}
          >
            <option value="Environment">Environment</option>
            <option value="Technology">Technology</option>
            <option value="Social Impact">Social Impact</option>
            <option value="Education">Education</option>
            <option value="Healthcare">Healthcare</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Target Amount (ETH)</label>
          <input 
            type="number" 
            placeholder="Amount in ETH"
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
            value={newCampaign.targetAmount}
            onChange={(e) => setNewCampaign({...newCampaign, targetAmount: e.target.value})}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Deadline</label>
          <input 
            type="date"
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl focus:ring-2 focus:ring-blue-500 text-white"
            value={newCampaign.deadline}
            onChange={(e) => setNewCampaign({...newCampaign, deadline: e.target.value})}
          />
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={() => setShowCreateForm(false)}
            className="flex-1 px-4 py-3 border border-gray-600 text-gray-400 rounded-xl hover:bg-gray-800 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={createCampaign}
            className="flex-1 bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-3 rounded-xl transition-all duration-300"
          >
            Create Campaign
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      {/* Navigation Header */}
      <nav className="fixed top-0 w-full bg-black/20 backdrop-blur-lg border-b border-white/10 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-8">
              <div 
                onClick={() => setCurrentView('home')}
                className="flex items-center cursor-pointer group"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mr-3 flex items-center justify-center">
                  <div className="grid grid-cols-2 gap-0.5">
                    <div className="w-1.5 h-1.5 bg-white rounded-sm"></div>
                    <div className="w-1.5 h-1.5 bg-white/60 rounded-sm"></div>
                    <div className="w-1.5 h-1.5 bg-white/60 rounded-sm"></div>
                    <div className="w-1.5 h-1.5 bg-white rounded-sm"></div>
                  </div>
                </div>
                <span className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                  FUNDLEDGER
                </span>
              </div>
              
              <div className="hidden md:flex space-x-6">
                <button 
                  onClick={() => setCurrentView('about')}
                  className="text-gray-300 hover:text-white transition-colors font-medium"
                >
                  White Paper
                </button>
                <button 
                  onClick={() => setCurrentView('campaigns')}
                  className="text-gray-300 hover:text-white transition-colors font-medium"
                >
                  Projects
                </button>
                <button className="text-gray-300 hover:text-white transition-colors font-medium">
                  Donation
                </button>
                <button className="text-gray-300 hover:text-white transition-colors font-medium">
                  Members
                </button>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {!walletConnected ? (
                <button 
                  onClick={connectWallet}
                  className="flex items-center px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105"
                >
                  <Wallet className="mr-2 h-4 w-4" />
                  Connect Wallet
                </button>
              ) : (
                <div className="flex items-center space-x-3">
                  <div className="flex items-center px-4 py-2 bg-green-600/20 border border-green-500/30 rounded-full">
                    <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                    <span className="text-green-400 text-sm font-medium">{walletAddress}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-20">
        {currentView === 'home' && <HomePage />}
        {currentView === 'campaigns' && <CampaignsPage />}
        {currentView === 'about' && <AboutPage />}
      </div>

      {/* Create Campaign Modal */}
      {showCreateForm && currentView !== 'home' && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="max-w-md w-full">
            <CreateCampaignForm />
          </div>
        </div>
      )}
    </div>
  );
};

export default FundledgerPlatform;