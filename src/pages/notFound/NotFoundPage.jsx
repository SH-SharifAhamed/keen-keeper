import { Link } from "react-router-dom";
const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
      <div className="text-center max-w-md">
        <h1 className="text-8xl font-bold text-error">404</h1>
        <h2 className="text-2xl font-semibold mt-4">
          Page Not Found
        </h2>
        <p className="mt-2 text-base-content/70">
          Sorry, the page you are looking for doesn’t exist or has been moved.
          </p>
                 
        <div className="mt-6 flex gap-3 justify-center">
          <Link to="/">
            <button className="btn btn-primary">
              Go Home
            </button>
          </Link>
          <button
            onClick={() => window.history.back()}
            className="btn btn-outline"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};


export default NotFoundPage;