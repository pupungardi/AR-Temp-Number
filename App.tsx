
import React, { useState, useEffect, useCallback } from 'react';
import { AppState, Route, ActiveNumber, Message, ToastMessage } from './types.ts';
import { REGIONS } from './constants.ts';
import SplashScreen from './components/SplashScreen.tsx';
import AuthScreen from './components/AuthScreen.tsx';
import MainLayout from './components/MainLayout.tsx';
import HomeScreen from './components/HomeScreen.tsx';
import NumbersScreen from './components/NumbersScreen.tsx';
import InboxScreen from './components/InboxScreen.tsx';
import Toast from './components/Toast.tsx';

const API_KEY = "PASTE YOUR API KEY HERE"; // Placeholder for API key

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [appState, setAppState] = useState<AppState>({
    isLoggedIn: false,
    activeNumber: null,
    messages: [],
  });
  const [currentRoute, setCurrentRoute] = useState<Route>('home');
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    try {
      const savedState = localStorage.getItem('ar_clean_v4');
      if (savedState) {
        setAppState(JSON.parse(savedState));
      }
    } catch (error) {
      console.error("Failed to load state from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('ar_clean_v4', JSON.stringify(appState));
    } catch (error) {
      console.error("Failed to save state to localStorage", error);
    }
  }, [appState]);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogin = () => {
    setAppState(prev => ({ ...prev, isLoggedIn: true }));
  };

  const generateNumber = useCallback(async (region: { flag: string; code: string }) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    try {
      // In a real app, you would fetch from an API
      // const response = await fetch('https://api.tempservice.com/getNumber', {
      //   method: 'POST',
      //   headers: { 'Authorization': `Bearer ${API_KEY}` },
      //   body: JSON.stringify({ regionCode: region.code })
      // });
      // if (!response.ok) throw new Error('API Error');
      // const data = await response.json();
      
      const randomNumber = `${region.code} ${Math.floor(100000000 + Math.random() * 900000000)}`;
      const newActiveNumber: ActiveNumber = {
        number: randomNumber,
        regionFlag: region.flag,
      };
      const initialMessage: Message = {
        id: Date.now(),
        sender: 'System',
        body: 'Secure line active. Ready to receive verifications.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isOTP: false,
      };

      setAppState(prev => ({ ...prev, activeNumber: newActiveNumber, messages: [initialMessage] }));
      setCurrentRoute('numbers');
      showToast('Line Activated', 'success');
    } catch (error) {
      console.error("Failed to generate number", error);
      showToast('Connection Failed', 'error');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      showToast('Copied to Clipboard', 'success');
    }).catch(err => {
      console.error('Failed to copy text: ', err);
      showToast('Failed to copy', 'error');
    });
  };

  if (showSplash) {
    return <SplashScreen />;
  }

  if (!appState.isLoggedIn) {
    return <AuthScreen onStart={handleLogin} />;
  }
  
  const renderContent = () => {
    switch (currentRoute) {
      case 'home':
        return <HomeScreen onGenerate={generateNumber} regions={REGIONS} isLoading={isLoading} />;
      case 'numbers':
        return <NumbersScreen activeNumber={appState.activeNumber} onCopy={copyToClipboard} />;
      case 'inbox':
        return <InboxScreen messages={appState.messages} />;
      default:
        return <HomeScreen onGenerate={generateNumber} regions={REGIONS} isLoading={isLoading} />;
    }
  };

  return (
    <>
      <MainLayout currentRoute={currentRoute} setRoute={setCurrentRoute}>
        {renderContent()}
      </MainLayout>
      {toast && <Toast message={toast.message} type={toast.type} />}
    </>
  );
}
