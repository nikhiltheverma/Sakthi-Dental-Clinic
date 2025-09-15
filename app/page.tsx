import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Bluetooth as Tooth,
  Heart,
  Users,
  Award,
  MapPin,
  Car,
  Clock,
  Accessibility,
  Star,
  ArrowRight,
  Shield,
  Microscope,
} from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-primary py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <h1 className="text-4xl lg:text-6xl font-bold text-primary-foreground mb-6 text-balance">
                Specialized Dental Care for Women, Children & Families
              </h1>
              <p className="text-lg text-primary-foreground/90 mb-8 text-pretty">
                Experience compassionate, expert-led dental services tailored to your needs—all in a modern and
                welcoming environment.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Fix an Appointment
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
                >
                  Emergency Dental Support
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="/banner-img-1.jpg"
                alt="Modern dental clinic interior"
                className="rounded-lg shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Assurance Banner */}
      <section className="bg-accent py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-4 mb-2">
            <Shield className="w-8 h-8 text-accent-foreground" />
            <h2 className="text-2xl font-bold text-accent-foreground">You are always in safe hands</h2>
          </div>
          <p className="text-accent-foreground/90 text-lg">We are ready to help, anytime.</p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Why Choose Sakthi Dental Clinic?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover what makes us stand out in providing exceptional dental care
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3">All-in-One Care</h3>
                <p className="text-muted-foreground">
                  From general dentistry to specialized treatments, everything under one roof.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Experienced Doctors</h3>
                <p className="text-muted-foreground">
                  Our dentists are professionally trained and committed to personalized patient care.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Patient-Centric Approach</h3>
                <p className="text-muted-foreground">
                  We prioritize comfort, safety, and transparency in every treatment we offer.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Microscope className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Technology-Driven Services</h3>
                <p className="text-muted-foreground">Modern tools and equipment ensure precision and safety.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Treatments */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-card-foreground mb-4">Explore Our Services</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive dental care tailored to your specific needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                title: "Tooth Extraction",
                description: "Safe and painless removal of impacted or decayed teeth.",
                icon: Tooth,
              },
              {
                title: "Artificial Complete Denture",
                description: "Full mouth replacement to restore confidence and function.",
                icon: Users,
              },
              {
                title: "Tooth Filling",
                description: "Composite fillings for cavity treatment and tooth restoration.",
                icon: Shield,
              },
              {
                title: "Teeth Cleaning or Scaling",
                description: "Preventive care to remove plaque and protect gums.",
                icon: Heart,
              },
              {
                title: "Bleaching",
                description: "Cosmetic whitening treatments for a brighter smile.",
                icon: Star,
              },
              {
                title: "Orthodontic Treatment",
                description: "Braces and aligners to straighten and align teeth.",
                icon: Award,
              },
            ].map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link href="/treatments">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              View Full List of Treatments
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">What Our Patients Say</h2>
            <p className="text-muted-foreground text-lg">Real experiences from our valued patients</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Manisha M",
                text: "The doctors are extremely kind and attentive. My braces treatment is progressing really well. 5/5.",
                rating: 5,
              },
              {
                name: "Mr. Arun Kumar",
                text: "I got my teeth cleaned and whitened here, and the results were amazing. The staff is so humble and professional. I've recommended Sakthi Dental Clinic to my entire family.",
                rating: 5,
              },
              {
                name: "Mrs. Revathi S.",
                text: "Their attention to detail is outstanding. My daughter needed braces and the entire process from consultation to regular follow ups has been so smooth. Really grateful for their care.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-card-foreground mb-4 italic">"{testimonial.text}"</p>
                  <p className="font-semibold text-accent">— {testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Facilities */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-card-foreground mb-4">Clinic Facilities</h2>
            <p className="text-muted-foreground text-lg">Modern amenities for your comfort and convenience</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              {
                icon: MapPin,
                title: "Convenient central location",
              },
              {
                icon: Car,
                title: "Hassle-free parking",
              },
              {
                icon: Clock,
                title: "Doctors available daily (9 AM – 9 PM)",
              },
              {
                icon: Users,
                title: "Pickup & drop-off support",
              },
              {
                icon: Accessibility,
                title: "Wheelchair access",
              },
            ].map((facility, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <facility.icon className="w-8 h-8 text-accent-foreground" />
                </div>
                <p className="text-card-foreground font-medium">{facility.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
