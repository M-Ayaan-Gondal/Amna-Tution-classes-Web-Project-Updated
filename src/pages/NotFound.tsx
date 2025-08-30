import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "../components/ui/button";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-hero">
      <div className="text-center text-white max-w-md mx-auto px-4">
        <div className="mb-8">
          <h1 className="font-clash font-bold text-8xl mb-4 text-white/20">404</h1>
          <h2 className="font-clash font-bold text-3xl mb-4">Page Not Found</h2>
          <p className="text-white/80 text-lg mb-8">
            Oops! The page you're looking for doesn't exist. 
            Let's get you back to learning with Amna Tution Classes.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => window.location.href = '/'}
            className="bg-white text-primary hover:bg-white/90 shadow-large"
            size="lg"
          >
            <Home className="w-5 h-5 mr-2" />
            Go Home
          </Button>
          <Button
            variant="outline"
            onClick={() => window.history.back()}
            className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
            size="lg"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Go Back
          </Button>
        </div>
        
        <p className="text-white/60 text-sm mt-8">
          Need help? Contact us at <span className="font-semibold">031029892053</span>
        </p>
      </div>
    </div>
  );
};

export default NotFound;
