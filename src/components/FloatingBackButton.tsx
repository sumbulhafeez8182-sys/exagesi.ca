import { ArrowLeft, ArrowUp } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const FloatingBackButton = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Don't show on home page
  if (location.pathname === "/") return null;

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-3">
      <AnimatePresence>
        {showScrollTop && (
          <Tooltip>
            <TooltipTrigger asChild>
              <motion.div
                initial={{ opacity: 0, scale: 0.5, y: 20 }}
                animate={{ 
                  opacity: 1, 
                  scale: [0.5, 1.2, 0.9, 1.1, 1], 
                  y: [20, -5, 3, -2, 0] 
                }}
                exit={{ opacity: 0, scale: 0.8, y: 10 }}
                transition={{ 
                  duration: 0.5, 
                  ease: "easeOut",
                  times: [0, 0.4, 0.6, 0.8, 1]
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={scrollToTop}
                  variant="secondary"
                  size="icon"
                  className="h-12 w-12 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300"
                  aria-label="Scroll to top"
                >
                  <ArrowUp className="h-5 w-5" />
                </Button>
              </motion.div>
            </TooltipTrigger>
            <TooltipContent side="right" sideOffset={8}>
              Scroll to Top
            </TooltipContent>
          </Tooltip>
        )}
      </AnimatePresence>

      <Tooltip>
        <TooltipTrigger asChild>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              onClick={() => navigate(-1)}
              variant="secondary"
              size="icon"
              className="h-12 w-12 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300"
              aria-label="Go back"
            >
              <motion.div
                whileHover={{ x: -2 }}
                transition={{ duration: 0.2 }}
              >
                <ArrowLeft className="h-5 w-5" />
              </motion.div>
            </Button>
          </motion.div>
        </TooltipTrigger>
        <TooltipContent side="right" sideOffset={8}>
          Go Back
        </TooltipContent>
      </Tooltip>
    </div>
  );
};

export default FloatingBackButton;
