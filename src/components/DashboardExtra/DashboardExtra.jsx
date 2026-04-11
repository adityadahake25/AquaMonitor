import {
  Brain,
  AlertTriangle,
  Activity,
  CheckCircle,
  TrendingUp,
} from "lucide-react";
import "./DashboardExtra.css";

export default function DashboardExtra() {
  return (
    <div className="extra-container">
      {/* LEFT: AI INSIGHTS */}
      <div className="panel">
        <div className="panel-title">
          <Brain size={18} /> AI Insights
        </div>

        <div className="insight-card blue">
          <CheckCircle size={18} />
          <div>
            <h4>Water quality stable</h4>
            <p>Parameters have been within optimal range for last 6 hours</p>
          </div>
        </div>

        <div className="insight-card orange">
          <TrendingUp size={18} />
          <div>
            <h4>Turbidity slightly increasing</h4>
            <p>Check filtration system & feeding distribution</p>
          </div>
        </div>

        <div className="insight-card green">
          <CheckCircle size={18} />
          <div>
            <h4>No immediate risk detected</h4>
            <p>All parameters are within safe limits</p>
          </div>
        </div>
      </div>

      {/* CENTER: ALERTS */}
      <div className="panel">
        <div className="panel-title">
          <AlertTriangle size={18} /> Recent Alerts
        </div>

        <div className="alert-item warning">
          <span className="dot orange"></span>
          <div>
            <h4>Turbidity slightly above threshold</h4>
            <p>22.4 NTU</p>
          </div>
        </div>

        <div className="alert-item warning">
          <span className="dot orange"></span>
          <div>
            <h4>Temperature approaching upper limit</h4>
            <p>30.2°C</p>
          </div>
        </div>

        <div className="alert-item danger">
          <span className="dot red"></span>
          <div>
            <h4>pH dropped below safe range</h4>
            <p>6.2</p>
          </div>
        </div>

        <div className="alert-item danger">
          <span className="dot red"></span>
          <div>
            <h4>High turbidity detected</h4>
            <p>25.1 NTU</p>
          </div>
        </div>
      </div>

      {/* RIGHT: ACTIVITY TIMELINE */}
      <div className="panel">
        <div className="panel-title">
          <Activity size={18} /> Activity Timeline
        </div>

        <div className="timeline">
          <div className="timeline-item">
            <span className="timeline-dot blue"></span>
            <div>
              <h4>Pump activated automatically</h4>
              <p>2 min ago</p>
            </div>
          </div>

          <div className="timeline-item">
            <span className="timeline-dot orange"></span>
            <div>
              <h4>Sensor calibration completed</h4>
              <p>15 min ago</p>
            </div>
          </div>

          <div className="timeline-item">
            <span className="timeline-dot green"></span>
            <div>
              <h4>Water quality check passed</h4>
              <p>1 hour ago</p>
            </div>
          </div>

          <div className="timeline-item">
            <span className="timeline-dot blue"></span>
            <div>
              <h4>Aerator switched to auto mode</h4>
              <p>3 hours ago</p>
            </div>
          </div>

          <div className="timeline-item">
            <span className="timeline-dot green"></span>
            <div>
              <h4>Turbidity alert resolved</h4>
              <p>5 hours ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
