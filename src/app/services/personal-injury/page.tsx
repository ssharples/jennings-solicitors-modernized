import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, Phone, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Personal Injury Solicitors Milton Keynes | No Win No Fee",
  description: "No win no fee personal injury claims. Work accidents, road traffic accidents, medical negligence. Expert legal representation in Milton Keynes.",
};

const services = ["Work Accidents", "Road Traffic Accidents", "Slip Trip Fall Claims", "Medical Negligence", "Sports Injuries", "Whiplash Claims"];

export default function PersonalInjuryPage() {
  return (
    <div className="min-h-screen">
      <section className="relative h-[400px] bg-gray-900">
        <Image src="https://www.jenningssolicitors.com/img/personal-injury-solicitors-milton-keynes-3.jpg" alt="Personal Injury Solicitors" fill className="object-cover opacity-60" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
        <div className="container mx-auto px-4 h-full flex items-center relative z-10">
          <div className="max-w-2xl text-white">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Personal Injury Claims</h1>
            <p className="text-xl">No win no fee personal injury claims for accidents at work, road traffic accidents, and medical negligence</p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="font-serif text-3xl font-bold text-jennings-gray mb-4">No Win No Fee Personal Injury Claims</h2>
                <p className="text-lg text-gray-600 mb-4">If you've been injured due to someone else's negligence, you may be entitled to compensation. At Jennings Solicitors, we handle personal injury claims on a no win no fee basis, meaning you don't pay unless we win your case.</p>
              </div>

              <Separator />

              <div>
                <h2 className="font-serif text-2xl font-bold text-jennings-gray mb-6">Types of Claims We Handle</h2>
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
                  <h3 className="font-serif text-xl font-semibold text-jennings-gray mb-3">Work Accident Claims</h3>
                  <p className="text-gray-600">If you've been injured at work, your employer has a duty of care to provide a safe working environment. We can help you claim compensation for workplace injuries including slips, trips, falls, machinery accidents, and occupational diseases.</p>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold text-jennings-gray mb-3">Road Traffic Accidents</h3>
                  <p className="text-gray-600">Road traffic accidents can result in serious injuries and significant financial losses. We handle claims for car accidents, motorcycle accidents, cyclist injuries, and pedestrian accidents. Our team will fight for fair compensation for your injuries, lost earnings, and other losses.</p>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold text-jennings-gray mb-3">Medical Negligence</h3>
                  <p className="text-gray-600">Medical professionals owe you a duty of care. If you've suffered harm due to medical negligence, misdiagnosis, surgical errors, or delayed treatment, we can help you seek compensation.</p>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold text-jennings-gray mb-3">Time Limits</h3>
                  <p className="text-gray-600">Most personal injury claims must be brought within 3 years of the date of the accident. It's important to seek legal advice as soon as possible to protect your rights.</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader className="bg-jennings-gray text-white">
                  <CardTitle className="font-serif text-xl">Start Your Claim Today</CardTitle>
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
                    <h3 className="font-semibold text-jennings-gray mb-3">No Win No Fee</h3>
                    <p className="text-sm text-gray-600 mb-4">Success fee capped at 25% of damages. You don't pay unless we win.</p>
                    <Link href="/contact">
                      <Button className="w-full bg-jennings-gray hover:bg-jennings-gray/90">Free Consultation</Button>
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
          <h2 className="font-serif text-3xl font-bold mb-4">Injured in an Accident?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-100">Contact us today for a free, no obligation consultation about your personal injury claim.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:01908041800"><Button size="lg" className="bg-white text-jennings-gray hover:bg-gray-100">Call Now</Button></a>
            <Link href="/contact"><Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">Contact Form</Button></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
