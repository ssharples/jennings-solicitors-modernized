import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, Phone, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Employment Law Solicitors Milton Keynes",
  description: "Expert employment law advice for employees and businesses. Dismissal, redundancy, tribunals, settlement agreements. Professional representation in Milton Keynes.",
};

const services = ["Dismissal and Redundancy", "Partnership Disputes", "Company Formation", "Employment Tribunals", "Settlement Agreements", "Debt Collection"];

export default function EmploymentPage() {
  return (
    <div className="min-h-screen">
      <section className="relative h-[400px] bg-gray-900">
        <Image src="https://www.jenningssolicitors.com/img/employment-and-business-solicitors-milton-keynes-3.jpg" alt="Employment Law Solicitors" fill className="object-cover opacity-60" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
        <div className="container mx-auto px-4 h-full flex items-center relative z-10">
          <div className="max-w-2xl text-white">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Employment & Business Advice</h1>
            <p className="text-xl">Employment law advice for employees and businesses, including tribunal representation and settlement agreements</p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="font-serif text-3xl font-bold text-jennings-gray mb-4">Expert Employment Law Advice</h2>
                <p className="text-lg text-gray-600 mb-4">Employment disputes can be stressful and complex. At Jennings Solicitors, we provide practical employment law advice to both employees and employers in Milton Keynes and surrounding areas.</p>
              </div>

              <Separator />

              <div>
                <h2 className="font-serif text-2xl font-bold text-jennings-gray mb-6">Our Employment Services</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {services.map((service, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-6 w-6 text-jennings-blue flex-shrink-0 mt-1" />
                      <span className="text-gray-700">{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-jennings-gray mb-3">Dismissal and Redundancy</h3>
                  <p className="text-gray-600">If you've been dismissed or made redundant, we can advise on your rights and whether you have grounds for an unfair dismissal or wrongful dismissal claim. We'll help you understand your options and represent you in negotiations or tribunal proceedings.</p>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold text-jennings-gray mb-3">Employment Tribunals</h3>
                  <p className="text-gray-600">We represent clients in employment tribunal claims including unfair dismissal, discrimination, whistleblowing, and breach of contract. Our experienced team will guide you through the tribunal process and fight for the best possible outcome.</p>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold text-jennings-gray mb-3">Settlement Agreements</h3>
                  <p className="text-gray-600">If your employer has offered you a settlement agreement (formerly compromise agreement), it's essential to get independent legal advice before signing. We'll review the terms, advise on whether the offer is fair, and negotiate improvements where possible.</p>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold text-jennings-gray mb-3">Business Services</h3>
                  <p className="text-gray-600">We also assist businesses with company formation, partnership agreements, commercial contracts, and debt collection services. Our pragmatic approach helps businesses navigate legal challenges efficiently.</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader className="bg-jennings-gray text-white">
                  <CardTitle className="font-serif text-xl">Get Expert Advice</CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  <div>
                    <h3 className="font-semibold text-jennings-gray mb-3">Contact Us</h3>
                    <div className="space-y-3">
                      <a href="tel:01908041800" className="flex items-center gap-3 text-gray-600 hover:text-jennings-blue transition-colors">
                        <Phone className="h-5 w-5 flex-shrink-0" />
                        <span>01908 041800</span>
                      </a>
                      <a href="mailto:info@jenningssolicitors.com" className="flex items-center gap-3 text-gray-600 hover:text-jennings-blue transition-colors">
                        <Mail className="h-5 w-5 flex-shrink-0" />
                        <span>info@jenningssolicitors.com</span>
                      </a>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="font-semibold text-jennings-gray mb-3">Our Fees</h3>
                    <p className="text-sm text-gray-600 mb-4">Initial consultation: £200+VAT for 60 minutes<br/>Settlement agreement review: From £350+VAT</p>
                    <Link href="/contact">
                      <Button className="w-full bg-jennings-gray hover:bg-jennings-gray/90">Book Consultation</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-jennings-gray text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl font-bold mb-4">Employment Law Issue?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-100">Contact us today for expert employment law advice tailored to your situation.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:01908041800"><Button size="lg" className="bg-white text-jennings-gray hover:bg-gray-100">Call Now</Button></a>
            <Link href="/contact"><Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">Contact Form</Button></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
