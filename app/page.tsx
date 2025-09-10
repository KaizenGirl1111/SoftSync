'use client'

import React, { useState, useEffect } from 'react';
import { Layout } from 'antd';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import MainContent from '@/components/MainContent';
import ActivityFeed from '@/components/ActivityFeed';

const HomePage = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activityFeedCollapsed, setActivityFeedCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) {
        setSidebarCollapsed(true);
        setActivityFeedCollapsed(true);
      } else {
        setActivityFeedCollapsed(false);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSidebarToggle = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <Layout className="min-h-screen bg-gray-50">
      <Header 
        onMenuToggle={handleSidebarToggle}
        collapsed={sidebarCollapsed}
      />
      <Layout>
        <Sidebar 
          collapsed={sidebarCollapsed}
          onCollapse={setSidebarCollapsed}
        />
        <Layout className="transition-all duration-300">
          <MainContent />
          {!isMobile && (
            <ActivityFeed collapsed={activityFeedCollapsed} />
          )}
        </Layout>
      </Layout>
    </Layout>
  );
};

export default HomePage;