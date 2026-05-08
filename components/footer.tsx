import Link from 'next/link';
import { Facebook, Instagram, Mail, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl font-bold mb-3">Wazico Events</h3>
            <p className="opacity-90 text-sm">
              Creating unforgettable moments through exquisite decor and culinary artistry.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:opacity-80 transition-opacity">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:opacity-80 transition-opacity">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:opacity-80 transition-opacity">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:opacity-80 transition-opacity">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:opacity-80 transition-opacity">Event Decoration</a></li>
              <li><a href="#" className="hover:opacity-80 transition-opacity">Catering</a></li>
              <li><a href="#" className="hover:opacity-80 transition-opacity">Event Coordination</a></li>
              <li><a href="#" className="hover:opacity-80 transition-opacity">Menu Design</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <a href="tel:+254725903290" className="hover:opacity-80 transition-opacity">
                  +254 725 903 290
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <a href="mailto:info@wazicoevents.com" className="hover:opacity-80 transition-opacity">
                  info@wazicoevents.com
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex gap-4 mt-4">
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground border-opacity-20 pt-8">
          <p className="text-center text-sm opacity-80">
            &copy; 2024 Wazico Events. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
