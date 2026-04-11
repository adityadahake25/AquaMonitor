import "./FarmerSupport.css";

export default function FarmerSupport() {
  const schemes = [
    {
      title: "Pradhan Mantri Matsya Sampada Yojana (PMMSY)",
      img: "https://d18x2uyjeekruj.cloudfront.net/wp-content/uploads/2023/09/matsya-sampada.jpg",
      desc: "A flagship scheme for boosting fish production and infrastructure.",
      benefit: "Subsidy for aerators, ponds, cold storage, and transport.",
      apply: "Apply through fisheries department or official portal.",
    },
    {
      title: "Blue Revolution Scheme",
      img: "https://tractorkarvan.com/storage/images/Blogs/blue-revolution-scheme/blur-revulation-in-india.jpg",
      desc: "Focuses on sustainable development of fisheries sector.",
      benefit: "Funding support for fish farming equipment and expansion.",
      apply: "Apply through state fisheries office.",
    },
    {
      title: "Kisan Credit Card (KCC)",
      img: "https://www.bankersadda.com/wp-content/uploads/multisite/2022/09/24143121/Kisan-Credit-Card.png",
      desc: "Provides easy credit access to farmers for agricultural needs.",
      benefit: "Low-interest loans for aquaculture and farm expenses.",
      apply: "Apply through nearby banks.",
    },
  ];

  return (
    <div className="support-page">
      <div className="support-header">
        <h2>Farmer Support</h2>
        <p>Government schemes & resources for fish farmers</p>
      </div>

      <div className="scheme-grid">
        {schemes.map((s, i) => (
          <div key={i} className="scheme-card">
            {/* IMAGE */}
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
                <p>{s.apply}</p>
              </div>

              <button className="apply-btn">Learn More</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
