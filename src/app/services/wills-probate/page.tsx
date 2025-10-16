import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, Phone, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Wills & Probate Solicitors Milton Keynes",
  description: "Professional will writing and probate services in Milton Keynes. Estate planning, lasting power of attorney, probate administration. Secure your family's future.",
};

const services = [
  "Will Writing",
  "Probate Services",
  "Estate Administration",
  "Lasting Power of Attorney",
  "Inheritance Tax Planning",
  "Trust Creation",
];

export default function WillsProbatePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] bg-gray-900">
        <Image
          src="https://www.jenningssolicitors.com/img/wills-and-probate-solicitors-milton-keynes-3.jpg"
          alt="Wills & Probate Solicitors"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
        <div className="container mx-auto px-4 h-full flex items-center relative z-10">
          <div className="max-w-2xl text-white">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Wills & Probate
            </h1>
            <p className="text-xl">
              Professional will writing, estate planning, probate administration, and lasting power of attorney services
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
                  Protect Your Family&apos;s Future
                </h2>
                <p className="text-lg text-gray-600 mb-4">
                  Making a will is one of the most important things you can do to protect your loved ones and ensure your wishes are carried out after your death. At Jennings Solicitors, we provide professional will writing services and comprehensive probate support to help you plan for the future and administer estates efficiently.
                </p>
                <p className="text-lg text-gray-600 mb-4">
                  Whether you need to create a new will, update an existing one, or require assistance with probate administration, our experienced team is here to guide you through the process with sensitivity and professionalism.
                </p>
              </div>

              <Separator />

              <div>
                <h2 className="font-serif text-2xl font-bold text-jennings-gray mb-6">
                  Our Wills & Probate Services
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
                    Will Writing Services
                  </h3>
                  <p className="text-gray-600 mb-3">
                    A properly drafted will ensures your assets are distributed according to your wishes and can minimize potential disputes among beneficiaries. Our solicitors will:
                  </p>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-jennings-blue mt-1">•</span>
                      <span>Discuss your wishes and family circumstances in detail</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-jennings-blue mt-1">•</span>
                      <span>Draft a clear will that reflects your intentions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-jennings-blue mt-1">•</span>
                      <span>Advise on inheritance tax planning opportunities</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-jennings-blue mt-1">•</span>
                      <span>Arrange for proper execution and storage of your will</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-jennings-blue mt-1">•</span>
                      <span>Provide mirror wills for couples at competitive rates</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold text-jennings-gray mb-3">
                    Probate Services & Estate Administration
                  </h3>
                  <p className="text-gray-600 mb-3">
                    Dealing with a loved one&apos;s estate can be overwhelming during an already difficult time. We provide comprehensive probate and estate administration services to executors and administrators, handling:
                  </p>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-jennings-blue mt-1">•</span>
                      <span>Obtaining the grant of probate or letters of administration</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-jennings-blue mt-1">•</span>
                      <span>Valuing the estate and preparing inheritance tax returns</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-jennings-blue mt-1">•</span>
                      <span>Collecting in assets and settling debts</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-jennings-blue mt-1">•</span>
                      <span>Distributing the estate to beneficiaries</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-jennings-blue mt-1">•</span>
                      <span>Preparing estate accounts</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold text-jennings-gray mb-3">
                    Lasting Power of Attorney (LPA)
                  </h3>
                  <p className="text-gray-600">
                    A Lasting Power of Attorney allows you to appoint someone you trust to make decisions on your behalf if you lose mental capacity. We can help you set up LPAs for both property and financial affairs, and health and welfare decisions. This important document gives you peace of mind that your affairs will be managed according to your wishes if you become unable to make decisions yourself.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold text-jennings-gray mb-3">
                    Inheritance Tax Planning
                  </h3>
                  <p className="text-gray-600">
                    With careful planning, it may be possible to reduce the inheritance tax liability on your estate. We can advise on various strategies including trusts, lifetime gifts, and other tax-efficient arrangements to help preserve your wealth for future generations.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold text-jennings-gray mb-3">
                    Trust Creation & Management
                  </h3>
                  <p className="text-gray-600">
                    Trusts can be valuable tools for estate planning, asset protection, and tax efficiency. We can advise on and draft various types of trusts to meet your specific needs, including discretionary trusts, life interest trusts, and trusts for vulnerable beneficiaries.
                  </p>
                </div>
              </div>

              <Separator />

              <div>
                <h2 className="font-serif text-2xl font-bold text-jennings-gray mb-4">
                  Why Make a Will?
                </h2>
                <p className="text-gray-600 mb-4">
                  Without a valid will, your estate will be distributed according to the intestacy rules, which may not reflect your wishes. Making a will is particularly important if you:
                </p>
                <ul className="space-y-2 text-gray-600 mb-4">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-jennings-blue flex-shrink-0 mt-1" />
                    <span>Want to provide for specific people or charities</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-jennings-blue flex-shrink-0 mt-1" />
                    <span>Have children under 18 and want to appoint guardians</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-jennings-blue flex-shrink-0 mt-1" />
                    <span>Own property or have significant assets</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-jennings-blue flex-shrink-0 mt-1" />
                    <span>Are in a second marriage or relationship</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-jennings-blue flex-shrink-0 mt-1" />
                    <span>Run a business that needs succession planning</span>
                  </li>
                </ul>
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
                      <a href="tel:01908226138" className="flex items-center gap-3 text-gray-600 hover:text-jennings-blue transition-colors">
                        <Phone className="h-5 w-5 flex-shrink-0" />
                        <span>01908 226138</span>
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
                    <ul className="text-sm text-gray-600 space-y-2">
                      <li>• Simple will: From £150+VAT</li>
                      <li>• Mirror wills (couples): From £250+VAT</li>
                      <li>• Lasting Power of Attorney: From £200+VAT</li>
                      <li>• Probate services: From £2,500+VAT plus disbursements</li>
                    </ul>
                    <Link href="/contact">
                      <Button className="w-full mt-4 bg-jennings-gray hover:bg-jennings-gray/90">
                        Request Quote
                      </Button>
                    </Link>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="font-semibold text-jennings-gray mb-3">Office Hours</h3>
                    <p className="text-sm text-gray-600">
                      Monday - Friday: 9:30am - 4:30pm
                    </p>
                    <p className="text-sm text-gray-600 mt-2">
                      Home visits available for will signings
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
            Secure Your Family&apos;s Future Today
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-100">
            Don&apos;t leave your loved ones&apos; future to chance. Contact us today to discuss your will and estate planning needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:01908226138">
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
