import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Navigation from "./Navigation";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center">
            <Image
              src="https://www.jenningssolicitors.com/img/layout/logo-jennings-solicitors-3.png"
              alt="Jennings Solicitors"
              width={200}
              height={60}
              priority
              className="h-12 w-auto"
            />
          </Link>
          <Navigation />
          <div className="hidden lg:flex items-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="bg-jennings-gray hover:bg-jennings-gray/90">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
