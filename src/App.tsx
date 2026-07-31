import React, { useState, useEffect } from 'react';
import { BackgroundEffects } from './components/BackgroundEffects';
import { ToastNotification, ToastMessage } from './components/ToastNotification';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { RegisterSection } from './components/RegisterSection';
import { LoginSection } from './components/LoginSection';
import { DonateSection } from './components/DonateSection';
import { BrowseSection } from './components/BrowseSection';
import { RequestSection } from './components/RequestSection';
import { Footer } from './components/Footer';

import {
  checkServerHealth,
  fetchDonatedItems,
  getSavedUser,
  clearSavedUser
} from './services/api';
import { DonatedItem } from './types';

export default function App() {
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string } | null>(null);
  const [items, setItems] = useState<DonatedItem[]>([]);
  const [loadingItems, setLoadingItems] = useState<boolean>(true);
  const [serverOnline, setServerOnline] = useState<boolean>(true);
  const [selectedItemForRequest, setSelectedItemForRequest] = useState<DonatedItem | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Show Toast helper
  const showToast = (type: 'success' | 'error' | 'info', title: string, message: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    const newToast: ToastMessage = { id, type, title, message };
    setToasts((prev) => [...prev, newToast]);

    // Auto dismiss after 5 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Initial load
  useEffect(() => {
    // Check saved auth
    const saved = getSavedUser();
    if (saved) {
      setCurrentUser(saved);
    }

    // Ping backend & fetch items
    const initializeData = async () => {
      setLoadingItems(true);
      const isOnline = await checkServerHealth();
      setServerOnline(isOnline);

      const catalog = await fetchDonatedItems();
      setItems(catalog);
      setLoadingItems(false);
    };

    initializeData();
  }, []);

  // Refresh items manually
  const handleRefreshItems = async () => {
    setLoadingItems(true);
    const catalog = await fetchDonatedItems();
    setItems(catalog);
    setLoadingItems(false);
    showToast('info', 'Catalog Updated', 'Fetched latest community donations.');
  };

  // Handle new item donated
  const handleItemDonated = (newItem: DonatedItem) => {
    setItems((prev) => [newItem, ...prev]);
  };

  // Handle user logout
  const handleLogout = () => {
    clearSavedUser();
    setCurrentUser(null);
    showToast('info', 'Logged Out', 'You have been signed out of ShareSphere.');
  };

  // Handle Request button click on item card
  const handleRequestClick = (item: DonatedItem) => {
    setSelectedItemForRequest(item);
    showToast('info', 'Item Selected', `Pre-filled "${item.item_name}" in the Request form.`);
    const el = document.querySelector('#request');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen text-gray-100 bg-[#060609] selection:bg-violet-500 selection:text-white font-sans antialiased">
      {/* Dynamic Ambient Background */}
      <BackgroundEffects />

      {/* Floating Toast System */}
      <ToastNotification toasts={toasts} onDismiss={dismissToast} />

      {/* Navigation Header */}
      <Navbar
        user={currentUser}
        onLogout={handleLogout}
        serverOnline={serverOnline}
      />

      {/* Main Single Page Layout Sections */}
      <main className="relative z-10">
        {/* 1. Hero Section */}
        <HeroSection />

        {/* 2. About Section */}
        <AboutSection />

        {/* 3. Register Section */}
        <RegisterSection
          onSuccess={(user) => {
            setCurrentUser(user);
          }}
          showToast={showToast}
        />

        {/* 4. Login Section */}
        <LoginSection
          currentUser={currentUser}
          onLoginSuccess={(user) => setCurrentUser(user)}
          onLogout={handleLogout}
          showToast={showToast}
        />

        {/* 5. Donate Section */}
        <DonateSection
          currentUser={currentUser}
          onItemDonated={handleItemDonated}
          showToast={showToast}
        />

        {/* 6. Browse Section */}
        <BrowseSection
          items={items}
          loading={loadingItems}
          onRefresh={handleRefreshItems}
          onRequestClick={handleRequestClick}
        />

        {/* 7. Request Section */}
        <RequestSection
          currentUser={currentUser}
          selectedItem={selectedItemForRequest}
          availableItems={items}
          showToast={showToast}
        />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
