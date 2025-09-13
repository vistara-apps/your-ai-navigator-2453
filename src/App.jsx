import React from 'react';
import { useAccount } from 'wagmi';
import { AppShell } from './components/AppShell';
import { LessonCard } from './components/LessonCard';
import { SimulationFrame } from './components/SimulationFrame';
import { ProgressTracker } from './components/ProgressTracker';
import { AgentChat } from './components/AgentChat';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './components/ui/Card';
import { Button } from './components/ui/Button';
import { Input } from './components/ui/Input';
import { Badge } from './components/ui/Badge';
import { usePaymentContext } from './hooks/usePaymentContext';
import { generateLessonContent, analyzeProject, auditWallet } from './services/openai';
import { getCryptoData, getTopCryptos } from './services/coinApi';
import { 
  GraduationCap, 
  Shield, 
  BarChart3, 
  Brain, 
  Search,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Star,
  Award,
  BookOpen,
  Target,
  Zap
} from 'lucide-react';

function App() {
  const { address, isConnected } = useAccount();
  const { createSession } = usePaymentContext();
  
  // State management
  const [activeTab, setActiveTab] = React.useState('learn');
  const [lessons, setLessons] = React.useState([]);
  const [cryptoData, setCryptoData] = React.useState([]);
  const [projectSearchQuery, setProjectSearchQuery] = React.useState('');
  const [projectAnalysis, setProjectAnalysis] = React.useState(null);
  const [walletAudit, setWalletAudit] = React.useState(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [premiumFeatureAccess, setPremiumFeatureAccess] = React.useState(false);
  const [portfolioBalance, setPortfolioBalance] = React.useState(10000);
  const [portfolioHoldings, setPortfolioHoldings] = React.useState([]);

  // User progress state
  const [userProgress, setUserProgress] = React.useState({
    level: 1,
    experience: 150,
    experienceToNext: 300,
    totalLessons: 20,
    completedLessons: 5,
    badges: ['First Lesson', 'Quick Learner'],
    streak: 3
  });

  // Load initial data
  React.useEffect(() => {
    loadInitialLessons();
    loadCryptoData();
  }, []);

  const loadInitialLessons = async () => {
    const basicLessons = [
      {
        id: 1,
        title: 'What is Cryptocurrency?',
        description: 'Learn the fundamentals of digital currencies and blockchain technology',
        difficulty: 'beginner',
        duration: '5 min',
        points: 100,
        progress: 0,
        topics: ['blockchain', 'digital currency', 'decentralization']
      },
      {
        id: 2,
        title: 'Understanding Bitcoin',
        description: 'Deep dive into the first and most popular cryptocurrency',
        difficulty: 'beginner',
        duration: '8 min',
        points: 150,
        progress: 100,
        topics: ['bitcoin', 'mining', 'transactions']
      },
      {
        id: 3,
        title: 'DeFi Fundamentals',
        description: 'Explore decentralized finance and its key concepts',
        difficulty: 'intermediate',
        duration: '12 min',
        points: 200,
        progress: 0,
        topics: ['defi', 'yield farming', 'liquidity pools']
      },
      {
        id: 4,
        title: 'Risk Management',
        description: 'Learn how to protect your investments and minimize losses',
        difficulty: 'intermediate',
        duration: '10 min',
        points: 180,
        progress: 50,
        topics: ['risk', 'portfolio', 'diversification']
      }
    ];
    setLessons(basicLessons);
  };

  const loadCryptoData = async () => {
    try {
      const topCryptos = await getTopCryptos(8);
      setCryptoData(topCryptos);
    } catch (error) {
      console.error('Failed to load crypto data:', error);
      // Fallback data
      setCryptoData([
        {
          id: 'bitcoin',
          name: 'Bitcoin',
          symbol: 'btc',
          price: 43000,
          priceChange24h: 2.5,
          marketCap: 850000000000,
          image: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png'
        },
        {
          id: 'ethereum',
          name: 'Ethereum',
          symbol: 'eth',
          price: 2600,
          priceChange24h: -1.2,
          marketCap: 310000000000,
          image: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png'
        }
      ]);
    }
  };

  const handleLessonClick = async (lesson) => {
    if (lesson.progress === 100) return; // Already completed
    
    setIsLoading(true);
    try {
      const content = await generateLessonContent(lesson.title, lesson.difficulty);
      // Simulate lesson completion
      setTimeout(() => {
        setLessons(prev => 
          prev.map(l => 
            l.id === lesson.id 
              ? { ...l, progress: 100 }
              : l
          )
        );
        
        // Update user progress
        setUserProgress(prev => ({
          ...prev,
          experience: prev.experience + lesson.points,
          completedLessons: prev.completedLessons + 1,
        }));
        
        setIsLoading(false);
      }, 2000);
    } catch (error) {
      console.error('Failed to load lesson:', error);
      setIsLoading(false);
    }
  };

  const handleProjectAnalysis = async () => {
    if (!projectSearchQuery.trim()) return;
    
    setIsLoading(true);
    try {
      const projectData = await getCryptoData(projectSearchQuery.toLowerCase());
      const analysis = await analyzeProject(projectData);
      setProjectAnalysis({ ...analysis, project: projectData });
    } catch (error) {
      console.error('Project analysis failed:', error);
      setProjectAnalysis({
        riskScore: 50,
        riskFactors: ['Project not found or limited data available'],
        strengths: ['Active search indicates community interest'],
        recommendation: 'HOLD',
        summary: 'Unable to complete analysis. Please verify project name and try again.',
        project: { name: projectSearchQuery, symbol: 'N/A' }
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleWalletAudit = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    setIsLoading(true);
    try {
      // Simulate wallet analysis
      const mockWalletData = {
        address,
        transactionCount: 25,
        lastActivity: new Date().toISOString(),
        tokens: portfolioHoldings
      };
      
      const audit = await auditWallet(mockWalletData);
      setWalletAudit(audit);
    } catch (error) {
      console.error('Wallet audit failed:', error);
      setWalletAudit({
        securityScore: 75,
        vulnerabilities: ['Limited transaction history analysis'],
        recommendations: ['Enable additional security features', 'Regular security reviews'],
        summary: 'Basic security analysis completed. Connect wallet for detailed audit.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleTrade = (tradeData) => {
    const { crypto, amount, type, price } = tradeData;
    const shares = amount / price;
    
    if (type === 'buy' && amount <= portfolioBalance) {
      setPortfolioBalance(prev => prev - amount);
      setPortfolioHoldings(prev => {
        const existing = prev.find(h => h.symbol === crypto.symbol);
        if (existing) {
          return prev.map(h => 
            h.symbol === crypto.symbol 
              ? { ...h, amount: h.amount + shares, value: h.value + amount }
              : h
          );
        } else {
          return [...prev, {
            symbol: crypto.symbol,
            name: crypto.name,
            amount: shares,
            value: amount,
            buyPrice: price
          }];
        }
      });
    }
  };

  const handlePremiumUpgrade = async () => {
    try {
      await createSession();
      setPremiumFeatureAccess(true);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'learn':
        return (
          <div className="space-y-8">
            {/* Hero Section */}
            <div className="text-center py-12 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Master Crypto with AI
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Learn cryptocurrency fundamentals through AI-powered lessons designed for beginners
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Badge variant="outline" className="px-4 py-2">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Interactive Lessons
                </Badge>
                <Badge variant="outline" className="px-4 py-2">
                  <Brain className="h-4 w-4 mr-2" />
                  AI-Powered
                </Badge>
                <Badge variant="outline" className="px-4 py-2">
                  <Award className="h-4 w-4 mr-2" />
                  Gamified Learning
                </Badge>
              </div>
            </div>

            {/* Progress Overview */}
            <div className="grid md:grid-cols-2 gap-6">
              <ProgressTracker 
                userProgress={userProgress}
                variant="linear"
              />
              <AgentChat 
                variant="compact"
                title="AI Learning Assistant"
              />
            </div>

            {/* Lessons Grid */}
            <div>
              <h2 className="text-2xl font-semibold mb-6">Your Learning Path</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {lessons.map((lesson) => (
                  <LessonCard
                    key={lesson.id}
                    lesson={lesson}
                    variant={lesson.progress === 100 ? 'completed' : 'preview'}
                    onClick={() => handleLessonClick(lesson)}
                  />
                ))}
              </div>
            </div>
          </div>
        );

      case 'practice':
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Practice Trading</h2>
              <p className="text-muted-foreground mb-8">
                Build confidence with risk-free simulated trading
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <SimulationFrame
                  variant="interactive"
                  balance={portfolioBalance}
                  cryptoData={cryptoData}
                  onTrade={handleTrade}
                />
              </div>
              
              <div className="space-y-6">
                <ProgressTracker 
                  variant="circular"
                  userProgress={userProgress}
                />
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Portfolio Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span>Cash Balance:</span>
                        <span className="font-semibold">
                          ${portfolioBalance.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Holdings:</span>
                        <span className="font-semibold">
                          {portfolioHoldings.length} assets
                        </span>
                      </div>
                      <div className="pt-2 border-t">
                        <div className="text-sm text-muted-foreground mb-2">Recent Holdings:</div>
                        {portfolioHoldings.slice(0, 3).map((holding, i) => (
                          <div key={i} className="flex justify-between text-sm">
                            <span>{holding.symbol.toUpperCase()}</span>
                            <span>${holding.value.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        );

      case 'analyze':
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">AI Project Analysis</h2>
              <p className="text-muted-foreground mb-8">
                Get AI-powered insights into crypto projects and their risks
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5" />
                  Analyze a Crypto Project
                </CardTitle>
                <CardDescription>
                  Enter a cryptocurrency name or symbol to get detailed AI analysis
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    value={projectSearchQuery}
                    onChange={(e) => setProjectSearchQuery(e.target.value)}
                    placeholder="e.g., bitcoin, ethereum, chainlink"
                    onKeyPress={(e) => e.key === 'Enter' && handleProjectAnalysis()}
                  />
                  <Button 
                    onClick={handleProjectAnalysis}
                    disabled={isLoading || !projectSearchQuery.trim()}
                  >
                    {isLoading ? 'Analyzing...' : 'Analyze'}
                  </Button>
                </div>

                {!premiumFeatureAccess && (
                  <div className="p-4 border rounded-lg bg-accent/5 border-accent/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="h-4 w-4 text-accent" />
                      <span className="font-medium">Premium Feature</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      Unlock detailed AI project analysis with risk scoring and recommendations.
                    </p>
                    <Button size="sm" onClick={handlePremiumUpgrade}>
                      Upgrade for $0.001
                    </Button>
                  </div>
                )}

                {projectAnalysis && (
                  <div className="space-y-4 p-4 border rounded-lg">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-lg">
                        {projectAnalysis.project.name} Analysis
                      </h4>
                      <Badge 
                        variant={
                          projectAnalysis.recommendation === 'STRONG_BUY' ? 'success' :
                          projectAnalysis.recommendation === 'BUY' ? 'success' :
                          projectAnalysis.recommendation === 'HOLD' ? 'warning' :
                          'destructive'
                        }
                      >
                        {projectAnalysis.recommendation}
                      </Badge>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-medium mb-2 flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4 text-yellow-500" />
                          Risk Score: {projectAnalysis.riskScore}/100
                        </h5>
                        <div className="space-y-1">
                          {projectAnalysis.riskFactors.map((risk, i) => (
                            <div key={i} className="text-sm text-red-600">• {risk}</div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h5 className="font-medium mb-2 flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          Strengths
                        </h5>
                        <div className="space-y-1">
                          {projectAnalysis.strengths.map((strength, i) => (
                            <div key={i} className="text-sm text-green-600">• {strength}</div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <h5 className="font-medium mb-2">Summary</h5>
                      <p className="text-sm text-muted-foreground">
                        {projectAnalysis.summary}
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        );

      case 'audit':
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Wallet Security Audit</h2>
              <p className="text-muted-foreground mb-8">
                Get AI-powered security analysis of your crypto wallet
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  ExplainMyWallet Security Audit
                </CardTitle>
                <CardDescription>
                  Connect your wallet for a comprehensive security analysis
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {!isConnected ? (
                  <div className="text-center py-8">
                    <Shield className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground mb-4">
                      Connect your wallet to begin security audit
                    </p>
                    <p className="text-xs text-muted-foreground">
                      We only request read-only access to analyze your wallet security
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <div className="font-medium">Connected Wallet</div>
                        <div className="text-sm text-muted-foreground">
                          {address?.slice(0, 6)}...{address?.slice(-4)}
                        </div>
                      </div>
                      <Button onClick={handleWalletAudit} disabled={isLoading}>
                        {isLoading ? 'Analyzing...' : 'Start Audit'}
                      </Button>
                    </div>

                    {walletAudit && (
                      <div className="space-y-4 p-4 border rounded-lg">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-lg">Security Analysis</h4>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Security Score:</span>
                            <Badge 
                              variant={
                                walletAudit.securityScore >= 80 ? 'success' :
                                walletAudit.securityScore >= 60 ? 'warning' :
                                'destructive'
                              }
                            >
                              {walletAudit.securityScore}/100
                            </Badge>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <h5 className="font-medium mb-2 flex items-center gap-2">
                              <AlertTriangle className="h-4 w-4 text-yellow-500" />
                              Vulnerabilities
                            </h5>
                            <div className="space-y-1">
                              {walletAudit.vulnerabilities.map((vuln, i) => (
                                <div key={i} className="text-sm text-yellow-600">• {vuln}</div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h5 className="font-medium mb-2 flex items-center gap-2">
                              <Target className="h-4 w-4 text-blue-500" />
                              Recommendations
                            </h5>
                            <div className="space-y-1">
                              {walletAudit.recommendations.map((rec, i) => (
                                <div key={i} className="text-sm text-blue-600">• {rec}</div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="pt-4 border-t">
                          <h5 className="font-medium mb-2">Summary</h5>
                          <p className="text-sm text-muted-foreground">
                            {walletAudit.summary}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <AppShell variant="default">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 p-1 bg-muted rounded-lg">
          {[
            { id: 'learn', label: 'Learn', icon: GraduationCap },
            { id: 'practice', label: 'Practice', icon: BarChart3 },
            { id: 'analyze', label: 'Analyze', icon: Brain },
            { id: 'audit', label: 'Audit', icon: Shield },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-surface text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {renderTabContent()}
      </div>
    </AppShell>
  );
}

export default App;