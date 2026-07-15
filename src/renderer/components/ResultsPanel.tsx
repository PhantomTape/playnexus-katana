import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel glass-panel">
        <div className="empty-state">
          <div className="empty-icon">🛡️</div>
          <h3>Ready to Scan</h3>
          <p>Configure and start a Nuclei scan to discover vulnerabilities</p>
        </div>
      </div>
    );
  }

  const findingsBySeverity = result.findings?.reduce((acc: any, f: any) => {
    acc[f.severity] = (acc[f.severity] || 0) + 1;
    return acc;
  }, {}) || {};

  return (
    <div className="results-panel glass-panel">
      <div className="results-header">
          <h2 className="panel-title">Nikto Scan Results</h2>
        <div className="scan-info">
          <span className="info-item">
            <span className="info-label">Target:</span>
            <span className="info-value">{result.target}</span>
          </span>
          <span className="info-item">
            <span className="info-label">Findings:</span>
            <span className="info-value">{result.findings?.length || 0}</span>
          </span>
          {result.serverInfo && (
            <span className="info-item">
              <span className="info-label">Server:</span>
              <span className="info-value">{result.serverInfo}</span>
            </span>
          )}
        </div>
        {Object.keys(findingsBySeverity).length > 0 && (
          <div className="severity-summary">
            {Object.entries(findingsBySeverity).map(([sev, count]: [string, any]) => (
              <div key={sev} className={`severity-badge severity-${sev.toLowerCase()}`}>
                <span className="severity-label">{sev}</span>
                <span className="severity-count">{count}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="results-content">
        {result.findings && result.findings.length > 0 ? (
          <div className="findings-list">
            {result.findings.map((finding: any, index: number) => (
              <div key={index} className={`finding-card glass-card severity-${finding.severity}`}>
                <div className="finding-header">
                  <div className="finding-title">
                    <span className="finding-name">{finding.message}</span>
                    <span className={`severity-tag severity-${finding.severity}`}>{finding.severity}</span>
                  </div>
                </div>
                {finding.osvdbId && (
                  <div className="finding-details">
                    <div className="detail-row">
                      <span className="detail-label">OSVDB ID:</span>
                      <span className="detail-value">{finding.osvdbId}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Method:</span>
                      <span className="detail-value">{finding.method}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">URL:</span>
                      <span className="detail-value">{finding.url}</span>
                    </div>
                  </div>
                )}
                {finding.description && (
                  <div className="finding-description">{finding.description}</div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">✅</div>
            <h3>No Issues Found</h3>
            <p>The scan completed successfully with no findings</p>
          </div>
        )}
      </div>
    </div>
  );
};

