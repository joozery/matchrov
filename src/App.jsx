import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { ReactNotifications, Store } from 'react-notifications-component';
import 'react-notifications-component/dist/theme.css';
import 'animate.css';
import { IoMenu } from 'react-icons/io5';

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
import TopUp from './components/TopUp';
import QuizReview from './components/QuizReview';
import WelcomeGuide from './components/WelcomeGuide';

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [selectedChat, setSelectedChat] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isAuthenticated') === 'true';
  });

  // Mobile Responsiveness State
  const [isMobile, setIsMobile] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Payment & Diamonds State
  const [selectedTopUpPackage, setSelectedTopUpPackage] = useState(null);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [diamonds, setDiamonds] = useState(1250);

  // Inventory State
  const [inventory, setInventory] = useState({
    rewinds: 5,
    likes: 12,
    superLikes: 3
  });

  // Onboarding State
  const [quizAnswers, setQuizAnswers] = useState([]);

  // Default user profile state
  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem('userProfile');
    return saved ? JSON.parse(saved) : {
      name: 'You',
      id: 'current-user',
      bio: 'Looking for a duo! 🎮',
      age: 24,
      location: 'Bangkok',
      favoriteGames: ['RoV'],
      rank: 'Diamond',
      role: 'CARRY',
      playstyle: ['Aggressive'],
      intent: 0.5,
      flex: 0.5,
      mic: 1.0,
      timeSet: ['evening']
    };
  });

  useEffect(() => {
    localStorage.setItem('userProfile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) {
        setIsMobileSidebarOpen(false);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleChatSelect = (chat) => {
    setSelectedChat(chat);
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    localStorage.setItem('isAuthenticated', 'true');
    navigate('/match');
  };

  const handleRegisterSuccess = () => {
    setIsAuthenticated(true);
    localStorage.setItem('isAuthenticated', 'true');
    navigate('/quiz'); // Start onboarding
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAuthenticated');
    navigate('/login');
  };

  const handleSaveProfile = (profileData) => {
    console.log('Profile saved:', profileData);
    setUserProfile(profileData);
    navigate('/match');
  };

  const showNotification = (title, message, type = 'success') => {
    Store.addNotification({
      title: title,
      message: message,
      type: type,
      insert: "top",
      container: "top-right",
      animationIn: ["animate__animated", "animate__fadeIn"],
      animationOut: ["animate__animated", "animate__fadeOut"],
      dismiss: {
        duration: 3000,
        onScreen: true
      }
    });
  };

  const handleTopUpPurchase = (pkg) => {
    setSelectedTopUpPackage(pkg);
    navigate('/payment');
  };

  const handlePurchase = (pkg) => {
    setSelectedPackage(pkg);
    navigate('/payment');
  };

  const handlePaymentSuccess = () => {
    if (selectedTopUpPackage?.diamonds) {
      const bonus = selectedTopUpPackage.bonus || 0;
      const totalDiamonds = selectedTopUpPackage.diamonds + bonus;
      setDiamonds(prev => prev + totalDiamonds);
      showNotification('เติมเพชรสำเร็จ! 💎', `คุณได้รับ ${totalDiamonds.toLocaleString()} เพชร`);
    } else if (selectedTopUpPackage?.id?.toString().startsWith('sub')) {
      showNotification('สมัครสมาชิกสำเร็จ! 🎉', `แพ็คเกจ ${selectedTopUpPackage.name} ใช้งานได้แล้ว`);
    } else if (selectedPackage) {
      showNotification('สำเร็จ!', `Premium Package ${selectedPackage.name} activated!`);
    }

    setSelectedTopUpPackage(null);
    setSelectedPackage(null);
    navigate('/match');
  };

  const handleInstantPurchase = (itemType, cost, amount) => {
    if (diamonds >= cost) {
      setDiamonds(prev => prev - cost);
      let inventoryKey = itemType.toLowerCase();
      if (inventoryKey.includes('rewind')) inventoryKey = 'rewinds';
      else if (inventoryKey.includes('priority') || inventoryKey.includes('super')) inventoryKey = 'superLikes';
      else if (inventoryKey.includes('like')) inventoryKey = 'likes';

      setInventory(prev => ({
        ...prev,
        [inventoryKey]: (prev[inventoryKey] || 0) + amount
      }));
      showNotification('ซื้อสำเร็จ! 🛒', `คุณได้รับ ${amount} ${itemType}`);
    } else {
      showNotification('ยอดเงินไม่พอ ❌', 'กรุณาเติมเพชรเพื่อดำเนินการต่อ', 'danger');
    }
  };

  // Auth Guard Component
  const ProtectedRoute = ({ children }) => {
    if (!isAuthenticated) {
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  // Decide sidebar visibility based on path
  const fullScreenRoutes = [
    '/login',
    '/register',
    '/quiz',
    '/quiz-review',
    '/welcome',
    '/payment',
    '/topup',
    '/minigame',
    '/settings',
    '/edit-profile',
    '/reveal-likes',
    '/premium'
  ];

  const showSidebar = isAuthenticated && !fullScreenRoutes.includes(location.pathname);

  // Sidebar also handles navigation, so giving it a navigate wrapper
  const handleSidebarNav = (path) => {
    // Map sidebar keys to paths if necessary, or just use paths directly
    if (path === 'match') navigate('/match');
    else if (path === 'messages') navigate('/messages');
    else if (path === 'lobby') navigate('/lobby');
    else if (path === 'topup') navigate('/topup');
    else if (path === 'revealLikes') navigate('/reveal-likes');
    else if (path === 'quiz') navigate('/quiz');
    else if (path === 'minigame') navigate('/minigame');
    else if (path === 'settings') navigate('/settings');
    else if (path === 'editProfile') navigate('/edit-profile');
    else navigate(path);
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-[#1a1d2e] via-[#252938] to-[#1a1d2e] relative overflow-hidden">
      <ReactNotifications />

      {/* Animated Background */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,rgba(107,93,211,0.08)_0%,transparent_50%)] animate-pulse"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_70%_50%,rgba(77,212,212,0.08)_0%,transparent_50%)] animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Mobile Hamburger - Only on main pages */}
      {isMobile && showSidebar && (
        <button
          onClick={() => setIsMobileSidebarOpen(true)}
          className="fixed top-4 left-4 z-30 w-10 h-10 bg-[#252938]/90 backdrop-blur-md rounded-xl flex items-center justify-center text-white shadow-lg border border-white/10 active:scale-95 transition-all"
        >
          <IoMenu size={24} />
        </button>
      )}

      {/* Sidebar */}
      {showSidebar && (
        <Sidebar
          onCollapseChange={setIsSidebarCollapsed}
          onViewChange={handleSidebarNav}
          activeView={location.pathname.replace('/', '')} // active highlight trick
          currentDiamonds={diamonds}
          inventory={inventory}
          isMobile={isMobile}
          isOpen={isMobileSidebarOpen}
          onClose={() => setIsMobileSidebarOpen(false)}
          userProfile={userProfile}
          onChatSelect={handleChatSelect}
        />
      )}

      {/* Main Content Area */}
      <main
        className={`flex-1 flex flex-col relative z-10 transition-all duration-300 w-full`}
        style={{ marginLeft: (isMobile || !showSidebar) ? '0' : (isSidebarCollapsed ? '80px' : '540px') }}
      >
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login onLoginSuccess={handleLoginSuccess} onSwitchToRegister={() => navigate('/register')} />} />
          <Route path="/register" element={<Register onSwitchToLogin={() => navigate('/login')} onRegisterSuccess={handleRegisterSuccess} />} />

          {/* Protected Routes */}
          <Route path="/" element={<Navigate to="/match" replace />} />

          <Route path="/match" element={
            <ProtectedRoute>
              <ProfileCard
                userProfile={userProfile}
                onNavigate={(view, profile) => {
                  if (view === 'messages' && profile) {
                    setSelectedChat(profile);
                    navigate('/messages');
                  }
                }}
              />
            </ProtectedRoute>
          } />

          <Route path="/messages" element={
            <ProtectedRoute>
              <ChatRoom selectedChat={selectedChat} onBack={() => navigate('/match')} />
            </ProtectedRoute>
          } />

          <Route path="/lobby" element={
            <ProtectedRoute>
              <Lobby />
            </ProtectedRoute>
          } />

          {/* Full Screen / Feature Routes */}
          <Route path="/minigame" element={<ProtectedRoute><MiniGame onBack={() => navigate('/match')} /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><Settings onBack={() => navigate('/match')} onLogout={handleLogout} /></ProtectedRoute>} />
          <Route path="/edit-profile" element={
            <ProtectedRoute>
              <EditProfile
                initialProfile={userProfile}
                onBack={() => navigate('/match')}
                onSave={handleSaveProfile}
                onTakeQuiz={() => navigate('/quiz')}
              />
            </ProtectedRoute>
          } />

          <Route path="/quiz" element={
            <ProtectedRoute>
              <PersonalityQuiz
                onComplete={(results) => {
                  setUserProfile(prev => ({
                    ...prev,
                    factors: { ...prev.factors, ...results.factors }
                  }));
                  setQuizAnswers(results.answers);
                  navigate('/quiz-review');
                }}
                onCancel={() => {
                  if (userProfile.factors) navigate('/match');
                  else navigate('/edit-profile');
                }}
              />
            </ProtectedRoute>
          } />

          <Route path="/quiz-review" element={
            <ProtectedRoute>
              <QuizReview
                answers={quizAnswers}
                onEdit={() => navigate('/quiz')}
                onConfirm={() => navigate('/match')}
              />
            </ProtectedRoute>
          } />

          <Route path="/welcome" element={
            <ProtectedRoute>
              <WelcomeGuide onStart={() => navigate('/match')} />
            </ProtectedRoute>
          } />

          <Route path="/reveal-likes" element={<ProtectedRoute><RevealLikes onBack={() => navigate('/match')} onUpgrade={() => navigate('/premium')} /></ProtectedRoute>} />
          <Route path="/premium" element={<ProtectedRoute><PremiumPackages onBack={() => navigate('/match')} onPurchase={handlePurchase} /></ProtectedRoute>} />

          <Route path="/topup" element={
            <ProtectedRoute>
              <TopUp
                onBack={() => navigate('/match')}
                onPurchase={handleTopUpPurchase}
                onInstantPurchase={handleInstantPurchase}
                currentDiamonds={diamonds}
                inventory={inventory}
              />
            </ProtectedRoute>
          } />

          <Route path="/payment" element={
            <ProtectedRoute>
              <PaymentPage
                onBack={() => {
                  if (selectedTopUpPackage) navigate('/topup');
                  else navigate('/premium');
                }}
                onPaymentSuccess={handlePaymentSuccess}
                packageData={selectedTopUpPackage || selectedPackage}
              />
            </ProtectedRoute>
          } />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/match" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
