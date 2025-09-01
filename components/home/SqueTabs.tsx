"use client"
import React, { useState } from 'react';

// Reusable Button Component
type TabButtonProps = {
  children: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
};

const TabButton: React.FC<TabButtonProps> = ({ children, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`px-6 py-3 rounded-full font-medium transition-colors ${
      isActive 
        ? 'bg-blue-600 text-white' 
        : 'text-gray-600 hover:bg-gray-100'
    }`}
  >
    {children}
  </button>
);

// Reusable Practice Tag Component
const PracticeTag: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="px-4 py-2 bg-white rounded-full text-sm shadow-sm hover:shadow-md transition-shadow">
    {children}
  </span>
);

// Reusable Content Card Component
type ContentCardProps = {
  title: string;
  children: React.ReactNode;
  className?: string;
};

const ContentCard: React.FC<ContentCardProps> = ({ title, children, className = "" }) => (
  <div className={`bg-white rounded-2xl shadow-xl p-8 flex flex-col md:flex-row gap-6 ${className}`}>
    <div className="md:w-1/4">
      <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
    </div>
    <div className="md:w-3/4">
      {children}
    </div>
  </div>
);

// Reusable Proof Point Component
const ProofPoint: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex items-center gap-2">
    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
    <span className="text-gray-700">{children}</span>
  </div>
);

// Main Landing Page Component
const SqueTabs = () => {
  const [activeTab, setActiveTab] = useState('Practice');

  const tabs = ['Practice', 'Use Cases', 'Firm Size', 'Roles', "What's Inside Sque"];
  
  const practiceTypes = [
    'Litigation',
    'Corporate/Transactional', 
    'Immigration',
    'Family',
    'PI/Contingency',
    'Healthcare/Insurance Defense'
  ];

  const proofPoints = [
    'First invoice in 48 hours',
    'Proof bundle in 14 days', 
    '0 rejected e-bills'
  ];

  return (
    <div className="min-h-screen h-[700px] py-12 px-4">
      {/* Header Section */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Built for Your Practice, Use Case, and Team
        </h1>
        <p className="text-xl text-white/90 mb-8">
          Sque adapts to how your firm works — and stays audit-ready by design.
        </p>
        
        {/* Navigation Tabs */}
        <div className="bg-white rounded-full p-2 inline-flex gap-2 mb-8 shadow-lg flex-wrap">
          {tabs.map((tab) => (
            <TabButton
              key={tab}
              isActive={activeTab === tab}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </TabButton>
          ))}
        </div>
        
        {/* Practice Types */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {practiceTypes.map((practice) => (
            <PracticeTag key={practice}>
              {practice}
            </PracticeTag>
          ))}
        </div>
      </div>

      {/* Content Cards */}
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Your Pain Card */}
        <ContentCard title="Your pain">
          <p className="text-gray-700 text-lg leading-relaxed">
            Billable work hides in email, calls, and review — hours go unbilled. Approvals stall and narratives 
            lack the detail clients expect. Client billing rule rejections create write-downs and back-and-forth.
          </p>
        </ContentCard>

        {/* What Sque Does Card */}
        <ContentCard title="What Sque does">
          <p className="text-gray-700 text-lg leading-relaxed">
            Auto-finds billable work and drafts clear entries. One-click approvals with clear categories and 
            an activity log. Pre-submission checks to prevent rejected e-bills.
          </p>
        </ContentCard>

        {/* Proof Card */}
        <ContentCard title="Proof">
          <div className="flex flex-wrap gap-6 text-lg">
            {proofPoints.map((point) => (
              <ProofPoint key={point}>
                {point}
              </ProofPoint>
            ))}
          </div>
        </ContentCard>

      </div>
    </div>
  );
};

export default SqueTabs;