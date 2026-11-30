/* eslint-disable no-unused-vars */
import React, { useRef, useState, useEffect, useCallback, useMemo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { featuredProjects } from '../data/projectsData.js';
import MacBrowserWindow from './MacBrowserWindow.jsx';
import './projects.css';

/**
 * Builds symmetric hold-and-slide mapping for Framer Motion track transform.
 * Gives each project a stillness plateau (rest phase) and a smooth gliding transition.
 */
function buildTrackMapping(count) {
  if (count <= 1) {
    return {
      inputs: [0, 1],
      outputs: ['0%', '0%'],
    };
  }

  const inputs = [];
  const outputs = [];
  const numTransitions = count - 1;
  const step = 1 / numTransitions;
  const holdMargin = step * 0.16; // 16% of step width for resting plateau

  for (let i = 0; i < count; i++) {
    const slideOffset = `-${i * 100}%`;
    if (i === 0) {
      inputs.push(0);
      outputs.push(slideOffset);
      inputs.push(holdMargin);
      outputs.push(slideOffset);
    } else if (i === count - 1) {
      inputs.push(1 - holdMargin);
      outputs.push(slideOffset);
      inputs.push(1);
      outputs.push(slideOffset);
    } else {
      const center = i * step;
      inputs.push(center - holdMargin);
      outputs.push(slideOffset);
      inputs.push(center + holdMargin);
      outputs.push(slideOffset);
    }
  }

  return { inputs, outputs };
}

/**
 * Builds scale and opacity transforms for an individual window card.
 * - Outgoing window: scale 1 -> 0.9, opacity 1 -> 0.3
 * - Incoming window: scale 0.9 -> 1, opacity 0.3 -> 1
 * - Scrolling up reverses this exactly.
 * - Project held still during the plateau at scale 1 and opacity 1.
 */
function buildWindowTransform(index, count) {
  if (count <= 1) {
    return {
      inputs: [0, 1],
      scales: [1, 1],
      opacities: [1, 1],
    };
  }

  const step = 1 / (count - 1);
  const hold = step * 0.16;
  const pts = {};

  const center = index * step;
  const tCenterLeft = Math.max(0, center - hold);
  const tCenterRight = Math.min(1, center + hold);

  pts[tCenterLeft] = [1.0, 1.0];
  pts[tCenterRight] = [1.0, 1.0];

  // Incoming transition
  if (index > 0) {
    const prevCenter = (index - 1) * step;
    const tIncomingStart = prevCenter + hold;
    pts[tIncomingStart] = [0.9, 0.3];

    if (prevCenter > 0) {
      const tPrevHoldStart = Math.max(0, prevCenter - hold);
      pts[tPrevHoldStart] = [0.9, 0.0];
    }
    if (!(0 in pts)) {
      pts[0] = [0.9, 0.0];
    }
  } else {
    pts[0] = [1.0, 1.0];
  }

  // Outgoing transition
  if (index < count - 1) {
    const nextCenter = (index + 1) * step;
    const tOutgoingEnd = nextCenter - hold;
    pts[tOutgoingEnd] = [0.9, 0.3];

    if (nextCenter < 1) {
      const tNextHoldEnd = Math.min(1, nextCenter + hold);
      pts[tNextHoldEnd] = [0.9, 0.0];
    }
    if (!(1 in pts)) {
      pts[1] = [0.9, 0.0];
    }
  } else {
    pts[1] = [1.0, 1.0];
  }

  const sortedKeys = Object.keys(pts)
    .map(Number)
    .sort((a, b) => a - b);

  const inputs = [];
  const scales = [];
  const opacities = [];

  for (const k of sortedKeys) {
    if (inputs.length === 0 || k - inputs[inputs.length - 1] > 0.0001) {
      inputs.push(k);
      scales.push(pts[k][0]);
      opacities.push(pts[k][1]);
    }
  }

  return { inputs, scales, opacities };
}

/**
 * Slide component representing a full-width slide with centered Mac window.
 * Calls useTransform at the top level per slide to comply with React hook rules.
 */
function ProjectSlide({
  project,
  index,
  count,
  scrollYProgress,
  prefersReducedMotion,
  isActive,
  shouldLoadIframe,
}) {
  const transformConfig = useMemo(() => {
    return buildWindowTransform(index, count);
  }, [index, count]);

  const scale = useTransform(scrollYProgress, transformConfig.inputs, transformConfig.scales);
  const opacity = useTransform(scrollYProgress, transformConfig.inputs, transformConfig.opacities);

  return (
    <div className="projects-slide-item">
      <motion.div
        className="projects-window-motion-wrapper"
        style={{
          scale: prefersReducedMotion ? 1 : scale,
          opacity: prefersReducedMotion ? (isActive ? 1 : 0) : opacity,
        }}
      >
        <MacBrowserWindow
          project={project}
          isActive={isActive}
          shouldLoadIframe={shouldLoadIframe}
        />
      </motion.div>
    </div>
  );
}

/**
 * Projects Section with Scroll-Controlled Horizontal Window Transition
 * Features:
 * - Full-width slides with centered Mac window
 * - Clear gap between neighbouring windows (never touch)
 * - Clipping at screen edges, each window keeping rounded corners, border, and shadow
 * - Outgoing: slide left, scale 1 -> 0.9, fade to 0.3
 * - Incoming: slide from right, scale 0.9 -> 1, fade to 1
 * - Exact reversible transition when scrolling up
 * - Hold plateaus at project stations
 * - Unified easing (0.75s) when snapping or clicking buttons/dots
 * - Zero jitter / fighting between Lenis, snapping, and Framer Motion
 * - Neighbouring iframe previews pre-loaded to prevent blank flashes
 */
export default function ProjectsSection() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const isNavigatingRef = useRef(false);

  // Check user preference for reduced motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Framer Motion scroll tracking over the tall outer container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Calculate active project index from scroll progress
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      const count = featuredProjects.length;
      const index = Math.min(count - 1, Math.max(0, Math.round(latest * (count - 1))));
      setActiveIndex(index);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  // Framer Motion horizontal track transform with hold plateaus
  const trackMapping = useMemo(() => buildTrackMapping(featuredProjects.length), []);
  const trackX = useTransform(scrollYProgress, trackMapping.inputs, trackMapping.outputs);

  // Single unified navigation handler used by arrow buttons, dot pills, and snapping
  // Duration: 0.75s, single smooth easing curve
  const scrollToProject = useCallback((index) => {
    const container = containerRef.current;
    if (!container) return;

    const count = featuredProjects.length;
    const clampedIndex = Math.min(count - 1, Math.max(0, index));
    const containerTop = container.offsetTop;
    const totalScrollableHeight = container.offsetHeight - window.innerHeight;
    const targetY = containerTop + (clampedIndex / (count - 1)) * totalScrollableHeight;

    isNavigatingRef.current = true;

    if (window.lenis) {
      window.lenis.scrollTo(targetY, {
        duration: 0.75,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        onComplete: () => {
          setTimeout(() => {
            isNavigatingRef.current = false;
          }, 50);
        },
      });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
      setTimeout(() => {
        isNavigatingRef.current = false;
      }, 750);
    }
  }, []);

  // Debounced snap-to-nearest when scrolling pauses midway
  // Settles cleanly on one full project without fighting natural scroll or Lenis
  useEffect(() => {
    if (window.innerWidth <= 768) return;

    let snapTimer = null;

    const onUserInteraction = () => {
      if (snapTimer) {
        clearTimeout(snapTimer);
        snapTimer = null;
      }
    };

    const handleScrollSnap = () => {
      if (isNavigatingRef.current) return;

      if (snapTimer) clearTimeout(snapTimer);
      snapTimer = setTimeout(() => {
        if (isNavigatingRef.current) return;

        const container = containerRef.current;
        if (!container) return;

        const containerTop = container.offsetTop;
        const totalScrollableHeight = container.offsetHeight - window.innerHeight;
        const currentY = window.scrollY;

        // Only snap when comfortably inside the section (prevents snapping at section boundaries)
        const isStrictlyInside =
          currentY > containerTop + 25 && currentY < containerTop + totalScrollableHeight - 25;
        if (!isStrictlyInside) return;

        const progress = (currentY - containerTop) / totalScrollableHeight;
        const count = featuredProjects.length;
        const step = 1 / (count - 1);
        const nearestIndex = Math.min(count - 1, Math.max(0, Math.round(progress * (count - 1))));
        const targetProgress = nearestIndex * step;
        const targetY = containerTop + targetProgress * totalScrollableHeight;

        // If not already settled in the resting plateau
        if (Math.abs(currentY - targetY) > 12) {
          scrollToProject(nearestIndex);
        }
      }, 200);
    };

    window.addEventListener('wheel', onUserInteraction, { passive: true });
    window.addEventListener('touchstart', onUserInteraction, { passive: true });
    window.addEventListener('scroll', handleScrollSnap, { passive: true });

    return () => {
      window.removeEventListener('wheel', onUserInteraction);
      window.removeEventListener('touchstart', onUserInteraction);
      window.removeEventListener('scroll', handleScrollSnap);
      if (snapTimer) clearTimeout(snapTimer);
    };
  }, [scrollToProject]);

  // Keyboard navigation when section is in view
  useEffect(() => {
    const handleKeyDown = (e) => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const isInView = rect.top <= 100 && rect.bottom >= window.innerHeight - 100;
      if (!isInView) return;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        if (activeIndex < featuredProjects.length - 1) {
          e.preventDefault();
          scrollToProject(activeIndex + 1);
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        if (activeIndex > 0) {
          e.preventDefault();
          scrollToProject(activeIndex - 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, scrollToProject]);

  return (
    <section id="projects" className="projects-showcase-section" ref={containerRef}>
      {/* Sticky Viewport Container - Pins strictly to top: 0; height: 100vh; clips only at screen edges */}
      <div className="projects-sticky-viewport">
        <div className="projects-header-wrapper">
          <h2 className="projects-main-title">Featured Projects</h2>
          <p className="projects-subtitle">
            Explore live interactive web apps and AI systems in a desktop browser environment
          </p>
        </div>

        {/* Mac Browser Deck - Full width viewport track */}
        <div className="projects-deck-container">
          <motion.div
            className="projects-horizontal-track"
            style={{ x: prefersReducedMotion ? `-${activeIndex * 100}%` : trackX }}
          >
            {featuredProjects.map((project, index) => {
              const isActive = index === activeIndex;
              // Preload neighbouring previews before they slide in to prevent blank flashes
              const shouldLoadIframe = Math.abs(index - activeIndex) <= 1;

              return (
                <ProjectSlide
                  key={project.id}
                  project={project}
                  index={index}
                  count={featuredProjects.length}
                  scrollYProgress={scrollYProgress}
                  prefersReducedMotion={prefersReducedMotion}
                  isActive={isActive}
                  shouldLoadIframe={shouldLoadIframe}
                />
              );
            })}
          </motion.div>
        </div>

        {/* Slide Controls & Progress Indicator */}
        <div className="projects-controls-bar">
          <button
            className="projects-nav-arrow prev"
            type="button"
            onClick={() => scrollToProject(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous project"
          >
            ‹
          </button>

          <div className="projects-dots-group" role="tablist" aria-label="Project slides">
            {featuredProjects.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Go to ${p.title}`}
                className={`projects-dot-pill ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => scrollToProject(idx)}
              >
                <span className="dot-inner" />
              </button>
            ))}
          </div>

          <div className="projects-counter-badge" aria-live="polite">
            <span className="counter-current">{activeIndex + 1}</span>
            <span className="counter-divider">/</span>
            <span className="counter-total">{featuredProjects.length}</span>
          </div>

          <button
            className="projects-nav-arrow next"
            type="button"
            onClick={() => scrollToProject(activeIndex + 1)}
            disabled={activeIndex === featuredProjects.length - 1}
            aria-label="Next project"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
