// Template-enhanced component (UNIQUE VERSION)
// Generated: 2025-08-20T13:00:49.913Z
// Section: services
// Category: services
// Template ID: services-c002
// Page: Services
// Component: Services

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  ArrowRight,
  CheckCircle2,
  Star,
  Code2,
  Palette,
  Globe,
  Shield,
  Rocket,
  Users,
  BarChart3,
  Cpu
} from "lucide-react"

export default function ServicesListDescriptions() {
  const services = [
    {
      id: "strategy-consulting",
      title: "Strategic Consulting",
      description: "Unlock your business potential with data-driven strategies",
      longDescription: "Our strategic consulting services help you navigate complex challenges and identify growth opportunities. We work closely with your team to develop actionable plans that drive measurable results and give you a competitive edge.",
      icon: BarChart3,
      benefits: [
        "Comprehensive market analysis",
        "Innovative business model design",
        "Digital transformation roadmap",
        "Performance optimization and KPI tracking"
      ],
      pricing: "Starting at $10,000/month",
      timeline: "3-6 months typical engagement",
      featured: true,
      badge: "Most Popular"
    },
    {
      id: "custom-development",
      title: "Custom Software Solutions",
      description: "Tailored technology to power your business growth",
      longDescription: "We create custom software solutions that seamlessly integrate with your existing systems and processes. From web applications to enterprise-level systems, our team of experts delivers robust, scalable, and user-friendly solutions to help you achieve your business goals.",
      icon: Code2,
      benefits: [
        "Full-stack development expertise",
        "Agile methodology for rapid iteration",
        "Cloud-native architecture for scalability",
        "Continuous integration and deployment"
      ],
      pricing: "Project-based pricing, starting at $50,000",
      timeline: "4-12 weeks per project"
    },
    {
      id: "ux-research",
      title: "User Experience Design",
      description: "Captivating digital experiences that drive engagement",
      longDescription: "Our UX research and design services ensure your digital products meet the needs of your target audience while aligning with your business objectives. We combine in-depth user research, creative design, and iterative testing to deliver exceptional experiences that set you apart from the competition.",
      icon: Palette,
      benefits: [
        "Comprehensive user research and persona development",
        "Information architecture and interaction design",
        "Wireframing, prototyping, and usability testing",
        "Accessibility and responsive design"
      ],
      pricing: "Starting at $15,000/project",
      timeline: "4-8 weeks"
    },
    {
      id: "security-audit",
      title: "Cybersecurity Consulting",
      description: "Comprehensive security assessment and compliance support",
      longDescription: "Protect your business with our thorough security audits and compliance services. We identify vulnerabilities, ensure adherence to industry standards, and provide actionable recommendations to strengthen your security posture and safeguard your critical data.",
      icon: Shield,
      benefits: [
        "Vulnerability assessment and penetration testing",
        "Compliance certification support (HIPAA, PCI-DSS, ISO, etc.)",
        "Security policy development and implementation",
        "Security awareness training for your team"
      ],
      pricing: "Custom quotes available",
      timeline: "2-4 weeks per audit",
      badge: "Essential"
    }
  ]

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Acme Consulting Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Tailored Solutions to
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Elevate Your Business
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our comprehensive suite of services is designed to address your unique challenges and unlock your organization's full potential.
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-8">
          {services.map((service, index) => {
            const Icon = service.icon
            
            return (
              <div key={service.id}>
                <div className={`
                  group relative overflow-hidden rounded-2xl
                  ${service.featured 
                    ? 'border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-transparent p-8' 
                    : 'border border-border/50 p-8 hover:border-primary/20 transition-colors duration-300'
                  }
                `}>
                  {/* Service Content */}
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div className={`
                        size-14 rounded-xl flex items-center justify-center
                        ${service.featured 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-primary/10 text-primary'
                        }
                      `}>
                        <Icon className="size-7" />
                      </div>
                    </div>
                    
                    {/* Main Content */}
                    <div className="flex-grow space-y-4">
                      {/* Title and Badges */}
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-2xl font-semibold">
                          {service.title}
                        </h3>
                        {service.badge && (
                          <Badge variant={service.featured ? "default" : "secondary"}>
                            {service.badge}
                          </Badge>
                        )}
                        {service.featured && (
                          <div className="flex items-center gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="size-4 fill-yellow-500 text-yellow-500" />
                            ))}
                          </div>
                        )}
                      </div>
                      
                      {/* Descriptions */}
                      <p className="text-lg text-muted-foreground">
                        {service.description}
                      </p>
                      
                      {service.longDescription && (
                        <p className="text-muted-foreground">
                          {service.longDescription}
                        </p>
                      )}
                      
                      {/* Benefits Grid */}
                      <div className="grid sm:grid-cols-2 gap-3 pt-2">
                        {service.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="size-5 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">
                              {benefit}
                            </span>
                          </div>
                        ))}
                      </div>
                      
                      {/* Pricing and Timeline */}
                      <div className="flex flex-wrap gap-6 pt-4">
                        {service.pricing && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Pricing:</span>
                            <span className="text-sm font-semibold">
                              {service.pricing}
                            </span>
                          </div>
                        )}
                        {service.timeline && (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Timeline:</span>
                            <span className="text-sm font-semibold">
                              {service.timeline}
                            </span>
                          </div>
                        )}
                      </div>
                      
                      {/* CTA Button */}
                      <div className="pt-4">
                        <Button 
                          variant={service.featured ? "default" : "outline"}
                          className="group/btn"
                        >
                          Explore Service
                          <ArrowRight className="ml-2 size-4 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Separator between items */}
                {index < services.length - 1 && (
                  <Separator className="my-8" />
                )}
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 p-8 rounded-2xl bg-muted/50 text-center">
          <h3 className="text-2xl font-semibold mb-3">Unlock Your Business Potential</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Our team of experts is ready to collaborate with you and design a tailored solution that addresses your unique challenges and drives sustainable growth.
          </p>
          <Button size="lg">
            Schedule a Consultation
            <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}