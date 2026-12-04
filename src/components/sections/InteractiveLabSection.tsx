import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sparkles, Bot, Flower2, Fish } from 'lucide-react';
import InteractiveRobot from './InteractiveRobot';
import ModelViewerSection from './ModelViewerSection';
import FishingGame from './FishingGame';

type LabTab = 'robot' | 'flower' | 'fishing';

const tabs: { id: LabTab; label: string; icon: React.ElementType; hint: string }[] = [
  {
    id: 'robot',
    label: '3D AI Companion',
    icon: Bot,
    hint: 'Click the 3D robot to cycle themes or toggle dance mode.',
  },
  {
    id: 'flower',
    label: '3D Lotus Model',
    icon: Flower2,
    hint: 'Drag to orbit and scroll to zoom the interactive 3D flower.',
  },
  {
    id: 'fishing',
    label: 'Lotus Pond Game',
    icon: Fish,
    hint: 'Click to cast your line, wait for a bite, and reel in rare fish.',
  },
];

const InteractiveLabSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<LabTab>('robot');
  const headingRef = useRef(null);
  const isHeadingInView = useInView(headingRef, { once: true, margin: '-80px' });

  const currentTab = tabs.find((t) => t.id === activeTab)!;

  return (
    <section id="model" className="relative z-10 py-20 md:py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={headingRef}
          className="text-center mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={isHeadingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-medium text-primary tracking-wider uppercase mb-4">
            <Sparkles size={14} />
            Interactive 3D &amp; Canvas Lab
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-3 text-balance">
            Interactive <span className="text-primary">Playground</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base text-pretty">
            {currentTab.hint}
          </p>
        </motion.div>

        {/* Segmented Tab Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-[0_0_20px_rgba(229,115,153,0.3)]'
                    : 'glass-card text-muted-foreground hover:text-foreground hover:border-primary/30'
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active Panel */}
        <div>
          {activeTab === 'robot' && <InteractiveRobot embedded />}
          {activeTab === 'flower' && <ModelViewerSection embedded />}
          {activeTab === 'fishing' && <FishingGame embedded />}
        </div>
      </div>
    </section>
  );
};

export default InteractiveLabSection;
