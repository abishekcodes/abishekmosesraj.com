'use client';

import React, { useState } from 'react';
import { ExternalLink, ChevronDown } from 'lucide-react';
import BrandIcon from '@/components/UI/BrandIcon';
import useScrollReveal from '@/hooks/useScrollReveal';
import postsData from '@/data/linkedin-posts.json';
import type { LinkedInPost } from '@/types';

const MAX_POSTS = 6;
/** Posts longer than this start collapsed behind "Show more". */
const COLLAPSE_CHARS = 420;
const COLLAPSE_LINES = 8;

const posts: LinkedInPost[] = [...(postsData as LinkedInPost[])]
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, MAX_POSTS);

const formatDate = (iso: string): string =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  });

const isLong = (text: string): boolean =>
  text.length > COLLAPSE_CHARS || text.split('\n').length > COLLAPSE_LINES;

/** Renders [label](https://...) in post text as links; everything else stays plain text. */
const LINK_PATTERN = /\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g;

const renderText = (text: string): React.ReactNode[] => {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK_PATTERN)) {
    const [whole, label, href] = match;
    const start = match.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    parts.push(
      <a key={start} href={href} target="_blank" rel="noopener noreferrer" className="post-inline-link">
        {label}
      </a>
    );
    last = start + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
};

const PostCard: React.FC<{ post: LinkedInPost; index: number }> = ({ post, index }) => {
  const [cardRef, isVisible] = useScrollReveal<HTMLElement>({ delay: (index % 3) * 120 });
  const [expanded, setExpanded] = useState(false);
  const collapsible = isLong(post.text);
  const textId = `post-text-${post.id}`;

  return (
    <article
      ref={cardRef}
      className={`post-card ${isVisible ? 'post-card-visible' : ''}`}
    >
      <header className="post-meta">
        <BrandIcon name="linkedin" size={18} className="post-linkedin-icon" />
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </header>

      {post.image && (
        <a
          href={post.image.fullSrc ?? post.image.src}
          target="_blank"
          rel="noopener noreferrer"
          className="post-image-frame"
          title="Open full-size image"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, images are unoptimized */}
          <img
            src={post.image.src}
            alt={post.image.alt}
            width={post.image.width}
            height={post.image.height}
            loading="lazy"
            decoding="async"
            className="post-image"
          />
        </a>
      )}

      <p
        id={textId}
        className={`post-text ${collapsible && !expanded ? 'post-text-collapsed' : ''}`}
      >
        {renderText(post.text)}
      </p>

      {collapsible && (
        <button
          type="button"
          className="post-toggle"
          aria-expanded={expanded}
          aria-controls={textId}
          onClick={() => setExpanded(e => !e)}
        >
          {expanded ? 'Show less' : 'Show more'}
          <ChevronDown size={14} className={expanded ? 'post-toggle-icon-open' : ''} />
        </button>
      )}

      <footer className="post-footer">
        {post.tags && post.tags.length > 0 && (
          <div className="post-tags">
            {post.tags.map(tag => (
              <span key={tag} className="post-tag">{tag}</span>
            ))}
          </div>
        )}
        <a
          href={post.url}
          target="_blank"
          rel="noopener noreferrer"
          className="post-link"
        >
          View on LinkedIn
          <ExternalLink size={13} />
        </a>
      </footer>
    </article>
  );
};

const LinkedInPosts = () => {
  if (posts.length === 0) return null;

  return (
    <section id="posts" className="posts">
      <div className="posts-container">
        <div className="posts-header">
          <p className="posts-eyebrow">From LinkedIn</p>
          <h2 className="posts-title">Recent Posts</h2>
          <p className="posts-subtitle">Short notes on what I&apos;m building and learning</p>
        </div>

        <div className="posts-grid">
          {posts.map((post, index) => (
            <PostCard key={post.id} post={post} index={index} />
          ))}
        </div>

        <div className="posts-cta">
          <a
            href="https://www.linkedin.com/in/abishekmosesraj/recent-activity/all/"
            target="_blank"
            rel="noopener noreferrer"
            className="view-all-link"
          >
            <BrandIcon name="linkedin" size={20} className="linkedin-icon" />
            <span>See All Posts on LinkedIn</span>
            <ExternalLink size={14} className="external-icon" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default LinkedInPosts;
