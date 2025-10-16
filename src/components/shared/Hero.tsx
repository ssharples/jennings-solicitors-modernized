import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-jennings-gray to-gray-700 text-white">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="container mx-auto px-4 py-24 relative z-10">
        <div className="max-w-3xl">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Welcome to Jennings Solicitors of Milton Keynes
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100">
            Milton Keynes Family Law, Wills & Probate, Conveyancing, Personal Injury & Employment Law Solicitors
          </p>
          <p className="text-lg mb-8 text-gray-200">
            Jennings Solicitors in Milton Keynes provides expert legal advice whether you need a family law advisor, wills and probate lawyer, conveyancing or home move expert or personal injury solicitor, we have the right people to assist you, whatever your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-jennings-gray hover:bg-gray-100 w-full sm:w-auto">
                <Mail className="mr-2 h-5 w-5" />
                Get in Touch
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 w-full sm:w-auto">
              <Phone className="mr-2 h-5 w-5" />
              01908 041800
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
