import { AppProvider, useApp } from '@/contexts/AppContext';
import { SplashScreen } from '@/components/prototype/SplashScreen';
import { Onboarding1, Onboarding2, Onboarding3 } from '@/components/prototype/OnboardingScreens';
import { LoginScreen, SignUpScreen } from '@/components/prototype/AuthScreens';
import { HomeScreen } from '@/components/prototype/HomeScreen';
import { FaceUploadScreen, BodyUploadScreen, AnalysisLoadingScreen } from '@/components/prototype/UploadScreens';
import { HairstyleResultsScreen, BeardResultsScreen, ClothingResultsScreen } from '@/components/prototype/ResultsScreens';
import { VirtualTryOnScreen } from '@/components/prototype/VirtualTryOnScreen';
import { StyleDetailScreen } from '@/components/prototype/StyleDetailScreen';
import { ProfileScreen, SavedStylesScreen, SettingsScreen } from '@/components/prototype/ProfileScreens';

const ScreenRouter = () => {
  const { currentScreen } = useApp();

  const screens = {
    'splash': <SplashScreen />,
    'onboarding1': <Onboarding1 />,
    'onboarding2': <Onboarding2 />,
    'onboarding3': <Onboarding3 />,
    'login': <LoginScreen />,
    'signup': <SignUpScreen />,
    'home': <HomeScreen />,
    'face-upload': <FaceUploadScreen />,
    'face-analysis': <AnalysisLoadingScreen type="face" />,
    'hairstyle-results': <HairstyleResultsScreen />,
    'beard-results': <BeardResultsScreen />,
    'body-upload': <BodyUploadScreen />,
    'body-analysis': <AnalysisLoadingScreen type="body" />,
    'clothing-results': <ClothingResultsScreen />,
    'virtual-tryon': <VirtualTryOnScreen />,
    'style-detail': <StyleDetailScreen />,
    'profile': <ProfileScreen />,
    'saved-styles': <SavedStylesScreen />,
    'settings': <SettingsScreen />,
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-[375px] h-[812px] bg-card rounded-[3rem] shadow-2xl overflow-hidden border-[8px] border-foreground/10 relative">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-foreground/10 rounded-b-2xl z-50" />
        
        {/* Screen Content */}
        <div className="h-full overflow-hidden">
          {screens[currentScreen]}
        </div>
      </div>
    </div>
  );
};

const Index = () => (
  <AppProvider>
    <ScreenRouter />
  </AppProvider>
);

export default Index;
