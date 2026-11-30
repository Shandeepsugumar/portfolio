import React, { useRef, useState, useEffect } from 'react';
import { FaExternalLinkAlt, FaGithub, FaSearch, FaArrowLeft, FaArrowRight, FaEllipsisV } from 'react-icons/fa';
import './projects.css';

/**
 * Reusable Mac Browser Window Component
 * Renders an authentic macOS Safari/Chrome style browser window in HTML/CSS
 * with a 50/50 split content area (iframe/screenshot preview + project dossier).
 *
 * Automatically scales the iframe preview to fill the full pane height and width
 * without stretching or distortion by adjusting the virtual viewport height.
 */
export default function MacBrowserWindow({ project, isActive, shouldLoadIframe }) {
  const previewContainerRef = useRef(null);
  const [iframeDimensions, setIframeDimensions] = useState({
    scale: 0.4,
    virtualWidth: 1280,
    virtualHeight: 800,
  });

  // Calculate iframe scale and matching virtual height to eliminate dark bands
  useEffect(() => {
    const el = previewContainerRef.current;
    if (!el) return;

    const updateScale = () => {
      const containerWidth = el.clientWidth;
      const containerHeight = el.clientHeight;
      if (containerWidth > 0 && containerHeight > 0) {
        // Base desktop resolution is 1280px wide
        const baseWidth = 1280;
        const scale = containerWidth / baseWidth;
        // Increase the virtual viewport height to match the pane's shape instead of stretching
        const virtualHeight = Math.max(600, Math.round(containerHeight / scale));
        setIframeDimensions({
          scale,
          virtualWidth: baseWidth,
          virtualHeight,
        });
      }
    };

    updateScale();

    const resizeObserver = new ResizeObserver(() => {
      updateScale();
    });

    resizeObserver.observe(el);
    return () => resizeObserver.disconnect();
  }, []);

  const displayUrl = project.url
    ? project.url.replace(/^https?:\/\//, '')
    : project.id + '.internal';

  return (
    <div
      className="mac-browser-window"
      inert={!isActive ? '' : undefined}
      aria-hidden={!isActive}
    >
      {/* Mac Browser Top Chrome / Header */}
      <div className="mac-browser-header">
        <div className="mac-window-controls">
          <span className="mac-dot mac-dot-red" aria-hidden="true" />
          <span className="mac-dot mac-dot-yellow" aria-hidden="true" />
          <span className="mac-dot mac-dot-green" aria-hidden="true" />
        </div>

        <div className="mac-nav-arrows">
          <button className="mac-nav-btn" aria-label="Back" type="button" tabIndex={-1}>
            <FaArrowLeft size={11} />
          </button>
          <button className="mac-nav-btn" aria-label="Forward" type="button" tabIndex={-1}>
            <FaArrowRight size={11} />
          </button>
        </div>

        <div className="mac-address-bar">
          <span className="mac-url-text">{displayUrl}</span>
          <FaSearch className="mac-search-icon" size={12} />
        </div>

        <div className="mac-menu-actions">
          <button className="mac-menu-btn" aria-label="Menu" type="button" tabIndex={-1}>
            <FaEllipsisV size={13} />
          </button>
        </div>
      </div>

      {/* Mac Browser Content Canvas (Split 50 / 50) */}
      <div className="mac-browser-body">
        {/* Left Half: Scaled Preview or Screenshot Fallback */}
        <div className="mac-preview-pane" ref={previewContainerRef}>
          {project.allowEmbed && project.url ? (
            shouldLoadIframe ? (
              <div
                className="mac-iframe-wrapper"
                style={{
                  width: `${iframeDimensions.virtualWidth}px`,
                  height: `${iframeDimensions.virtualHeight}px`,
                  transform: `scale(${iframeDimensions.scale})`,
                  transformOrigin: 'top left',
                }}
              >
                <iframe
                  src={project.url}
                  title={`${project.title} Live Preview`}
                  tabIndex={-1}
                  loading="lazy"
                  className="mac-preview-iframe"
                  style={{
                    width: `${iframeDimensions.virtualWidth}px`,
                    height: `${iframeDimensions.virtualHeight}px`,
                    pointerEvents: 'none',
                    border: 'none',
                    display: 'block',
                  }}
                />
              </div>
            ) : (
              <div className="mac-preview-placeholder">
                <span className="mac-placeholder-label">Loading preview...</span>
              </div>
            )
          ) : (
            <div className="mac-preview-placeholder">
              <span className="mac-placeholder-label">Screenshot coming soon</span>
            </div>
          )}
        </div>

        {/* Right Half: Project Dossier */}
        <div className="mac-details-pane">
          <div className="mac-details-content">
            <div className="mac-project-meta">
              <span className="mac-category-badge">{project.category}</span>
              <h3 className="mac-project-title">{project.title}</h3>
              <p className="mac-project-description">{project.description}</p>
            </div>

            <div className="mac-info-block">
              <h4 className="mac-info-heading">Problem It Solves</h4>
              <p className="mac-info-text">{project.problem}</p>
            </div>

            <div className="mac-info-block">
              <h4 className="mac-info-heading">Key Features</h4>
              <ul className="mac-features-list">
                {project.features.map((feat, index) => (
                  <li key={index} className="mac-feature-item">
                    {feat}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mac-tags-row">
              {project.techStack.map((tech) => (
                <span key={tech} className="mac-tech-tag">
                  {tech}
                </span>
              ))}
            </div>

            <div className="mac-actions-row">
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mac-btn mac-btn-primary"
                >
                  <FaExternalLinkAlt size={12} style={{ marginRight: '6px' }} />
                  Live Demo
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mac-btn mac-btn-secondary"
                >
                  <FaGithub size={14} style={{ marginRight: '6px' }} />
                  GitHub
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
