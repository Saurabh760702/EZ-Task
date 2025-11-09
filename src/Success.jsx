import { useLocation, useNavigate } from "react-router-dom";
import "./index.css"; // or "./Form.css" if you keep styles there

function Success() {
  const navigate = useNavigate();
  const { state } = useLocation();

  return (
    <div className="success-root">
      <div className="success-card">
        <h2>🎉 Form Submitted Successfully!</h2>
        <p><strong>Name:</strong> {state?.name}</p>
        <p><strong>Email:</strong> {state?.email}</p>
        <p><strong>Phone:</strong> {state?.phone}</p>
        <p><strong>Message:</strong> {state?.message}</p>

        <div className="actions">
          <button onClick={() => navigate("/")}>Back to Home</button>
        </div>
      </div>
    </div>
  );
}

export default Success;
