import Link from "next/link"
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-card text-card-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Clinic Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <span className="text-accent-foreground font-bold">S</span>
              </div>
              <h3 className="text-lg font-bold">Sakthi Dental Clinic</h3>
            </div>
            <p className="text-muted-foreground mb-4">
              Specialized dental care for women, children & families with over 20 years of expertise.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 text-muted-foreground hover:text-accent cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 text-muted-foreground hover:text-accent cursor-pointer transition-colors" />
              <Youtube className="w-5 h-5 text-muted-foreground hover:text-accent cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/treatments" className="text-muted-foreground hover:text-accent transition-colors">
                  Treatments
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-muted-foreground hover:text-accent transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Key Treatments */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Key Treatments</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>Tooth Extraction</li>
              <li>Dental Implants</li>
              <li>Orthodontic Braces</li>
              <li>Teeth Cleaning</li>
              <li>Root Canal Therapy</li>
              <li>Teeth Whitening</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <p className="text-muted-foreground text-sm">
                  B2/8, SBM Layout, Anthivadi, Hosur, Tamil Nadu 635109, India
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-accent" />
                <div className="text-muted-foreground text-sm">
                  <p>+91 9862890897</p>
                  <p>+91 9363298118</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-accent" />
                <p className="text-muted-foreground text-sm">info@sakthidentalclinic.in</p>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-accent" />
                <p className="text-muted-foreground text-sm">Sunday to Saturday: 9AM - 8PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © 2024 Sakthi Dental Clinic. All rights reserved. | Designed with care for your smile.
          </p>
        </div>
      </div>
    </footer>
  )
}
