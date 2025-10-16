import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, Phone, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Conveyancing Solicitors Milton Keynes | Moving Home",
  description: "Residential conveyancing in Milton Keynes. House purchases, sales, remortgages. Fixed fee quotes available. Expert legal support for your home move.",
};

const services = [
  "House Purchase",
  "House Sale",
  "Remortgage",
  "Transfer of Equity",
  "Leasehold Extensions",
  "New Build Conveyancing",
];

export default function ConveyancingPage() {
  return (
    <div className="min-h-screen">
      <section className="relative h-[400px] bg-gray-900">
        <Image
          src="https://www.jenningssolicitors.com/img/moving-home-conveyancing-solicitors-milton-keynes-3.jpg"
          alt="Conveyancing Solicitors"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
        <div className="container mx-auto px-4 h-full flex items-center relative z-10">
          <div className="max-w-2xl text-white">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Moving Home & Conveyancing
            </h1>
            <p className="text-xl">
              Residential conveyancing for house purchases, sales, remortgages, and transfers of equity
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="font-serif text-3xl font-bold text-jennings-gray mb-4">
                  Expert Conveyancing Services in Milton Keynes
                </h2>
                <p className="text-lg text-gray-600 mb-4">
                  Moving home is one of the biggest financial transactions you'll make. At Jennings Solicitors, we provide professional conveyancing services to make your property transaction as smooth and stress-free as possible.
                </p>
              </div>

              <Separator />

              <div>
                <h2 className="font-serif text-2xl font-bold text-jennings-gray mb-6">
                  Our Conveyancing Services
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
                    Buying a Property
                  </h3>
                  <p className="text-gray-600">
                    We handle all aspects of property purchase including searches, mortgage arrangements, exchange of contracts, and completion. We'll keep you informed throughout the process and explain everything clearly.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold text-jennings-gray mb-3">
                    Selling a Property
                  </h3>
                  <p className="text-gray-600">
                    Our sale conveyancing service covers all legal aspects of selling your property, from drafting contracts to dealing with buyer's enquiries and completing the transaction.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold text-jennings-gray mb-3">
                    Remortgage
                  </h3>
                  <p className="text-gray-600">
                    If you're remortgaging your property, we'll handle all the legal work efficiently. Our remortgage service is designed to be quick and cost-effective.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader className="bg-jennings-gray text-white">
                  <CardTitle className="font-serif text-xl">Get a Quote Today</CardTitle>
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
                    <h3 className="font-semibold text-jennings-gray mb-3">Typical Fees</h3>
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>• House purchase: From £850+VAT</li>
                      <li>• House sale: From £750+VAT</li>
                      <li>• Remortgage: From £350+VAT</li>
                      <li>• Fixed fee quotes available</li>
                    </ul>
                    <Link href="/contact">
                      <Button className="w-full mt-4 bg-jennings-gray hover:bg-jennings-gray/90">
                        Request Quote
                      </Button>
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
          <h2 className="font-serif text-3xl font-bold mb-4">
            Ready to Move Home?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-100">
            Contact us today for a fixed fee quote on your conveyancing needs.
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
