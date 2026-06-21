import React, { forwardRef } from 'react';
import './ResumePreview.css';

/**
 * Live resume preview component.
 * Renders the resume data in a professional, print-ready format.
 * Uses forwardRef so the parent can target this element for PDF generation.
 *
 * @param {object} props
 * @param {object} props.resumeData - The complete resume data object
 * @param {React.Ref} ref - Forwarded ref for PDF generation targeting
 */
const ResumePreview = forwardRef(({ resumeData }, ref) => {
  const { personalInfo, summary, education, skills, experience, projects } = resumeData;

  // Check if there's any content entered
  const hasContent =
    personalInfo.fullName ||
    personalInfo.email ||
    personalInfo.phone ||
    summary ||
    education.some((e) => e.institution || e.degree) ||
    skills.length > 0 ||
    experience.some((e) => e.company || e.position) ||
    projects.some((p) => p.name);

  // Show empty state if no data entered
  if (!hasContent) {
    return (
      <div className="resume-preview" ref={ref}>
        <div className="resume-empty">
          <div className="resume-empty-icon">📝</div>
          <h3 className="resume-empty-title">Your Resume Preview</h3>
          <p className="resume-empty-subtitle">
            Start filling in the form on the left to see your resume come to life!
          </p>
        </div>
      </div>
    );
  }

  /**
   * Format date range string from startDate and endDate
   */
  const formatDateRange = (startDate, endDate) => {
    if (!startDate && !endDate) return '';
    const start = startDate || 'Present';
    const end = endDate || 'Present';
    return `${start} — ${end}`;
  };

  return (
    <div className="resume-preview" ref={ref}>
      {/* ---- Header: Name & Contact ---- */}
      {(personalInfo.fullName || personalInfo.email || personalInfo.phone) && (
        <div className="resume-header">
          {personalInfo.fullName && (
            <h1 className="resume-name">{personalInfo.fullName}</h1>
          )}
          <div className="resume-contact">
            {personalInfo.email && (
              <span className="resume-contact-item">
                <span className="resume-contact-icon">✉</span>
                {personalInfo.email}
              </span>
            )}
            {personalInfo.phone && (
              <span className="resume-contact-item">
                <span className="resume-contact-icon">☎</span>
                {personalInfo.phone}
              </span>
            )}
          </div>
        </div>
      )}

      {/* ---- Professional Summary ---- */}
      {summary && (
        <div className="resume-section">
          <h2 className="resume-section-title">Professional Summary</h2>
          <p className="resume-summary-text">{summary}</p>
        </div>
      )}

      {/* ---- Work Experience ---- */}
      {experience.some((e) => e.company || e.position || e.description) && (
        <div className="resume-section">
          <h2 className="resume-section-title">Work Experience</h2>
          {experience
            .filter((e) => e.company || e.position || e.description)
            .map((exp) => (
              <div key={exp.id} className="resume-entry">
                <div className="resume-entry-header">
                  <div>
                    {exp.position && (
                      <div className="resume-entry-title">{exp.position}</div>
                    )}
                    {exp.company && (
                      <div className="resume-entry-subtitle">{exp.company}</div>
                    )}
                  </div>
                  {(exp.startDate || exp.endDate) && (
                    <div className="resume-entry-date">
                      {formatDateRange(exp.startDate, exp.endDate)}
                    </div>
                  )}
                </div>
                {exp.description && (
                  <div className="resume-entry-description">{exp.description}</div>
                )}
              </div>
            ))}
        </div>
      )}

      {/* ---- Education ---- */}
      {education.some((e) => e.institution || e.degree) && (
        <div className="resume-section">
          <h2 className="resume-section-title">Education</h2>
          {education
            .filter((e) => e.institution || e.degree)
            .map((edu) => (
              <div key={edu.id} className="resume-entry">
                <div className="resume-entry-header">
                  <div>
                    {(edu.degree || edu.field) && (
                      <div className="resume-entry-title">
                        {edu.degree}
                        {edu.degree && edu.field ? ' in ' : ''}
                        {edu.field}
                      </div>
                    )}
                    {edu.institution && (
                      <div className="resume-entry-subtitle">{edu.institution}</div>
                    )}
                  </div>
                  {(edu.startDate || edu.endDate) && (
                    <div className="resume-entry-date">
                      {formatDateRange(edu.startDate, edu.endDate)}
                    </div>
                  )}
                </div>
                {edu.description && (
                  <div className="resume-entry-description">{edu.description}</div>
                )}
              </div>
            ))}
        </div>
      )}

      {/* ---- Skills ---- */}
      {skills.length > 0 && (
        <div className="resume-section">
          <h2 className="resume-section-title">Skills</h2>
          <div className="resume-skills-list">
            {skills.map((skill, index) => (
              <span key={index} className="resume-skill-badge">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* ---- Projects ---- */}
      {projects.some((p) => p.name || p.description) && (
        <div className="resume-section">
          <h2 className="resume-section-title">Projects</h2>
          {projects
            .filter((p) => p.name || p.description)
            .map((proj) => (
              <div key={proj.id} className="resume-entry">
                <div className="resume-entry-header">
                  <div>
                    {proj.name && (
                      <div className="resume-entry-title">{proj.name}</div>
                    )}
                    {proj.technologies && (
                      <div className="resume-project-tech">
                        Tech: {proj.technologies}
                      </div>
                    )}
                  </div>
                </div>
                {proj.description && (
                  <div className="resume-entry-description">{proj.description}</div>
                )}
                {proj.link && (
                  <div className="resume-project-link">🔗 {proj.link}</div>
                )}
              </div>
            ))}
        </div>
      )}
    </div>
  );
});

ResumePreview.displayName = 'ResumePreview';

export default ResumePreview;
