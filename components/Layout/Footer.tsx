'use client';

import React from 'react';
import { FileText, LayoutGrid, Mail } from 'lucide-react';
import BrandIcon from '@/components/UI/BrandIcon';
import { usePageMode } from '@/context/PageModeContext';
import useIsAppsDomain from '@/hooks/useIsAppsDomain';

const Footer = () => {
    const { mode } = usePageMode();
    const isAppsDomain = useIsAppsDomain();
    const isProfessional = mode === 'professional';

    return (
      <footer id="contact" className="footer">
        <div className="container">
          {isProfessional && !isAppsDomain && (
            <div className="footer-pitch">
              <h2 className="footer-pitch-title">Always Happy to <span className="footer-pitch-accent">Talk Shop</span></h2>
              <p className="footer-pitch-text">
                Building with AI agents, APIs or AWS and want a second opinion? I'm glad to share what I've
                learned running them in production, or to collaborate on something interesting.
              </p>
            </div>
          )}
          <div className="footer-cta">
            {isProfessional ? (
              <div className="social-links">
                <a
                  href="mailto:contact@abishekmosesraj.com"
                  className="social-connect"
                  aria-label="Send an email"
                >
                  <span className="social-icon-circle email">
                    <Mail size={20} />
                  </span>
                  <span className="social-text">contact@abishekmosesraj.com</span>
                </a>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-connect"
                  aria-label="Open resume"
                >
                  <span className="social-icon-circle resume">
                    <FileText size={20} />
                  </span>
                  <span className="social-text">Resume</span>
                </a>
                <a
                  href="https://linkedin.com/in/abishekmosesraj"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-connect"
                  aria-label="Connect on LinkedIn"
                >
                  <span className="social-icon-circle linkedin">
                    <BrandIcon name="linkedin" size={20} />
                  </span>
                  <span className="social-text">LinkedIn</span>
                </a>
                <a
                  href="https://github.com/abishekcodes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-connect"
                  aria-label="View GitHub profile"
                >
                  <span className="social-icon-circle github">
                    <BrandIcon name="github" size={20} />
                  </span>
                  <span className="social-text">GitHub</span>
                </a>
                {!isAppsDomain && (
                  <a
                    href="https://app.abishekmosesraj.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-connect"
                    aria-label="Explore my apps"
                  >
                    <span className="social-icon-circle apps-link">
                      <LayoutGrid size={20} />
                    </span>
                    <span className="social-text">My Apps</span>
                  </a>
                )}
              </div>
            ) : (
              <div className="social-links">
                <a
                  href="mailto:contact@abishekmosesraj.com"
                  className="social-connect"
                  aria-label="Send an email"
                >
                  <span className="social-icon-circle email">
                    <Mail size={20} />
                  </span>
                  <span className="social-text">contact@abishekmosesraj.com</span>
                </a>
                <a
                  href="https://medium.com/@RiversOfThought"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-connect"
                >
                  <span className="social-icon-circle medium">
                    <BrandIcon name="medium" size={20} />
                  </span>
                  <span className="social-text">Medium</span>
                </a>
              </div>
            )}
          </div>
          <p className="footer-text">
            © {new Date().getFullYear()} Abishek Moses Raj. {!isProfessional && 'Words from the heart.'}
          </p>
        </div>
      </footer>
    );
  };

export default Footer;
