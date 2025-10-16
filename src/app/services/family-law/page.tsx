import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, Phone, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Family Law & Divorce Solicitors Milton Keynes",
  description: "Expert family law advice in Milton Keynes. Divorce, separation, child arrangements, domestic abuse. Compassionate legal support when you need it most.",
};

const services = [
  "Divorce",
  "Matrimonial Finances",
  "Separation Agreements",
  "Child Contact and Arrangements",
  "Domestic Abuse Advice",
  "Cohabitation Agreements",
];

export default function FamilyLawPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] bg-gray-900">
        <Image
          src="https://www.jenningssolicitors.com/img/family-breakdown-and-divorce-family-law-solicitors-milton-keynes-3.jpg"
          alt="Family Law & Divorce Solicitors"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
        <div className="container mx-auto px-4 h-full flex items-center relative z-10">
          <div className="max-w-2xl text-white">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Family Breakdown & Divorce
            </h1>
            <p className="text-xl">
              Comprehensive family law services including divorce, matrimonial finances, child contact arrangements, and domestic abuse advice
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="font-serif text-3xl font-bold text-jennings-gray mb-4">
                  Expert Family Law Advice in Milton Keynes
                </h2>
                <p className="text-lg text-gray-600 mb-4">
                  Family breakdown is one of the most stressful events that can happen in life. At Jennings Solicitors, we understand the emotional and practical challenges you face during this difficult time. Our experienced family law team provides compassionate, professional support to help you navigate separation, divorce, and all related matters.
                </p>
                <p className="text-lg text-gray-600 mb-4">
                  We take the time to understand your unique situation and provide practical, clear advice tailored to your specific needs. Whether you&apos;re considering separation, going through a divorce, or need help with child arrangements, we&apos;re here to support you every step of the way.
                </p>
              </div>

              <Separator />

              <div>
                <h2 className="font-serif text-2xl font-bold text-jennings-gray mb-6">
                  Our Family Law Services
                </h2>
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
                  <h3 className="font-serif text-xl font-semibold text-jennings-gray mb-3">
                    Divorce Services
                  </h3>
                  <p className="text-gray-600">
                    We guide you through every stage of the divorce process, from initial separation through to decree absolute. Our solicitors explain the legal requirements, timescales, and costs involved, ensuring you understand your options at every stage. We can assist with uncontested divorces for a straightforward, cost-effective process, or provide robust representation in contested matters.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold text-jennings-gray mb-3">
                    Matrimonial Finances
                  </h3>
                  <p className="text-gray-600">
                    Financial settlements following separation or divorce can be complex. We help you achieve a fair division of matrimonial assets including property, pensions, savings, and other assets. Our team has extensive experience negotiating financial settlements and can represent you in court if an agreement cannot be reached. We work to protect your financial interests while seeking pragmatic solutions.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold text-jennings-gray mb-3">
                    Child Contact and Arrangements
                  </h3>
                  <p className="text-gray-600">
                    The welfare of your children is paramount. We help parents reach agreements about where children will live and how much time they will spend with each parent. Our solicitors can assist with parenting plans, child arrangements orders, and other matters relating to children. We always seek to find solutions that prioritize children&apos;s best interests while minimizing conflict between parents.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold text-jennings-gray mb-3">
                    Domestic Abuse Support
                  </h3>
                  <p className="text-gray-600">
                    If you are experiencing domestic abuse, we can help you obtain urgent protection through non-molestation orders and occupation orders. We understand the sensitivity required in these matters and will work quickly to ensure your safety. Legal aid may be available for domestic abuse cases.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold text-jennings-gray mb-3">
                    Cohabitation Agreements
                  </h3>
                  <p className="text-gray-600">
                    For unmarried couples living together, a cohabitation agreement can provide important protection. We can draft agreements that set out how property, assets, and finances should be dealt with if you separate, helping to avoid future disputes.
                  </p>
                </div>
              </div>

              <Separator />

              <div>
                <h2 className="font-serif text-2xl font-bold text-jennings-gray mb-4">
                  Our Approach to Family Law
                </h2>
                <p className="text-gray-600 mb-4">
                  We have a friendly and personal approach with our clients, this does not, however, mean that we are pushovers when it comes to fighting for your best interests. We are an enterprising, entrepreneurial firm, we are tenacious and we will use these qualities to help you achieve your goals.
                </p>
                <p className="text-gray-600">
                  We understand that every family situation is unique. That&apos;s why we take the time to listen to your concerns, understand your priorities, and develop a strategy that works for you. Whether through negotiation, mediation, or court proceedings, we&apos;re committed to achieving the best possible outcome for you and your family.
                </p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader className="bg-jennings-gray text-white">
                  <CardTitle className="font-serif text-xl">Get Expert Advice Today</CardTitle>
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
                    <h3 className="font-semibold text-jennings-gray mb-3">Fixed Fee Consultation</h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Initial consultation: £200+VAT for 60 minutes
                    </p>
                    <Link href="/contact">
                      <Button className="w-full bg-jennings-gray hover:bg-jennings-gray/90">
                        Book Consultation
                      </Button>
                    </Link>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="font-semibold text-jennings-gray mb-3">Typical Costs</h3>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>• Divorce petition: From £500+VAT</li>
                      <li>• Uncontested divorce: From £800+VAT</li>
                      <li>• Legal aid available for qualifying cases</li>
                    </ul>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="font-semibold text-jennings-gray mb-3">Office Hours</h3>
                    <p className="text-sm text-gray-600">
                      Monday - Friday: 9:30am - 4:30pm
                    </p>
                    <p className="text-sm text-gray-600 mt-2">
                      Evening and weekend appointments available by arrangement
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-jennings-gray text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl font-bold mb-4">
            Need Family Law Advice?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-100">
            Contact us today for a confidential consultation. We&apos;re here to support you through this difficult time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:01908041800">
              <Button size="lg" className="bg-white text-jennings-gray hover:bg-gray-100">
                Call Now
              </Button>
            </a>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Contact Form
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
