import Link from "next/link";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-jennings-gray text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Image
              src="https://www.jenningssolicitors.com/img/layout/logo-jennings-solicitors-white.png"
              alt="Jennings Solicitors"
              width={180}
              height={54}
              className="h-12 w-auto mb-4"
            />
            <p className="text-sm text-gray-300">
              Expert legal advice in Milton Keynes. Professional, confidential, and
              sensitive service tailored to your needs.
            </p>
          </div>
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li><Link href="/services/family-law" className="text-sm text-gray-300 hover:text-white transition-colors">Family Law & Divorce</Link></li>
              <li><Link href="/services/wills-probate" className="text-sm text-gray-300 hover:text-white transition-colors">Wills & Probate</Link></li>
              <li><Link href="/services/conveyancing" className="text-sm text-gray-300 hover:text-white transition-colors">Conveyancing</Link></li>
              <li><Link href="/services/personal-injury" className="text-sm text-gray-300 hover:text-white transition-colors">Personal Injury</Link></li>
              <li><Link href="/services/employment" className="text-sm text-gray-300 hover:text-white transition-colors">Employment Law</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-sm text-gray-300 hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="text-sm text-gray-300 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-sm text-gray-300 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-gray-300">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>3 Baronsfield, Stoke Road, Bletchley, Milton Keynes, MK2 2SA</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-300">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <span>01908 041800</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-300">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <span>info@jenningssolicitors.com</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-300">
                <Clock className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>Mon-Fri: 9:30am - 4:30pm<br />Evening & weekend appointments available</span>
              </li>
            </ul>
          </div>
        </div>
        <Separator className="my-8 bg-gray-600" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-300">
          <p>© {new Date().getFullYear()} Jennings Solicitors. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
