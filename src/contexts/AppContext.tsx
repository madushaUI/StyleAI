import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Screen = 
  | 'splash'
  | 'onboarding1'
  | 'onboarding2'
  | 'onboarding3'
  | 'login'
  | 'signup'
  | 'home'
  | 'face-upload'
  | 'face-analysis'
  | 'hairstyle-results'
  | 'beard-results'
  | 'body-upload'
  | 'body-analysis'
  | 'clothing-results'
  | 'virtual-tryon'
  | 'style-detail'
  | 'profile'
  | 'saved-styles'
  | 'settings';

interface UserProfile {
  name: string;
  email: string;
  facePhoto: string | null;
  bodyPhoto: string | null;
  faceAnalysis: {
    faceShape: string;
    skinTone: string;
    hairType: string;
  } | null;
  bodyAnalysis: {
    bodyType: string;
    height: string;
    skinTone: string;
  } | null;
}

interface StyleItem {
  id: string;
  name: string;
  category: 'hairstyle' | 'beard' | 'clothing';
  match: number;
  image?: string;
}

interface AppContextType {
  currentScreen: Screen;
  setCurrentScreen: (screen: Screen) => void;
  navigateTo: (screen: Screen) => void;
  goBack: () => void;
  screenHistory: Screen[];
  
  // User state
  isLoggedIn: boolean;
  setIsLoggedIn: (value: boolean) => void;
  user: UserProfile;
  setUser: (user: UserProfile) => void;
  
  // Upload state
  uploadedFaceImage: string | null;
  setUploadedFaceImage: (image: string | null) => void;
  uploadedBodyImage: string | null;
  setUploadedBodyImage: (image: string | null) => void;
  
  // Results state
  selectedStyle: StyleItem | null;
  setSelectedStyle: (style: StyleItem | null) => void;
  savedStyles: StyleItem[];
  toggleSaveStyle: (style: StyleItem) => void;
  isStyleSaved: (styleId: string) => boolean;
  
  // Analysis state
  isAnalyzing: boolean;
  setIsAnalyzing: (value: boolean) => void;
  analysisType: 'face' | 'body' | null;
  setAnalysisType: (type: 'face' | 'body' | null) => void;
}

const defaultUser: UserProfile = {
  name: 'Alex',
  email: 'alex@example.com',
  facePhoto: null,
  bodyPhoto: null,
  faceAnalysis: null,
  bodyAnalysis: null,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [currentScreen, setCurrentScreenState] = useState<Screen>('splash');
  const [screenHistory, setScreenHistory] = useState<Screen[]>(['splash']);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<UserProfile>(defaultUser);
  const [uploadedFaceImage, setUploadedFaceImage] = useState<string | null>(null);
  const [uploadedBodyImage, setUploadedBodyImage] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<StyleItem | null>(null);
  const [savedStyles, setSavedStyles] = useState<StyleItem[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisType, setAnalysisType] = useState<'face' | 'body' | null>(null);

  const setCurrentScreen = (screen: Screen) => {
    setCurrentScreenState(screen);
  };

  const navigateTo = (screen: Screen) => {
    setScreenHistory(prev => [...prev, screen]);
    setCurrentScreenState(screen);
  };

  const goBack = () => {
    if (screenHistory.length > 1) {
      const newHistory = [...screenHistory];
      newHistory.pop();
      setScreenHistory(newHistory);
      setCurrentScreenState(newHistory[newHistory.length - 1]);
    }
  };

  const toggleSaveStyle = (style: StyleItem) => {
    setSavedStyles(prev => {
      const exists = prev.find(s => s.id === style.id);
      if (exists) {
        return prev.filter(s => s.id !== style.id);
      }
      return [...prev, style];
    });
  };

  const isStyleSaved = (styleId: string) => {
    return savedStyles.some(s => s.id === styleId);
  };

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        setCurrentScreen,
        navigateTo,
        goBack,
        screenHistory,
        isLoggedIn,
        setIsLoggedIn,
        user,
        setUser,
        uploadedFaceImage,
        setUploadedFaceImage,
        uploadedBodyImage,
        setUploadedBodyImage,
        selectedStyle,
        setSelectedStyle,
        savedStyles,
        toggleSaveStyle,
        isStyleSaved,
        isAnalyzing,
        setIsAnalyzing,
        analysisType,
        setAnalysisType,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
