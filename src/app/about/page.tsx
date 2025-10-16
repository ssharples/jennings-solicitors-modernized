import { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Jennings Solicitors Milton Keynes",
  description: "Learn about Jennings Solicitors. Boutique law firm in Milton Keynes providing personal, professional legal services. Client-focused approach.",
};

const values = [
  "Taking Time to Understand Your Needs",
  "Providing Practical, Clear Advice",
  "Always Being Professional, Confidential and Sensitive to your Particular Situation"
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <section className="py-16 bg-gradient-to-br from-jennings-gray to-gray-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">About Us</h1>
          <p className="text-xl max-w-3xl mx-auto text-gray-100">A boutique law firm in Milton Keynes providing expert legal advice with a personal touch</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            <div>
              <h2 className="font-serif text-3xl font-bold text-jennings-gray mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-4">Jennings Solicitors in Milton Keynes provides expert legal advice whether you need a family law advisor, wills and probate lawyer, conveyancing or home move expert or personal injury solicitor, we have the right people to assist you, whatever your needs.</p>
              <p className="text-lg text-gray-600 mb-4">We are a small boutique firm, our clients are not just case numbers but individuals, and we take the time to get to know our clients, provide them with advice and support that is bespoke to them. Our clients' best interests are at the heart of everything that we do.</p>
            </div>

            <div>
              <h2 className="font-serif text-3xl font-bold text-jennings-gray mb-6">Our Values</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {values.map((value, index) => (
                  <Card key={index}>
                    <CardContent className="pt-6">
                      <CheckCircle className="h-12 w-12 text-jennings-blue mb-4 mx-auto" />
                      <p className="text-center font-medium text-jennings-gray">{value}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-serif text-3xl font-bold text-jennings-gray mb-6">Our Approach</h2>
              <p className="text-lg text-gray-600 mb-4">We have a friendly and personal approach with our clients, this does not, however, mean that we are pushovers when it comes to fighting for your best interests. We are an enterprising, entrepreneurial firm, we are tenacious and we will use these qualities to help you achieve your goals.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
