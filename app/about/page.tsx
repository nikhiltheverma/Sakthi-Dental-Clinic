import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Heart, Users, Target } from "lucide-react"

export default function AboutPage() {
  const doctors = [
    { name: "Dr. Anupriya", specialty: "Founder" },
    { name: "Dr. Ananya Iyer", specialty: "Prosthodontist" },
    { name: "Dr. Meera Subramanian", specialty: "Endodontist" },
    { name: "Dr. Arvind Kumar", specialty: "Dental Surgeon" },
    { name: "Dr. Sneha N", specialty: "Orthodontist" },
    { name: "Dr. Srinivas Rohit Ramanujam", specialty: "Implantologist" },
    { name: "Dr. Balu", specialty: "Laser Surgeon" },
    { name: "Dr. Vikram Raj Kishore", specialty: "Aligners Partner" },
    { name: "Dr. Ajay Jumar", specialty: "Oral & Maxillofacial Surgeon" },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">About Sakthi Dental Clinic</h1>
          <p className="text-lg text-primary-foreground/90 max-w-3xl mx-auto">
            Over 20 years of excellence in dental care, serving the Hosur community with compassion and expertise
          </p>
        </div>
      </section>

      {/* Dr. Anupriya Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img src="/dr-anupriya.jpg" alt="Dr. Anupriya" className="rounded-lg shadow-lg w-full h-auto" />
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">Get to Know Dr. Anupriya</h2>
              <h3 className="text-xl text-accent font-semibold mb-4">Your Trusted Partner in Dental Care</h3>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Bringing over 20 years of expertise, Dr. Anupriya stands as a leading figure in modern dentistry at
                  Hosur. A proud alumna of the renowned Government Dental College, she began her professional journey
                  after graduating in 2000. Her passion for delivering exceptional dental care was further nurtured
                  during six impactful years at Mathura Clinic, where she refined her clinical skills and deepened her
                  commitment to patient wellbeing.
                </p>
                <p>
                  In 2004, Dr. Anupriya established Sakthi Dental Clinic in Hosur with a clear vision — to make
                  high-quality dental care accessible to all. Her dedication extends beyond private practice, reflected
                  in her long-standing service with the Primary Health Center at Chandara Hospital, where she has been a
                  trusted dental consultant for over a decade.
                </p>
                <p>
                  At Sakthi Dental Clinic, we believe that a healthy smile is a gateway to confidence and wellbeing. Our
                  clinic blends advanced dental technology with a warm, patient-friendly environment to ensure every
                  visit is comfortable and stress-free. From routine check-ups 
to specialized treatments, we prioritize personalized care tailored to your unique dental 
needs. 
Whether you're looking for preventive care, cosmetic enhancements, or restorative 
solutions, Dr. Anupriya and her team are committed to delivering excellence at every 
step. Because here, your smile is not just treated — it is celebrated.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-card-foreground mb-4">Our Vision & Mission</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="text-2xl font-bold text-card-foreground mb-4">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  At Sakthi Dental Clinic, our mission is to redefine oral healthcare by delivering personalized,
                  compassionate, and advanced dental services. We are committed to creating a welcoming environment
                  where patients feel comfortable and confident in taking charge of their dental health. By integrating
                  state-of-the-art technology with patient-centric care, we ensure that every treatment enhances not
                  only your smile but also your overall well-being.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-6">
                  <Heart className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="text-2xl font-bold text-card-foreground mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our vision is to be a leading force in modern dentistry, known for setting new standards in patient
                  care, innovation, and community engagement. At Sakthi Dental Clinic, we believe that building trust,
                  encouraging preventive practices, and fostering a culture of excellence are key to making a lasting
                  impact. We aspire to not only deliver exceptional dental outcomes but also to contribute positively to
                  the community through awareness initiatives and outreach programs.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Our Team of Doctors</h2>
            <p className="text-muted-foreground text-lg">Expert specialists dedicated to your oral health</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {doctors.map((doctor, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-10 h-10 text-accent-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-2">{doctor.name}</h3>
                  <p className="text-accent font-medium">{doctor.specialty}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-card-foreground mb-4">Our Core Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-3">Compassionate Care</h3>
              <p className="text-muted-foreground">
                Every patient receives personalized attention with empathy and understanding.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-3">Excellence</h3>
              <p className="text-muted-foreground">
                We maintain the highest standards in dental care and continuous professional development.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-3">Community Focus</h3>
              <p className="text-muted-foreground">
                Committed to improving oral health awareness and accessibility in our community.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
