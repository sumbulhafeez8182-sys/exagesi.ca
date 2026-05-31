import { 
  Lightbulb, Brain, Smartphone, Database, FolderKanban, 
  Landmark, CreditCard, Shield, Cloud, Link2, Code,
  LucideIcon
} from "lucide-react";

import strategyImage from "@/assets/services/strategy-consulting-card.png";
import aiDataImage from "@/assets/services/ai-data-intelligence-bg.png";
import digitalBankingImage from "@/assets/services/digital-banking-bg.png";
import coreBankingImage from "@/assets/services/core-banking-bg.png";
import portfolioImage from "@/assets/services/portfolio-management-card.png";
import transactionBankingImage from "@/assets/services/transaction-banking-bg.png";
import paymentsImage from "@/assets/services/payments-cover.png";
import cybersecurityImage from "@/assets/services/cybersecurity-bg.png";
import cloudImage from "@/assets/services/cloud-bg.png";
import openBankingImage from "@/assets/services/open-banking-bg.png";
import customDevImage from "@/assets/services/custom-development-bg.jpg";

export interface FeatureDetail {
  title: string;
  description: string;
}

export interface BenefitDetail {
  title: string;
  description: string;
}

export interface Service {
  icon: LucideIcon;
  title: string;
  slug: string;
  description: string;
  fullDescription: string;
  image: string;
  keyFeatures: string[];
  featureDetails: FeatureDetail[];
  benefits: string[];
  benefitDetails: BenefitDetail[];
}

export const servicesData: Service[] = [
  {
    icon: Lightbulb,
    title: "Strategy Consulting",
    slug: "strategy-consulting",
    description: "Actionable Roadmaps, Not Just Slide Decks",
    fullDescription: "Moving beyond static slide decks, our strategic consultants collaborate directly with your leadership to assess current capabilities and design actionable execution plans. We navigate the complexities of digital transformation and competitive positioning by integrating technology strategy with operating model design and optimization. Through rigorous change management and stakeholder alignment, we ensure your organization achieves accelerated time-to-market while reducing risk via proven methodologies.",
    image: strategyImage,
    keyFeatures: [
      "Digital Transformation Roadmap Development",
      "Competitive Landscape Analysis",
      "Operating Model Design",
      "Change Management",
      "Technology Strategy & Architecture"
    ],
    featureDetails: [
      { title: "Digital Transformation Roadmap Development", description: "Comprehensive planning to guide your institution's digital evolution." },
      { title: "Competitive Landscape Analysis", description: "Deep-dive analysis to identify your positioning and opportunities in the market." },
      { title: "Operating Model Design", description: "Optimization of your operational structures to support new strategies." },
      { title: "Change Management", description: "Strategies to ensure stakeholder alignment and smooth adoption of new initiatives." },
      { title: "Technology Strategy & Architecture", description: "Planning the technical foundation required to support your business goals." }
    ],
    benefits: [
      "Clear Vision & Execution",
      "Risk Reduction",
      "Organizational Alignment",
      "Speed to Market"
    ],
    benefitDetails: [
      { title: "Clear Vision & Execution", description: "Gain clear vision and actionable execution plans to drive the business forward." },
      { title: "Risk Reduction", description: "Leverage proven methodologies to reduce the risk associated with major strategic shifts." },
      { title: "Organizational Alignment", description: "Ensure alignment across leadership and teams for cohesive execution." },
      { title: "Speed to Market", description: "Accelerate the time-to-market for your critical initiatives." }
    ]
  },
  {
    icon: FolderKanban,
    title: "Portfolio Management",
    slug: "portfolio-management",
    description: "Orchestrating Innovation and Compliance",
    fullDescription: "Managing a modern banking portfolio requires more than just tracking milestones; it demands the orchestration of diverse, high-stakes initiatives. Whether you are navigating a sweeping digital transformation, enforcing strict regulatory compliance, or operationalizing AI enablement and new product development, we provide the rigorous governance and agile delivery methodologies needed to succeed. We deliver comprehensive program oversight that bridges the gap between strategy and execution, facilitating stakeholder alignment and driving execution excellence across your most critical investment areas.",
    image: portfolioImage,
    keyFeatures: [
      "Portfolio Governance",
      "Agile Delivery",
      "Risk Management",
      "Resource Optimization",
      "Executive Dashboards"
    ],
    featureDetails: [
      { title: "Portfolio Governance", description: "Frameworks for establishing robust governance." },
      { title: "Agile Delivery", description: "Methodologies supporting agile and hybrid delivery models." },
      { title: "Risk Management", description: "Systematic management of risks and issues." },
      { title: "Resource Optimization", description: "Planning tools for capacity planning and resource optimization." },
      { title: "Executive Dashboards", description: "Reporting tools tailored for executive oversight." }
    ],
    benefits: [
      "Project Success",
      "Resource Utilization",
      "Visibility & Control",
      "Strategic Alignment"
    ],
    benefitDetails: [
      { title: "Project Success", description: "Improved success rates for complex projects." },
      { title: "Resource Utilization", description: "Better utilization of available resources." },
      { title: "Visibility & Control", description: "Enhanced visibility and control over the portfolio." },
      { title: "Strategic Alignment", description: "Better alignment between IT initiatives and business objectives." }
    ]
  },
  {
    icon: Code,
    title: "Custom Development",
    slug: "custom-development",
    description: "Future-Proof Engineering for Modern Banking",
    fullDescription: "Financial institutions are often slowed by a fragmented vendor landscape, relying on one firm for strategy, another for development, and a third for testing; resulting in a disjointed ecosystem. We eliminate this friction as your hybrid partner, merging the strategic foresight required to design robust CI/CD pipelines with engineering teams needed to build and test them. We propel your capabilities into the era of cutting-edge development, transitioning rigid legacy systems into flexible microservices and scalable serverless architectures. We don't just advise on the roadmap; we build the solution and drive you to the destination, ensuring your infrastructure is as agile as your ambition.",
    image: customDevImage,
    keyFeatures: [
      "End-to-End CI/CD Pipeline Design",
      "Integrated QA & Automation Suites",
      "Full-Stack Custom Development",
      "Legacy Systems Modernization",
      "Real-Time Performance Dashboards"
    ],
    featureDetails: [
      { title: "End-to-End CI/CD Pipeline Design", description: "Custom-architected automated workflows that seamlessly take code from commit to production with minimal human intervention." },
      { title: "Integrated QA & Automation Suites", description: "Built-in testing frameworks that run automatically at every stage, ensuring bugs are caught minutes after coding." },
      { title: "Full-Stack Custom Development", description: "A dedicated team of banking-aware engineers capable of building secure, high-performance applications tailored to your specific financial products." },
      { title: "Legacy Systems Modernization", description: "Specialized tooling and expertise to safely untangle and integrate your core banking legacy systems with modern digital front ends." },
      { title: "Real-Time Performance Dashboards", description: "Proprietary monitoring tools that give you instant visibility into the health of your pipelines, code quality, and deployment frequency." }
    ],
    benefits: [
      "Unified Accountability",
      "Accelerated Speed-to-Market",
      "Reduced Operational Risk",
      "Sustainable Scalability",
      "Cost Efficiency"
    ],
    benefitDetails: [
      { title: "Unified Accountability", description: "Eliminate the \"vendor blame game\" with a single partner responsible for both the strategy and the execution of your software delivery." },
      { title: "Accelerated Speed-to-Market", description: "Cut deployment times by up to 40%." },
      { title: "Reduced Operational Risk", description: "Close the dangerous gaps between development and QA with a holistic approach that builds security and compliance into the pipeline from day one." },
      { title: "Sustainable Scalability", description: "Move beyond fragile, manual processes with a robust CI/CD foundation that grows effortlessly as your transaction volumes expand." },
      { title: "Cost Efficiency", description: "Stop paying for disjointed overlaps; our hybrid model streamlines your spend by combining high-level consulting with practical implementation." }
    ]
  },
  {
    icon: Brain,
    title: "AI & Data Intelligence",
    slug: "ai-data-intelligence",
    description: "Production-Grade Models, Not Just Proofs of Concept",
    fullDescription: "We move beyond theoretical pilots to deliver production-grade AI solutions that drive measurable business outcomes. Our team specializes in the end-to-end development of sophisticated machine learning models and autonomous agents, rigorously tested and deployed directly into your live environments. From constructing high-precision credit valuation and loss mitigation models to engineering interactive dashboards that visualize complex data, we operationalize your intelligence. We turn raw data into active assets, deploying robust systems that specifically enhance cross-selling capabilities and optimize risk management in real-time.",
    image: aiDataImage,
    keyFeatures: [
      "Custom Model & Agent Development",
      "Credit Valuation & Loss Mitigation Models",
      "Cross-Selling & Recommendation Engines",
      "Interactive Decision Dashboards",
      "Production-Ready MLOps"
    ],
    featureDetails: [
      { title: "Custom Model & Agent Development", description: "End-to-end engineering of machine learning models and intelligent agents tailored for specific banking workflows, moving beyond analysis to automated action." },
      { title: "Credit Valuation & Loss Mitigation Models", description: "Specialized financial modeling designed to accurately assess creditworthiness and predict potential losses, enhancing your risk posture." },
      { title: "Cross-Selling & Recommendation Engines", description: "Advanced algorithms that analyze customer behavior to identify specific opportunities and significantly improve cross-selling capabilities." },
      { title: "Interactive Decision Dashboards", description: "Dynamic, user-centric visualizations that provide stakeholders with actionable, real-time insights rather than static reports." },
      { title: "Production-Ready MLOps", description: "A disciplined approach to deploying, monitoring, and maintaining models in production to ensure consistent, reliable performance at scale." }
    ],
    benefits: [
      "Operationalized Intelligence",
      "Optimized Revenue Generation",
      "Precise Risk Management",
      "Real-Time Strategic Visibility",
      "Enhanced Decision Velocity"
    ],
    benefitDetails: [
      { title: "Operationalized Intelligence", description: "Shift from static analysis to active models deployed in production that drive automated decision-making." },
      { title: "Optimized Revenue Generation", description: "Significantly improve cross-selling success rates through data-driven customer targeting and personalization." },
      { title: "Precise Risk Management", description: "Minimize financial exposure with advanced loss mitigation and accurate credit valuation frameworks." },
      { title: "Real-Time Strategic Visibility", description: "Empower leadership with interactive dashboards that turn complex data into clear, navigable strategic narratives." },
      { title: "Enhanced Decision Velocity", description: "Accelerate business responses using autonomous agents that process information faster and more accurately than manual methods." }
    ]
  },
  {
    icon: Smartphone,
    title: "Digital Banking & CX",
    slug: "digital-banking-cx",
    description: "Intelligent Ecosystems for the Next Generation",
    fullDescription: "We go beyond standard mobile apps to build intelligent, embedded financial ecosystems. As the landscape shifts toward hyper-personalization and open banking, we design and implement secure, AI-driven platforms that integrate seamlessly into your customers' lives. We combine strategic foresight with engineering excellence to bridge the gap between legacy systems and next-generation demands—delivering everything from biometric identity verification to real-time A2A payments. We don't just design the interface; we engineer the secure, high-speed architectures required to capture Gen Z and empower the environmentally conscious consumer.",
    image: digitalBankingImage,
    keyFeatures: [
      "Hyper-Personalized AI Dashboards",
      "Biometric Digital Identity",
      "Embedded Finance & Open Banking",
      "Real-Time A2A Payment Architecture",
      "ESG & Carbon Tracking Tools"
    ],
    featureDetails: [
      { title: "Hyper-Personalized AI Dashboards", description: "We implement predictive analytics and Generative AI engines that move beyond static data to offer tailored financial advice and real-time support." },
      { title: "Biometric Digital Identity", description: "We build secure, passwordless login architectures using advanced fingerprint and facial recognition standards, ensuring banks take full ownership of identity verification." },
      { title: "Embedded Finance & Open Banking", description: "API-first integrations that allow your financial services to live inside non-financial platforms, enabling seamless payments across diverse app ecosystems." },
      { title: "Real-Time A2A Payment Architecture", description: "Engineering the backend infrastructure to support instant money transfers and account-to-account (A2A) payments, replacing slow traditional rails." },
      { title: "ESG & Carbon Tracking Tools", description: "Specialized digital modules that empower your customers to track their carbon footprint and manage their environmental impact directly within their banking app." }
    ],
    benefits: [
      "Deepened Customer Loyalty",
      "Future-Proof Security",
      "New Market Expansion",
      "Values-Based Differentiation",
      "Operational Efficiency via GenAI"
    ],
    benefitDetails: [
      { title: "Deepened Customer Loyalty", description: "Secure retention by offering \"segment-of-one\" experiences through AI-driven personalization and predictive financial guidance." },
      { title: "Future-Proof Security", description: "Drastically reduce fraud and friction by replacing vulnerable passwords with biometric-first authentication standards." },
      { title: "New Market Expansion", description: "Capture the next generation of wealth early with specialized platforms designed specifically for the unique habits of Gen Z and youth markets." },
      { title: "Values-Based Differentiation", description: "Connect with modern consumers on shared values by offering tangible tools for green and ethical banking." },
      { title: "Operational Efficiency via GenAI", description: "Lower support costs while improving response times by deploying Generative AI conversational agents for routine customer interactions." }
    ]
  },
  {
    icon: Database,
    title: "Core Banking Modernization",
    slug: "core-banking-modernization",
    description: "From Monoliths to Composable, Cloud-Native Agility",
    fullDescription: "We guide your transition from rigid legacy monoliths to dynamic, composable architectures. As a hybrid partner, we combine the strategic roadmap for cloud-native adoption with the deep technical expertise required to execute transformations on major platforms like Temenos, Finastra, and FIS. We don't just upgrade your systems; we implement Generative AI to accelerate code modernization and deploy SaaS-based models that shift your focus from IT maintenance to strategic business growth.",
    image: coreBankingImage,
    keyFeatures: [
      "Composable & Coreless Architecture",
      "Generative AI-Driven Modernization",
      "Major Platform Expertise",
      "Open Finance Ecosystems",
      "SaaS & Cloud-Native Deployment"
    ],
    featureDetails: [
      { title: "Composable & Coreless Architecture", description: "We decouple the core transactional engine from the customer-facing front end (Headless Banking) to create modular, \"plug-and-play\" systems that allow for independent scaling and updates." },
      { title: "Generative AI-Driven Modernization", description: "We utilize advanced AI to intelligently rewrite legacy code and automate testing, significantly speeding up migration timelines and reducing manual refactoring errors." },
      { title: "Major Platform Expertise", description: "We offer specialized implementation and optimization services for Tier 1 core banking systems, including Temenos, Finastra, and FIS, ensuring seamless migration and configuration." },
      { title: "Open Finance Ecosystems", description: "We architect API-first layers that seamlessly connect your core to the broader fintech ecosystem, enabling embedded finance partnerships and open banking capabilities." },
      { title: "SaaS & Cloud-Native Deployment", description: "We execute migrations to SaaS and PaaS environments to leverage the infinite scalability, cost-effectiveness, and innovation speed of modern cloud infrastructure." }
    ],
    benefits: [
      "Operational Resilience & Security",
      "Hyper-Agile Product Deployment",
      "Cost Structure Optimization",
      "Intelligent Personalization",
      "Strategic Adaptability"
    ],
    benefitDetails: [
      { title: "Operational Resilience & Security", description: "Strengthen your cybersecurity posture and ensure regulatory compliance through modern architectures designed for real-time data handling and embedded security." },
      { title: "Hyper-Agile Product Deployment", description: "Launch new products in days, not months, by leveraging headless architectures that allow front-end innovation to move faster than back-end cycles." },
      { title: "Cost Structure Optimization", description: "Transition to SaaS-based models to convert high capital expenditure (CapEx) into predictable operational expenditure (OpEx), significantly lowering total cost of ownership." },
      { title: "Intelligent Personalization", description: "Leverage the integrated data capabilities of modern cores to fuel GenAI engines, delivering hyper-personalized customer services and predictive analytics." },
      { title: "Strategic Adaptability", description: "Move away from \"rip and replace\" cycles to a continuous evolution model, where composable components can be swapped or upgraded without disrupting operations." }
    ]
  },
  {
    icon: Landmark,
    title: "Transaction Banking & Payments",
    slug: "transaction-banking",
    description: "Precision, Visibility, and Speed",
    fullDescription: "We deploy advanced treasury solutions and integrate payment infrastructure that supports real-time payments and digital wallets. Our solutions ensure security and compliance while enabling corporate clients to manage liquidity with precision.",
    image: transactionBankingImage,
    keyFeatures: [
      "Real-Time Cash Forecasting",
      "Automated Reconciliation",
      "Multi-Currency Management",
      "Digital Wallet Integration",
      "Cross-Border Solutions"
    ],
    featureDetails: [
      { title: "Real-Time Cash Forecasting", description: "Tools for real-time cash positioning and forecasting." },
      { title: "Automated Reconciliation", description: "Systems that automate payment processing and reconciliation." },
      { title: "Multi-Currency Management", description: "Treasury management capabilities for handling multiple currencies." },
      { title: "Digital Wallet Integration", description: "Integration with digital wallets and mobile payment systems." },
      { title: "Cross-Border Solutions", description: "Robust solutions for handling cross-border payments." }
    ],
    benefits: [
      "Improved Cash Visibility",
      "Enhanced Client Satisfaction",
      "Faster Settlement",
      "New Payment Methods",
      "Reduced Errors"
    ],
    benefitDetails: [
      { title: "Improved Cash Visibility", description: "Give clients better visibility and control over their cash." },
      { title: "Enhanced Client Satisfaction", description: "Improve satisfaction for corporate and retail clients alike." },
      { title: "Faster Settlement", description: "Enable faster payment processing and settlement times." },
      { title: "New Payment Methods", description: "Support emerging payment methods to stay ahead of the curve." },
      { title: "Reduced Errors", description: "Minimize manual processing errors through automation." }
    ]
  },
  {
    icon: Shield,
    title: "Cybersecurity & Compliance",
    slug: "cybersecurity-compliance",
    description: "Protecting Trust and Data",
    fullDescription: "We protect your institution with comprehensive cybersecurity strategies and automated compliance monitoring. We help you meet regulatory requirements while safeguarding customer data.",
    image: cybersecurityImage,
    keyFeatures: [
      "Security Architecture",
      "Threat Detection",
      "Automated Compliance",
      "SIEM Implementation",
      "Penetration Testing"
    ],
    featureDetails: [
      { title: "Security Architecture", description: "Robust design of security architectures." },
      { title: "Threat Detection", description: "Advanced systems for threat detection and response." },
      { title: "Automated Compliance", description: "Monitoring tools that automate compliance checks." },
      { title: "SIEM Implementation", description: "Security information and event management systems." },
      { title: "Penetration Testing", description: "Regular vulnerability assessments and penetration testing." }
    ],
    benefits: [
      "Reduced Risk Exposure",
      "Regulatory Compliance",
      "Rapid Response",
      "Customer Trust"
    ],
    benefitDetails: [
      { title: "Reduced Risk Exposure", description: "Lower your overall exposure to cybersecurity risks." },
      { title: "Regulatory Compliance", description: "Improve your posture regarding regulatory compliance." },
      { title: "Rapid Response", description: "Detect and respond to threats faster." },
      { title: "Customer Trust", description: "Enhance customer trust and confidence in your security." }
    ]
  },
  {
    icon: Cloud,
    title: "Cloud & IT Infrastructure",
    slug: "cloud-infrastructure",
    description: "Scalable, Resilient, Efficient",
    fullDescription: "We design hybrid and multi-cloud strategies tailored to your security and performance requirements. Migrate to cloud-native architectures that offer scalability and cost efficiency.",
    image: cloudImage,
    keyFeatures: [
      "Cloud Migration Strategy",
      "Hybrid Architectures",
      "Infrastructure as Code (IaC)",
      "DevOps Implementation",
      "Cost Optimization"
    ],
    featureDetails: [
      { title: "Cloud Migration Strategy", description: "Comprehensive strategy and execution for cloud migration." },
      { title: "Hybrid Architectures", description: "Design of multi-cloud and hybrid infrastructure architecture." },
      { title: "Infrastructure as Code (IaC)", description: "Automation of infrastructure provisioning using IaC." },
      { title: "DevOps Implementation", description: "Implementation of DevOps practices and CI/CD pipelines." },
      { title: "Cost Optimization", description: "Strategies to optimize ongoing cloud costs." }
    ],
    benefits: [
      "Reduced Costs",
      "Scalability",
      "Disaster Recovery",
      "Innovation Cycles"
    ],
    benefitDetails: [
      { title: "Reduced Costs", description: "Lower infrastructure costs through efficient architecture." },
      { title: "Scalability", description: "Improved scalability and elasticity to handle load changes." },
      { title: "Disaster Recovery", description: "Enhanced capabilities for disaster recovery." },
      { title: "Innovation Cycles", description: "Faster deployment allows for quicker innovation cycles." }
    ]
  },
  {
    icon: Link2,
    title: "Open Banking & API",
    slug: "open-banking-api",
    description: "Connecting Ecosystems Securely",
    fullDescription: "Enable open banking capabilities with secure, scalable API platforms. Foster innovation by connecting with fintech partners and third-party providers while maintaining control.",
    image: openBankingImage,
    keyFeatures: [
      "API Platform Design",
      "Developer Portals",
      "Access Management",
      "Partner Onboarding",
      "Compliance (PSD2)"
    ],
    featureDetails: [
      { title: "API Platform Design", description: "Design and implementation of robust API platforms." },
      { title: "Developer Portals", description: "Creation of documentation and portals for external developers." },
      { title: "Access Management", description: "Secure API security and access management." },
      { title: "Partner Onboarding", description: "Processes for managing partner ecosystems and onboarding." },
      { title: "Compliance", description: "Ensuring compliance with mandates like PSD2." }
    ],
    benefits: [
      "Accelerated Innovation",
      "New Revenue Streams",
      "Customer Value",
      "Mandate Compliance"
    ],
    benefitDetails: [
      { title: "Accelerated Innovation", description: "Drive innovation faster through external partnerships." },
      { title: "New Revenue Streams", description: "Unlock new business models and revenue streams." },
      { title: "Customer Value", description: "Enhance value propositions for your customers." },
      { title: "Mandate Compliance", description: "Ensure full regulatory compliance with open banking mandates." }
    ]
  }
];
