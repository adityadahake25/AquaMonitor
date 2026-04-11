import "./SchemeDetails.css";
import {
  ArrowLeft,
  FileText,
  CheckCircle,
  ClipboardList,
  Wallet,
  Target,
  FileCheck,
  Download,
} from "lucide-react";

export default function SchemeDetails({ scheme, setPage }) {
  return (
    <div className="details-page">
      {/* BACK */}
      <button className="back-btn" onClick={() => setPage("support")}>
        <ArrowLeft size={18} /> Back
      </button>

      {/* HEADER */}
      <div className="details-header">
        <img src={scheme.img} alt={scheme.title} />
        <div className="overlay">
          <h1>{scheme.title}</h1>
          <p>{scheme.desc}</p>
        </div>
      </div>

      {/* ✅ APPLY BUTTON (FIXED POSITION) */}
      <div className="apply-container">
        <button
          className="download-btn"
          onClick={() => window.open(scheme.link, "_blank")}
        >
          <Download size={18} />
          Apply Now
        </button>
        <p className="apply-text">{scheme.apply}</p>
      </div>

      {/* INFO */}
      <div className="top-grid">
        <div className="info-card">
          <div className="icon-box green">
            <Wallet size={20} />
          </div>
          <div>
            <h3>Benefits</h3>
            <p>{scheme.benefit}</p>
          </div>
        </div>

        <div className="info-card">
          <div className="icon-box blue">
            <Target size={20} />
          </div>
          <div>
            <h3>Eligibility</h3>
            <p>{scheme.eligibility}</p>
          </div>
        </div>
      </div>

      {/* STEPS */}
      <div className="steps-section">
        <div className="section-title">
          <ClipboardList size={22} />
          <h2>Application Process</h2>
        </div>

        <div className="steps-container">
          {scheme.steps.map((step, i) => (
            <div key={i} className="step-item">
              <CheckCircle size={18} className="step-icon" />
              <div>
                <span className="step-number">Step {i + 1}</span>
                <p>{step}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DOCUMENTS */}
      <div className="docs-section">
        <div className="section-title">
          <FileText size={22} />
          <h2>Required Documents</h2>
        </div>

        <div className="docs-grid">
          {scheme.documents.map((doc, i) => (
            <div key={i} className="doc-card">
              <FileCheck size={18} />
              <span>{doc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
