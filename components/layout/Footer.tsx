"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Star, MessageCircle } from "lucide-react";
import { siteConfig, addressOneLine, ratingCountDisplay } from "@/lib/siteConfig";
import { countries } from "@/data/countries";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ivory-300 text-gray-800 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <Image src="/logo.png" alt="Guide India Tours logo" width={84} height={84} className="h-20 w-20" />
            <h3 className="text-xl font-display font-medium mb-6 text-maroon-700">
              Guide India Tours
            </h3>
            <p className="text-gray-600 max-w-sm leading-relaxed">
              Private Golden Triangle tours run from Agra since 2004 — government-licensed guides, professional drivers, your own air-conditioned car, and a team on WhatsApp around the clock.
            </p>
            <a
              href="https://wa.me/918979810991?text=Hi%20Guide%20India%20Tours!%20I%27d%20like%20help%20planning%20my%20trip."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-2 px-4 py-2 rounded-xl bg-maroon-600 text-white text-sm font-bold hover:bg-maroon-700 transition-colors"
            >
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-display font-medium mb-6 text-maroon-700">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-600 hover:text-maroon-700 transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-600 hover:text-maroon-700 transition-colors">Our Services</Link>
              </li>
              <li>
                <Link href="/plans" className="text-gray-600 hover:text-maroon-700 transition-colors">Travel Plans</Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-600 hover:text-maroon-700 transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-maroon-700 transition-colors">Contact Us</Link>
              </li>
              <li>
                <Link href="/guide-booking" className="text-gray-600 hover:text-maroon-700 transition-colors">Book a Guide</Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-600 hover:text-maroon-700 transition-colors">Blog</Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-600 hover:text-maroon-700 transition-colors">FAQ</Link>
              </li>
              <li>
                <Link href="/reviews" className="text-gray-600 hover:text-maroon-700 transition-colors">Reviews</Link>
              </li>
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="text-lg font-display font-medium mb-6 text-maroon-700">Destinations</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/delhi-tours" className="text-gray-600 hover:text-maroon-700 transition-colors">Delhi Tours</Link>
              </li>
              <li>
                <Link href="/agra-tours" className="text-gray-600 hover:text-maroon-700 transition-colors">Agra & Taj Mahal</Link>
              </li>
              <li>
                <Link href="/jaipur-tours" className="text-gray-600 hover:text-maroon-700 transition-colors">Jaipur & Rajasthan</Link>
              </li>
              <li>
                <Link href="/golden-triangle-tours" className="text-gray-600 hover:text-maroon-700 transition-colors">Golden Triangle Package</Link>
              </li>
              <li>
                <Link href="/private-guided-tours-india" className="text-gray-600 hover:text-maroon-700 transition-colors">Private Guided Tours</Link>
              </li>
              <li>
                <Link href="/same-day-agra-tour-from-delhi" className="text-gray-600 hover:text-maroon-700 transition-colors">Same Day Agra Tour</Link>
              </li>
              <li>
                <Link href="/taj-mahal-sunrise-tour" className="text-gray-600 hover:text-maroon-700 transition-colors">Taj Mahal Sunrise Tour</Link>
              </li>
              <li>
                <Link href="/rajasthan-golden-triangle-tour" className="text-gray-600 hover:text-maroon-700 transition-colors">Rajasthan Tour, 10 Days</Link>
              </li>
              <li>
                <Link href="/last-minute-golden-triangle-tour" className="text-gray-600 hover:text-maroon-700 transition-colors">Last Minute Golden Triangle</Link>
              </li>
              <li>
                <Link href="/golden-triangle-photography-tour" className="text-gray-600 hover:text-maroon-700 transition-colors">Photography Tour</Link>
              </li>
              <li>
                <Link href="/plans" className="text-gray-600 hover:text-maroon-700 transition-colors">Customized Tours</Link>
              </li>
              <li>
                <Link href="/plans" className="text-gray-600 hover:text-maroon-700 transition-colors">Honeymoon Tour</Link>
              </li>
              <li>
                <Link href="/plans" className="text-gray-600 hover:text-maroon-700 transition-colors">Corporate Tour</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-display font-medium mb-6 text-maroon-700">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-maroon-600" />
                <span className="text-gray-600 text-sm">{addressOneLine}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="flex-shrink-0 text-maroon-600" />
                <a href={siteConfig.telHref} className="text-gray-600 hover:text-maroon-700 transition-colors">
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <WhatsAppIcon className="w-[18px] h-[18px] flex-shrink-0 text-maroon-600" />
                <a href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-maroon-700 transition-colors">
                  WhatsApp {siteConfig.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="flex-shrink-0 text-maroon-600" />
                <a href={siteConfig.mailtoHref} className="text-gray-600 hover:text-maroon-700 transition-colors">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center space-x-3 pt-2">
                <Star size={18} className="flex-shrink-0 text-gold-500" />
                <a
                  href={siteConfig.social.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-maroon-700 transition-colors text-sm font-medium"
                >
                  {siteConfig.rating.value} ★ on Google ({ratingCountDisplay} reviews)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <nav aria-label="Plan your trip by country" className="border-t border-gray-300 pt-6 pb-6">
          <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-3">Plan your trip from</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {countries.map((c) => (
              <li key={c.slug}>
                <Link href={`/plan-your-trip/${c.slug}`} className="text-gray-600 hover:text-maroon-700 transition-colors">{c.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-gray-300 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-500">
              &copy; 2004–{currentYear} Guide India Tours. All rights reserved.
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <Link href="/privacy-policy" className="text-sm text-gray-500 hover:text-maroon-700 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms-of-service" className="text-sm text-gray-500 hover:text-maroon-700 transition-colors">
                Terms of Service
              </Link>
              <Link href="/refund-policy" className="text-sm text-gray-500 hover:text-maroon-700 transition-colors">
                Refund Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

