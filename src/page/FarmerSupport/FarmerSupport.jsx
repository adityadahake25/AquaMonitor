import "./FarmerSupport.css";
import { schemes } from "../data/schemesData";

export default function FarmerSupport({ setPage, setSelectedScheme }) {
  return (
    <div className="support-page">
      <div className="support-header">
        <h2>Farmer Support</h2>
        <p>Government schemes & resources for fish farmers</p>
      </div>

      <div className="scheme-grid">
        {schemes.map((s, i) => (
          <div key={i} className="scheme-card">
            {/* ✅ IMAGE BACK (NO CHANGE) */}
            <div className="scheme-image">
              <img src={s.img} alt={s.title} />
            </div>

            {/* CONTENT */}
            <div className="scheme-content">
              <h3>{s.title}</h3>
              <p className="desc">{s.desc}</p>

              <div className="info-box">
                <strong>Benefit:</strong>
                <p>{s.benefit}</p>
              </div>

              <div className="info-box">
                <strong>How to Apply:</strong>
                <p>{s.apply || "Apply through nearest office or bank."}</p>
              </div>

              {/* ✅ ONLY THIS LOGIC ADDED */}
              <button
                className="apply-btn"
                onClick={() => {
                  setSelectedScheme(s);
                  setPage("schemeDetails");
                }}
              >
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
