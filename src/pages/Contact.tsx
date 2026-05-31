import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingBackButton from "@/components/FloatingBackButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { motion } from "framer-motion";
const countries = ["United States", "Canada", "United Kingdom", "Germany", "France", "Australia", "India", "Singapore", "United Arab Emirates", "Saudi Arabia", "Netherlands", "Switzerland", "Japan", "South Korea", "Brazil", "Mexico", "South Africa", "Nigeria", "Kenya", "Other"];
const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    jobTitle: "",
    company: "",
    country: "",
    message: ""
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll be in touch soon.");
    setFormData({
      name: "",
      phone: "",
      email: "",
      jobTitle: "",
      company: "",
      country: "",
      message: ""
    });
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };
  const handleCountryChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      country: value
    }));
  };
  return <div className="min-h-screen">
      <Header />
      <FloatingBackButton />
      
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }} className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-primary bg-clip-text text-destructive-foreground">
                Let's Talk
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're here to chat for your digital transformation and high-impact technology problems.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <motion.div initial={{
            opacity: 0,
            x: -20
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.6,
            delay: 0.2
          }} className="lg:col-span-2">
              <Card className="bg-card/60 backdrop-blur-xl border-border/50 hover:bg-card/70 transition-all">
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name*</Label>
                        <Input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Your Name" required className="bg-background/30 backdrop-blur-sm border-border/50 focus:border-primary/50" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="Phone Number" className="bg-background/30 backdrop-blur-sm border-border/50 focus:border-primary/50" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="email">Work Email*</Label>
                        <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Work Email" required className="bg-background/30 backdrop-blur-sm border-border/50 focus:border-primary/50" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="jobTitle">Job Title*</Label>
                        <Input id="jobTitle" name="jobTitle" value={formData.jobTitle} onChange={handleChange} placeholder="Job Title" required className="bg-background/30 backdrop-blur-sm border-border/50 focus:border-primary/50" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="company">Company Name*</Label>
                        <Input id="company" name="company" value={formData.company} onChange={handleChange} placeholder="Company Name" required className="bg-background/30 backdrop-blur-sm border-border/50 focus:border-primary/50" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="country">Country*</Label>
                        <Select value={formData.country} onValueChange={handleCountryChange} required>
                          <SelectTrigger className="bg-background/30 backdrop-blur-sm border-border/50 focus:border-primary/50">
                            <SelectValue placeholder="Select Country" />
                          </SelectTrigger>
                          <SelectContent>
                            {countries.map(country => <SelectItem key={country} value={country}>
                                {country}
                              </SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="message">Message*</Label>
                      <Textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Message" rows={6} required className="bg-background/30 backdrop-blur-sm border-border/50 resize-none focus:border-primary/50" />
                    </div>
                    
                    <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300">
                      Submit
                      <Send className="ml-2 h-5 w-5" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
            
            <motion.div initial={{
            opacity: 0,
            x: 20
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.6,
            delay: 0.3
          }} className="space-y-6">
              <Card className="bg-card/60 backdrop-blur-xl border-border/50 hover:bg-card/70 transition-all">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 backdrop-blur-sm border border-primary/20 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2 text-foreground">Email</h3>
                      <a href="mailto:info@exage.com" className="text-sm text-muted-foreground hover:text-primary transition-colors">info@exagesi.ca</a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>;
};
export default Contact;