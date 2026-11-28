'use client';

import React, { CSSProperties } from 'react';
import { Bot, Users, Cloud } from 'lucide-react';
import useScrollReveal from '@/hooks/useScrollReveal';
import useIsAppsDomain from '@/hooks/useIsAppsDomain';

const About: React.FC = () => {
  // Observe the content wrapper, not the whole section: the section is several
  // viewports tall, so watching it would fire the reveal long before any of the
  // animated blocks are actually on screen.
  const [contentRef, isVisible] = useScrollReveal<HTMLDivElement>();
  const isAppsDomain = useIsAppsDomain();

  if (isAppsDomain) {
    return (
      <section id="about" className="about">
        <div className="about-container">
          <div className="about-header">
            <p className="about-eyebrow">About Me</p>
            <h2 className="about-title">Who Makes These Apps</h2>
          </div>
          <div className="about-content" ref={contentRef}>
            <div className={`about-story ${isVisible ? 'about-story-visible' : ''}`}>
              <div className="story-card">
                <p>
                  I'm Abishek Moses Raj, a Senior Python &amp; GenAI engineer at Thoughtworks. I build these apps myself.
                  Each one is a small tool for everyday tracking, and each keeps its data in a Google Sheet in your own Drive.
                  They ask for access only to the sheet they create.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-header">
          <p className="about-eyebrow">About Me</p>
          <h2 className="about-title">The Story So Far</h2>
        </div>

        <div className="about-content" ref={contentRef}>
          <div className={`about-story ${isVisible ? 'about-story-visible' : ''}`}>
            <div className="story-card">
              <p>
                It started at <span className="company-name">Amazon</span>, where I joined as an ML Data Associate. Beyond the core role,
                I built internal tools using Flask and SQLite for my team, and got the opportunity
                to work with the Kindle Team on an Ion Viewer. That made me want to build software for a living.
              </p>
            </div>

            <div className="story-card">
              <p>
                So I joined <span className="company-name">Roanuz</span>, where a small team was building something ambitious. Over six years,
                I grew from writing production Python code to leading a team of five engineers,
                contributing to platforms that handled 4 billion API requests. I also worked
                extensively on AWS infrastructure. I learned the most from debugging 3 AM production issues
                and contributing to a usage-based billing system with Stripe and Razorpay payments.
              </p>
            </div>

            <div className="story-card">
              <p>
                Today, I'm a Senior Consultant at <span className="company-name">Thoughtworks</span>. I work on a GenAI banking
                assistant for 1.2M customers, as part of a 29-member team. My part is intent classification,
                from monitoring and evaluation through to release.
              </p>
            </div>
          </div>

          <div className={`about-highlights ${isVisible ? 'about-highlights-visible' : ''}`}>
            <div className="highlight-card" style={{ '--delay': '0s' } as CSSProperties}>
              <div className="highlight-icon">
                <Bot size={24} />
              </div>
              <div className="highlight-content">
                <h3>1.2M customers</h3>
                <p>The GenAI banking assistant I work on at Thoughtworks serves them on WhatsApp and web.</p>
              </div>
            </div>
            <div className="highlight-card" style={{ '--delay': '0.1s' } as CSSProperties}>
              <div className="highlight-icon">
                <Users size={24} />
              </div>
              <div className="highlight-content">
                <h3>Team of 5</h3>
                <p>I led and mentored five engineers as Tech Lead at Roanuz.</p>
              </div>
            </div>
            <div className="highlight-card" style={{ '--delay': '0.2s' } as CSSProperties}>
              <div className="highlight-icon">
                <Cloud size={24} />
              </div>
              <div className="highlight-content">
                <h3>50% lower AWS spend</h3>
                <p>I led the cut from $18K to $9K a month at Roanuz.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
