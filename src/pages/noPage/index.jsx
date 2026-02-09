import { Link } from "react-router-dom";

export default function NoPage() {
  return (
    <div className="flex flex-column align-items-center justify-content-center h-full">
      <h1>404</h1>
      <p>Page Not Found</p>

      <Link to="/dashboard" className="p-button p-button-primary">
        Go to Dashboard
      </Link>
    </div>
  );
}
