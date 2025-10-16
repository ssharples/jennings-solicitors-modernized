import { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | Jennings Solicitors Milton Keynes",
  description: "Contact Jennings Solicitors. Milton Keynes legal services. Call 01908 041800 or email. Office hours 9:30am-4:30pm. Evening appointments available.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <section className="py-16 bg-gradient-to-br from-jennings-gray to-gray-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl max-w-3xl mx-auto text-gray-100">Get in touch with our expert legal team in Milton Keynes</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <Card>
              <CardHeader><CardTitle className="font-serif text-2xl">Get in Touch</CardTitle></CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-jennings-blue flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-jennings-gray mb-1">Phone</h3>
                    <a href="tel:01908041800" className="text-gray-600 hover:text-jennings-blue">01908 041800</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-jennings-blue flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-jennings-gray mb-1">Email</h3>
                    <a href="mailto:info@jenningssolicitors.com" className="text-gray-600 hover:text-jennings-blue">info@jenningssolicitors.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-jennings-blue flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-jennings-gray mb-1">Address</h3>
                    <p className="text-gray-600">3 Baronsfield<br/>Stoke Road, Bletchley<br/>Milton Keynes<br/>MK2 2SA</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="h-6 w-6 text-jennings-blue flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-jennings-gray mb-1">Office Hours</h3>
                    <p className="text-gray-600">Monday - Friday: 9:30am - 4:30pm</p>
                    <p className="text-sm text-gray-500 mt-2">Evening and weekend appointments available by arrangement</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="font-serif text-2xl">Additional Information</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-jennings-gray mb-2">Appointments</h3>
                  <p className="text-gray-600">We can arrange home evening visits to any clients who are unable to attend our office and offer telephone or video appointments.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-jennings-gray mb-2">Fees</h3>
                  <p className="text-gray-600">The first meeting in most matters can be on a fixed fee basis and at that meeting we will also explain how we calculate our fees and tell you about other costs which may be incurred.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-jennings-gray mb-2">Parking</h3>
                  <p className="text-gray-600">You can park in the road outside our office in Milton Keynes. There is no charge or time limit but please park thoughtfully to allow our neighbours easy access to their property.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
