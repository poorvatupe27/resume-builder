import React, { useState, useRef } from 'react';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import ResumeForm from './components/ResumeForm/ResumeForm';
import ResumePreview from './components/ResumePreview/ResumePreview';
import Button from './components/common/Button';
import './App.css';

/**
 * Initial state for the resume data model.
 * Each array section starts with one empty entry.
 */
const createInitialData = () => ({
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
  },
  summary: '',
  education: [
    {
      id: crypto.randomUUID(),
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      description: '',
    },
  ],
  skills: [],
  experience: [
    {
      id: crypto.randomUUID(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      description: '',
    },
  ],
  projects: [
    {
      id: crypto.randomUUID(),
      name: '',
      technologies: '',
      description: '',
      link: '',
    },
  ],
});

/**
 * Main Application Component.
 * Manages resume data state, PDF generation, and layout orchestration.
 */
function App() {
  const [resumeData, setResumeData] = useState(createInitialData);
  const [activeView, setActiveView] = useState('form'); // 'form' | 'preview' (mobile toggle)
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const previewRef = useRef(null);

  /**
   * Generate and download the resume as a PDF using html2pdf.js.
   * Dynamically imports the library for code-splitting.
   */
  const handleDownloadPDF = async () => {
    if (!previewRef.current || isGeneratingPDF) return;

    setIsGeneratingPDF(true);

    try {
      // Dynamic import for code-splitting
      const html2pdf = (await import('html2pdf.js')).default;

      const element = previewRef.current;
      const fullName = resumeData.personalInfo.fullName || 'Resume';
      const filename = `${fullName.replace(/\s+/g, '_')}_Resume.pdf`;

      const options = {
        margin: 0,
        filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          letterRendering: true,
          logging: false,
        },
        jsPDF: {
          unit: 'mm',
          format: 'a4',
          orientation: 'portrait',
        },
      };

      await html2pdf().set(options).from(element).save();
    } catch (error) {
      console.error('PDF generation failed:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  /**
   * Reset all form data to initial empty state.
   */
  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      setResumeData(createInitialData());
    }
  };

  return (
    <div className="app">
      <Header />

      <main className="app-main">
        {/* Mobile view toggle buttons */}
        <div className="mobile-toggle">
          <button
            className={`mobile-toggle-btn ${activeView === 'form' ? 'active' : ''}`}
            onClick={() => setActiveView('form')}
            type="button"
          >
            ✏️ Edit Resume
          </button>
          <button
            className={`mobile-toggle-btn ${activeView === 'preview' ? 'active' : ''}`}
            onClick={() => setActiveView('preview')}
            type="button"
          >
            👁️ Preview
          </button>
        </div>

        {/* Split-panel layout */}
        <div className="app-content">
          {/* Left Panel: Form */}
          <div className={`form-panel ${activeView === 'preview' ? 'hidden' : ''}`}>
            <ResumeForm resumeData={resumeData} setResumeData={setResumeData} />
          </div>

          {/* Right Panel: Preview */}
          <div className={`preview-panel ${activeView === 'form' ? 'hidden' : ''}`}>
            {/* Action buttons */}
            <div className="preview-actions">
              <Button
                variant="gradient"
                onClick={handleDownloadPDF}
                disabled={isGeneratingPDF}
                icon={isGeneratingPDF ? '⏳' : '📥'}
              >
                {isGeneratingPDF ? 'Generating PDF...' : 'Download Resume'}
              </Button>
              <Button
                variant="secondary"
                onClick={handleClearAll}
                icon="🗑️"
                size="sm"
              >
                Clear All
              </Button>
            </div>

            {/* Resume preview (PDF target) */}
            <div className="preview-wrapper">
              <ResumePreview resumeData={resumeData} ref={previewRef} />
            </div>
          </div>
        </div>
      </main>

      <Footer
        creatorName="Poorva Tupe"
        creatorEmail="poorvatupe27@gmail.com"
      />
    </div>
  );
}

export default App;
