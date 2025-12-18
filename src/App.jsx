import { useState } from 'react';
import Sidebar from './components/Sidebar';
import ProfileCard from './components/ProfileCard';
import ChatRoom from './components/ChatRoom';
import Lobby from './components/Lobby';
import Login from './components/Login';
import Register from './components/Register';
import Settings from './components/Settings';
import EditProfile from './components/EditProfile';
import RevealLikes from './components/RevealLikes';
import PremiumPackages from './components/PremiumPackages';
import PaymentPage from './components/PaymentPage';
import PersonalityQuiz from './components/PersonalityQuiz';
import MiniGame from './components/MiniGame';

function App() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [activeView, setActiveView] = useState('match'); // 'match', 'messages', 'lobby', 'settings', 'editProfile', 'premium', 'payment', 'quiz', 'minigame'
  const [selectedChat, setSelectedChat] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authView, setAuthView] = useState('login'); // 'login' or 'register'
  const [selectedPackage, setSelectedPackage] = useState(null);

  // Default user profile state
  const [userProfile, setUserProfile] = useState({
    name: 'You',
    id: 'current-user',
    bio: 'Looking for a duo! 🎮',
    age: 24,
    location: 'Bangkok',
    favoriteGames: ['RoV'],
    rank: 'Diamond',
    role: 'CARRY',
    playstyle: ['Aggressive'],
    intent: 0.5, // 0-1
    flex: 0.5,   // 0-1
    mic: 1.0,    // 0-1
    timeSet: ['evening']
  });

  const handleViewChange = (view) => {
    setActiveView(view);
    if (view !== 'messages') {
      setSelectedChat(null); // Clear selected chat when leaving messages view
    }
  };

  const handleChatSelect = (chat) => {
    setSelectedChat(chat);
  };

  const handleBackFromChat = () => {
    setSelectedChat(null);
  };

  const handleBackToMatch = () => {
    setActiveView('match');
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleRegisterSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAuthView('login');
    setActiveView('match');
  };

  const handleSaveProfile = (profileData) => {
    console.log('Profile saved:', profileData);
    setUserProfile(profileData);
    setActiveView('match');
  };

  const handlePurchase = (plan) => {
    setSelectedPackage(plan);
    setActiveView('payment');
  };

  const handlePaymentSuccess = () => {
    setActiveView('match');
    setSelectedPackage(null);
  };

  // Show Login/Register if not authenticated
  if (!isAuthenticated) {
    if (authView === 'login') {
      return (
        <Login
          onSwitchToRegister={() => setAuthView('register')}
          onLoginSuccess={handleLoginSuccess}
        />
      );
    } else {
      return (
        <Register
          onSwitchToLogin={() => setAuthView('login')}
          onRegisterSuccess={handleRegisterSuccess}
        />
      );
    }
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#1a1d2e] via-[#252938] to-[#1a1d2e] relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,rgba(107,93,211,0.08)_0%,transparent_50%)] animate-pulse"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_70%_50%,rgba(77,212,212,0.08)_0%,transparent_50%)] animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Show Sidebar only for main views */}
      {!['settings', 'editProfile', 'revealLikes', 'premium', 'payment', 'minigame'].includes(activeView) && (
        <Sidebar
          onCollapseChange={setIsSidebarCollapsed}
          onViewChange={handleViewChange}
          onChatSelect={handleChatSelect}
          activeView={activeView}
        />
      )}

      <main
        className={`flex-1 flex relative z-10 transition-all duration-300`}
        style={{ marginLeft: ['settings', 'editProfile', 'revealLikes', 'premium', 'payment', 'minigame'].includes(activeView) ? '0' : (isSidebarCollapsed ? '80px' : '340px') }}
      >
        {activeView === 'match' && (
          <ProfileCard userProfile={userProfile} />
        )}

        {activeView === 'messages' && (
          <ChatRoom
            selectedChat={selectedChat}
            onBack={handleBackFromChat}
          />
        )}

        {activeView === 'minigame' && (
          <MiniGame onBack={handleBackToMatch} />
        )}

        {activeView === 'lobby' && <Lobby />}

        {activeView === 'settings' && (
          <Settings
            onBack={handleBackToMatch}
            onLogout={handleLogout}
          />
        )}

        {activeView === 'editProfile' && (
          <EditProfile
            initialProfile={userProfile}
            onBack={handleBackToMatch}
            onSave={handleSaveProfile}
            onTakeQuiz={() => setActiveView('quiz')}
          />
        )}

        {activeView === 'revealLikes' && (
          <RevealLikes
            onBack={handleBackToMatch}
            onUpgrade={() => setActiveView('premium')}
          />
        )}

        {activeView === 'premium' && (
          <PremiumPackages
            onBack={handleBackToMatch}
            onPurchase={handlePurchase}
          />
        )}

        {activeView === 'payment' && (
          <PaymentPage
            onBack={() => setActiveView('premium')}
            onPaymentSuccess={handlePaymentSuccess}
            packageData={selectedPackage}
          />
        )}

        {/* Personality Quiz Overlay */}
        {activeView === 'quiz' && (
          <PersonalityQuiz
            onComplete={(results) => {
              setUserProfile(prev => ({
                ...prev,
                factors: { // Merge with existing or create new factors
                  ...prev.factors,
                  E: results.E,
                  K: results.K,
                  V: results.V
                }
              }));
              setActiveView('editProfile'); // Return to edit profile
            }}
            onCancel={() => setActiveView('editProfile')}
          />
        )}
      </main>
    </div>
  );
}

export default App;
