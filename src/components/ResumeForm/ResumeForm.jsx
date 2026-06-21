import React, { useState } from 'react';
import InputField from '../common/InputField';
import SectionWrapper from '../common/SectionWrapper';
import './ResumeForm.css';

/**
 * Resume form component with collapsible sections.
 * Handles all form state updates and passes changes up via setResumeData.
 *
 * @param {object} props
 * @param {object} props.resumeData - Current resume data
 * @param {function} props.setResumeData - State updater function
 */
const ResumeForm = ({ resumeData, setResumeData }) => {
  const [skillInput, setSkillInput] = useState('');

  // ---------- Generic Field Updaters ----------

  /** Update a nested field within personalInfo */
  const updatePersonalInfo = (field, value) => {
    setResumeData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }));
  };

  /** Update the professional summary */
  const updateSummary = (value) => {
    setResumeData((prev) => ({ ...prev, summary: value }));
  };

  /** Update a field within a specific entry in an array section (education, experience, projects) */
  const updateArrayEntry = (section, id, field, value) => {
    setResumeData((prev) => ({
      ...prev,
      [section]: prev[section].map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  /** Add a new blank entry to an array section */
  const addEntry = (section, template) => {
    setResumeData((prev) => ({
      ...prev,
      [section]: [...prev[section], { ...template, id: crypto.randomUUID() }],
    }));
  };

  /** Remove an entry from an array section (minimum 1 entry) */
  const removeEntry = (section, id) => {
    setResumeData((prev) => ({
      ...prev,
      [section]: prev[section].length > 1
        ? prev[section].filter((item) => item.id !== id)
        : prev[section],
    }));
  };

  // ---------- Skills Handlers ----------

  /** Add a skill tag */
  const addSkill = () => {
    const trimmed = skillInput.trim();
    if (trimmed && !resumeData.skills.includes(trimmed)) {
      setResumeData((prev) => ({
        ...prev,
        skills: [...prev.skills, trimmed],
      }));
      setSkillInput('');
    }
  };

  /** Remove a skill tag by index */
  const removeSkill = (index) => {
    setResumeData((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index),
    }));
  };

  /** Handle Enter key on skills input */
  const handleSkillKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    }
  };

  // ---------- Entry Templates ----------
  const educationTemplate = {
    institution: '',
    degree: '',
    field: '',
    startDate: '',
    endDate: '',
    description: '',
  };

  const experienceTemplate = {
    company: '',
    position: '',
    startDate: '',
    endDate: '',
    description: '',
  };

  const projectTemplate = {
    name: '',
    technologies: '',
    description: '',
    link: '',
  };

  return (
    <div className="resume-form">
      {/* ======== Personal Information ======== */}
      <SectionWrapper title="Personal Information" icon="👤" defaultOpen={true}>
        <InputField
          label="Full Name"
          name="fullName"
          value={resumeData.personalInfo.fullName}
          onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
          placeholder="Enter your full name"
        />
        <div className="form-row">
          <InputField
            label="Email Address"
            name="email"
            type="email"
            value={resumeData.personalInfo.email}
            onChange={(e) => updatePersonalInfo('email', e.target.value)}
            placeholder="Enter your email address"
          />
          <InputField
            label="Phone Number"
            name="phone"
            type="tel"
            value={resumeData.personalInfo.phone}
            onChange={(e) => updatePersonalInfo('phone', e.target.value)}
            placeholder="Enter your phone number"
          />
        </div>
      </SectionWrapper>

      {/* ======== Professional Summary ======== */}
      <SectionWrapper title="Professional Summary" icon="📋" defaultOpen={true}>
        <InputField
          label="Summary"
          name="summary"
          textarea
          rows={4}
          value={resumeData.summary}
          onChange={(e) => updateSummary(e.target.value)}
          placeholder="Write a brief professional summary highlighting your key strengths and career objectives..."
        />
      </SectionWrapper>

      {/* ======== Work Experience ======== */}
      <SectionWrapper title="Work Experience" icon="💼" defaultOpen={true}>
        <div className="entry-group">
          {resumeData.experience.map((exp, index) => (
            <div key={exp.id} className="entry-card">
              <div className="entry-card-header">
                <span className="entry-card-number">Experience {index + 1}</span>
                {resumeData.experience.length > 1 && (
                  <button
                    className="remove-entry-btn"
                    onClick={() => removeEntry('experience', exp.id)}
                    type="button"
                  >
                    ✕ Remove
                  </button>
                )}
              </div>
              <div className="form-row">
                <InputField
                  label="Job Title / Position"
                  name={`exp-position-${exp.id}`}
                  value={exp.position}
                  onChange={(e) => updateArrayEntry('experience', exp.id, 'position', e.target.value)}
                  placeholder="Enter your position"
                />
                <InputField
                  label="Company"
                  name={`exp-company-${exp.id}`}
                  value={exp.company}
                  onChange={(e) => updateArrayEntry('experience', exp.id, 'company', e.target.value)}
                  placeholder="Enter company name"
                />
              </div>
              <div className="form-row">
                <InputField
                  label="Start Date"
                  name={`exp-start-${exp.id}`}
                  value={exp.startDate}
                  onChange={(e) => updateArrayEntry('experience', exp.id, 'startDate', e.target.value)}
                  placeholder="Enter start date"
                />
                <InputField
                  label="End Date"
                  name={`exp-end-${exp.id}`}
                  value={exp.endDate}
                  onChange={(e) => updateArrayEntry('experience', exp.id, 'endDate', e.target.value)}
                  placeholder="Enter end date"
                />
              </div>
              <InputField
                label="Description"
                name={`exp-desc-${exp.id}`}
                textarea
                rows={3}
                value={exp.description}
                onChange={(e) => updateArrayEntry('experience', exp.id, 'description', e.target.value)}
                placeholder="Describe your key responsibilities and achievements..."
              />
            </div>
          ))}
          <button
            className="add-entry-btn"
            onClick={() => addEntry('experience', experienceTemplate)}
            type="button"
          >
            + Add Experience
          </button>
        </div>
      </SectionWrapper>

      {/* ======== Education ======== */}
      <SectionWrapper title="Education" icon="🎓" defaultOpen={true}>
        <div className="entry-group">
          {resumeData.education.map((edu, index) => (
            <div key={edu.id} className="entry-card">
              <div className="entry-card-header">
                <span className="entry-card-number">Education {index + 1}</span>
                {resumeData.education.length > 1 && (
                  <button
                    className="remove-entry-btn"
                    onClick={() => removeEntry('education', edu.id)}
                    type="button"
                  >
                    ✕ Remove
                  </button>
                )}
              </div>
              <InputField
                label="Institution"
                name={`edu-institution-${edu.id}`}
                value={edu.institution}
                onChange={(e) => updateArrayEntry('education', edu.id, 'institution', e.target.value)}
                placeholder="Enter institution name"
              />
              <div className="form-row">
                <InputField
                  label="Degree"
                  name={`edu-degree-${edu.id}`}
                  value={edu.degree}
                  onChange={(e) => updateArrayEntry('education', edu.id, 'degree', e.target.value)}
                  placeholder="Enter degree"
                />
                <InputField
                  label="Field of Study"
                  name={`edu-field-${edu.id}`}
                  value={edu.field}
                  onChange={(e) => updateArrayEntry('education', edu.id, 'field', e.target.value)}
                  placeholder="Enter field of study"
                />
              </div>
              <div className="form-row">
                <InputField
                  label="Start Date"
                  name={`edu-start-${edu.id}`}
                  value={edu.startDate}
                  onChange={(e) => updateArrayEntry('education', edu.id, 'startDate', e.target.value)}
                  placeholder="Enter start date"
                />
                <InputField
                  label="End Date"
                  name={`edu-end-${edu.id}`}
                  value={edu.endDate}
                  onChange={(e) => updateArrayEntry('education', edu.id, 'endDate', e.target.value)}
                  placeholder="Enter end date"
                />
              </div>
              <InputField
                label="Description (optional)"
                name={`edu-desc-${edu.id}`}
                textarea
                rows={2}
                value={edu.description}
                onChange={(e) => updateArrayEntry('education', edu.id, 'description', e.target.value)}
                placeholder="e.g. GPA 3.9, Dean's List, relevant coursework..."
              />
            </div>
          ))}
          <button
            className="add-entry-btn"
            onClick={() => addEntry('education', educationTemplate)}
            type="button"
          >
            + Add Education
          </button>
        </div>
      </SectionWrapper>

      {/* ======== Skills ======== */}
      <SectionWrapper title="Skills" icon="⚡" defaultOpen={true}>
        <div className="skills-container">
          <div className="skills-input-row">
            <input
              type="text"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={handleSkillKeyDown}
              placeholder="Type a skill and press Enter..."
              id="skill-input"
            />
            <button
              className="btn btn-primary btn-sm"
              onClick={addSkill}
              type="button"
              disabled={!skillInput.trim()}
            >
              Add
            </button>
          </div>
          {resumeData.skills.length > 0 && (
            <div className="skills-tags">
              {resumeData.skills.map((skill, index) => (
                <span key={index} className="skill-tag">
                  {skill}
                  <button
                    className="skill-tag-remove"
                    onClick={() => removeSkill(index)}
                    type="button"
                    aria-label={`Remove ${skill}`}
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>
          )}
          <p className="skills-hint">
            💡 Press Enter or click Add to insert skills. Click ✕ to remove.
          </p>
        </div>
      </SectionWrapper>

      {/* ======== Projects ======== */}
      <SectionWrapper title="Projects" icon="🚀" defaultOpen={false}>
        <div className="entry-group">
          {resumeData.projects.map((proj, index) => (
            <div key={proj.id} className="entry-card">
              <div className="entry-card-header">
                <span className="entry-card-number">Project {index + 1}</span>
                {resumeData.projects.length > 1 && (
                  <button
                    className="remove-entry-btn"
                    onClick={() => removeEntry('projects', proj.id)}
                    type="button"
                  >
                    ✕ Remove
                  </button>
                )}
              </div>
              <div className="form-row">
                <InputField
                  label="Project Name"
                  name={`proj-name-${proj.id}`}
                  value={proj.name}
                  onChange={(e) => updateArrayEntry('projects', proj.id, 'name', e.target.value)}
                  placeholder="Enter project name"
                />
                <InputField
                  label="Technologies Used"
                  name={`proj-tech-${proj.id}`}
                  value={proj.technologies}
                  onChange={(e) => updateArrayEntry('projects', proj.id, 'technologies', e.target.value)}
                  placeholder="Enter technologies used"
                />
              </div>
              <InputField
                label="Description"
                name={`proj-desc-${proj.id}`}
                textarea
                rows={3}
                value={proj.description}
                onChange={(e) => updateArrayEntry('projects', proj.id, 'description', e.target.value)}
                placeholder="Describe the project, its purpose, and your contributions..."
              />
              <InputField
                label="Project Link (optional)"
                name={`proj-link-${proj.id}`}
                value={proj.link}
                onChange={(e) => updateArrayEntry('projects', proj.id, 'link', e.target.value)}
                placeholder="Enter project link"
              />
            </div>
          ))}
          <button
            className="add-entry-btn"
            onClick={() => addEntry('projects', projectTemplate)}
            type="button"
          >
            + Add Project
          </button>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default ResumeForm;
