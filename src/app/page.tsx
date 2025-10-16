import Hero from "@/components/shared/Hero";
import ServiceCard from "@/components/shared/ServiceCard";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

const services = [
  {
    title: "Family Breakdown & Divorce",
    description: "Comprehensive family law services including divorce, matrimonial finances, and child contact arrangements",
    image: "https://www.jenningssolicitors.com/img/family-breakdown-and-divorce-family-law-solicitors-milton-keynes-3.jpg",
    href: "/services/family-law",
    features: ["Divorce", "Matrimonial Finances", "Child Contact", "Domestic Abuse", "Cohabitation Agreements"]
  },
  {
    title: "Wills & Probate",
    description: "Professional will writing, estate planning, probate administration, and lasting power of attorney services",
    image: "https://www.jenningssolicitors.com/img/wills-and-probate-solicitors-milton-keynes-3.jpg",
    href: "/services/wills-probate",
    features: ["Will Writing", "Probate Services", "Estate Administration", "Lasting Power of Attorney", "Inheritance Tax Planning"]
  },
  {
    title: "Moving Home & Conveyancing",
    description: "Residential conveyancing for house purchases, sales, remortgages, and transfers of equity",
    image: "https://www.jenningssolicitors.com/img/moving-home-conveyancing-solicitors-milton-keynes-3.jpg",
    href: "/services/conveyancing",
    features: ["House Purchase", "House Sale", "Remortgage", "Transfer of Equity", "Leasehold Extensions"]
  },
  {
    title: "Personal Injury Claims",
    description: "No win no fee personal injury claims for accidents at work, road traffic accidents, and medical negligence",
    image: "https://www.jenningssolicitors.com/img/personal-injury-solicitors-milton-keynes-3.jpg",
    href: "/services/personal-injury",
    features: ["Work Accidents", "Road Traffic Accidents", "Slip Trip Fall Claims", "Medical Negligence", "Whiplash Claims"]
  },
  {
    title: "Employment & Business Advice",
    description: "Employment law advice for employees and businesses, including tribunal representation and settlement agreements",
    image: "https://www.jenningssolicitors.com/img/employment-and-business-solicitors-milton-keynes-3.jpg",
    href: "/services/employment",
    features: ["Dismissal and Redundancy", "Employment Tribunals", "Settlement Agreements", "Partnership Disputes", "Debt Collection"]
  },
];

const values = [
  "Taking Time to Understand Your Needs",
  "Providing Practical, Clear Advice",
  "Always Being Professional, Confidential and Sensitive to your Particular Situation"
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Why Choose Us Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-jennings-gray mb-6">
              Why Choose Jennings Solicitors?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              We are a small boutique firm. Our clients are not just case numbers but individuals, and we take the time to get to know our clients, provide them with advice and support that is bespoke to them. Our clients&apos; best interests are at the heart of everything that we do.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              {values.map((value, index) => (
                <div key={index} className="flex flex-col items-center text-center">
                  <CheckCircle className="h-12 w-12 text-jennings-blue mb-4" />
                  <p className="text-sm font-medium text-jennings-gray">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Separator />

      {/* Services Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-jennings-gray mb-4">
              Our Legal Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Expert legal advice tailored to your needs. We provide professional, confidential service across all areas of law.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-jennings-gray text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-100">
            Contact us today for a confidential consultation. We offer flexible appointments including evening and weekend visits.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:01908041800" className="inline-block">
              <Button size="lg" className="bg-white text-jennings-gray hover:bg-gray-100">
                Call 01908 041800
              </Button>
            </a>
            <a href="/contact" className="inline-block">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Contact Form
              </Button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
