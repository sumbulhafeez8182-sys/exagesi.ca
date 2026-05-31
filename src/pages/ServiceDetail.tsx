import { useParams, Link } from "react-router-dom";
import { useEffect, Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Check } from "lucide-react";
import { servicesData } from "@/data/servicesData";
import { motion } from "framer-motion";
import ThreeParticles from "@/components/ThreeParticles";


const ServiceDetail = () => {
  const {
    slug
  } = useParams();
  const service = servicesData.find(s => s.slug === slug);

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);
  if (!service) {
    return <div className="min-h-screen bg-[#0a0a0a]">
        <Header />
        {/* Stars Background */}
        <Suspense fallback={null}>
          <div className="fixed inset-0 pointer-events-none">
            <ThreeParticles />
          </div>
        </Suspense>
        <main className="pt-32 pb-24 relative z-10">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-4xl font-bold mb-4 text-foreground">Service Not Found</h1>
            <Link to="/services">
              <Button>Back to Services</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>;
  }
  const Icon = service.icon;
  
  return <div className="min-h-screen bg-[#0a0a0a]">
      <Header />
      
      {/* Stars Background */}
      <Suspense fallback={null}>
        <div className="fixed inset-0 pointer-events-none">
          <ThreeParticles />
        </div>
      </Suspense>
      
      <main className="pt-24 pb-16 relative z-10">
        
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          {/* Two-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left Column - Service Info */}
            <motion.div initial={{
            opacity: 0,
            x: -20
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.5
          }} className="flex flex-col">
              {/* Back Link */}
              <Link to="/services" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm mb-8">
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Services</span>
              </Link>

              {/* Section Title */}
              <p className="text-primary font-medium text-sm uppercase tracking-wider mb-4">Our Services</p>

              {/* Service Icon & Title */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Icon className="h-7 w-7 text-primary" />
                </div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                  {service.title}
                </h1>
              </div>

              {/* Service Description */}
              <p className="text-lg text-muted-foreground leading-relaxed mb-4 px-[70px]">
                {service.description}
              </p>

              {/* Full Description */}
              <p className="text-muted-foreground leading-relaxed pl-[70px]">
                {service.fullDescription}
              </p>
            </motion.div>

            {/* Right Column - Content Boxes in 2x2 Grid */}
            <motion.div initial={{
            opacity: 0,
            x: 20
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.5,
            delay: 0.1
          }} className="grid grid-cols-1 sm:grid-cols-2 gap-6">

              {/* Key Benefits Box */}
              <motion.div initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.4,
              delay: 0.2
            }} whileHover={{
              y: -4,
              transition: {
                duration: 0.2
              }
            }} className="p-6 rounded-xl border border-border bg-card/60 backdrop-blur-sm hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                <h2 className="text-lg font-semibold mb-4 text-foreground">Key Benefits</h2>
                <ul className="space-y-3">
                  {service.benefitDetails.slice(0, 5).map((benefit, index) => <li key={index} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="text-foreground text-sm font-medium">{benefit.title}</span>
                        <p className="text-muted-foreground text-xs mt-0.5">{benefit.description}</p>
                      </div>
                    </li>)}
                </ul>
              </motion.div>

              {/* Key Features Box */}
              <motion.div initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.4,
              delay: 0.25
            }} whileHover={{
              y: -4,
              transition: {
                duration: 0.2
              }
            }} className="p-6 rounded-xl border border-border bg-card/60 backdrop-blur-sm hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                <h2 className="text-lg font-semibold mb-4 text-foreground">Key Features</h2>
                <ul className="space-y-3">
                  {service.featureDetails.slice(0, 5).map((feature, index) => <li key={index} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="text-foreground text-sm font-medium">{feature.title}</span>
                        <p className="text-muted-foreground text-xs mt-0.5">{feature.description}</p>
                      </div>
                    </li>)}
                </ul>
              </motion.div>

              {/* Ready to Get Started Box */}
              <motion.div initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.4,
              delay: 0.3
            }} whileHover={{
              y: -4,
              transition: {
                duration: 0.2
              }
            }} className="sm:col-span-2 p-6 rounded-xl border border-primary/30 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent backdrop-blur-sm hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
                <h2 className="text-lg font-semibold mb-3 text-foreground">Ready to Get Started?</h2>
                <p className="text-muted-foreground text-sm mb-4">
                  Let's discuss how we can help transform your institution.
                </p>
                <Link to="/contact">
                  <Button className="w-full">
                    Contact Us
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>;
};
export default ServiceDetail;