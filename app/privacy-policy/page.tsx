import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">Privacy Policy</h1>
          <p className="text-lg text-primary-foreground/90 max-w-3xl mx-auto">
            Your privacy and data protection are important to us
          </p>
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-8 lg:p-12">
                <div className="prose prose-lg max-w-none">
                  <p className="text-muted-foreground mb-8">
                    At Sakthi Dental Clinic, we are committed to protecting your privacy. This Privacy Policy outlines
                    how we collect, use, store, and disclose information from visitors and users of our website.
                  </p>

                  <h2 className="text-2xl font-bold text-card-foreground mb-4">1. Information We Collect</h2>
                  <p className="text-muted-foreground mb-4">
                    We may collect personal identification information from users in several ways, including when users:
                  </p>
                  <ul className="list-disc pl-6 text-muted-foreground mb-6">
                    <li>Visit our website</li>
                    <li>Fill out forms (e.g contact or appointment requests)</li>
                    <li>Engage with features, services, or resources on our site</li>
                  </ul>

                  <p className="text-muted-foreground mb-4">Types of information we may collect include:</p>
                  <ul className="list-disc pl-6 text-muted-foreground mb-6">
                    <li>Name</li>
                    <li>Email address</li>
                    <li>Phone number</li>
                  </ul>

                  <p className="text-muted-foreground mb-6">
                    Users can visit our site anonymously. We only collect personal data when it is voluntarily submitted
                    by users. Refusing to provide certain personal information may limit access to some site features or
                    services.
                  </p>

                  <p className="text-muted-foreground mb-6">
                    We may also gather non-personal identification information, such as:
                  </p>
                  <ul className="list-disc pl-6 text-muted-foreground mb-8">
                    <li>Browser type</li>
                    <li>Device details</li>
                    <li>Operating system</li>
                    <li>Internet service provider</li>
                    <li>Technical data related to user interaction with the site</li>
                  </ul>

                  <h2 className="text-2xl font-bold text-card-foreground mb-4">2. Cookies</h2>
                  <p className="text-muted-foreground mb-6">
                    Our website may use "cookies" to enhance the user experience. Cookies are small files stored on a
                    user's device for record-keeping purposes and to track preferences or site activity.
                  </p>
                  <p className="text-muted-foreground mb-8">
                    Users can set their browser to refuse cookies or alert them when cookies are being used. Please note
                    that disabling cookies may affect some site functionality.
                  </p>

                  <h2 className="text-2xl font-bold text-card-foreground mb-4">3. How We Use Your Information</h2>
                  <p className="text-muted-foreground mb-4">
                    Collected information may be used for the following purposes:
                  </p>
                  <ul className="list-disc pl-6 text-muted-foreground mb-8">
                    <li>
                      <strong>To operate and manage the website:</strong> Ensuring content displays properly and
                      services run smoothly.
                    </li>
                    <li>
                      <strong>To improve customer service:</strong> Helping us respond to inquiries more efficiently.
                    </li>
                    <li>
                      <strong>To enhance the website experience:</strong> Feedback provided may help us improve content,
                      usability, and performance.
                    </li>
                    <li>
                      <strong>To communicate via email:</strong> We may use the email address to respond to inquiries,
                      appointments, or service updates.
                    </li>
                  </ul>

                  <h2 className="text-2xl font-bold text-card-foreground mb-4">4. Data Security</h2>
                  <p className="text-muted-foreground mb-8">
                    We implement appropriate security measures for data collection, storage, and processing to safeguard
                    your personal information from unauthorized access, alteration, or destruction.
                  </p>

                  <h2 className="text-2xl font-bold text-card-foreground mb-4">5. Information Sharing</h2>
                  <p className="text-muted-foreground mb-6">
                    We do not sell, trade, or rent personal identification information to third parties.
                  </p>
                  <p className="text-muted-foreground mb-8">
                    We may share general demographic data (not linked to any personal information) with trusted partners
                    or affiliates to improve service delivery and site performance.
                  </p>

                  <h2 className="text-2xl font-bold text-card-foreground mb-4">6. Children's Privacy</h2>
                  <p className="text-muted-foreground mb-8">
                    In compliance with the Children's Online Privacy Protection Act (COPPA), we do not knowingly collect
                    any personal information from children under the age of 13. Our site is not intended to attract
                    users below this age group.
                  </p>

                  <h2 className="text-2xl font-bold text-card-foreground mb-4">7. Changes to This Policy</h2>
                  <p className="text-muted-foreground mb-8">
                    Sakthi Dental Clinic may update this Privacy Policy from time to time. We encourage users to review
                    this page periodically to stay informed about how we protect your information.
                  </p>

                  <h2 className="text-2xl font-bold text-card-foreground mb-4">8. Acceptance of Terms</h2>
                  <p className="text-muted-foreground mb-6">
                    By using this website, you agree to this policy. If you do not accept our Privacy Policy, please do
                    not use our website.
                  </p>
                  <p className="text-muted-foreground mb-8">
                    Continued use of the site following any updates will be deemed as your acceptance of the revised
                    policy.
                  </p>

                  <h2 className="text-2xl font-bold text-card-foreground mb-4">9. Contact Us</h2>
                  <p className="text-muted-foreground mb-4">
                    If you have any questions about this Privacy Policy or your interactions with our site, please
                    contact us:
                  </p>
                  <div className="bg-muted p-6 rounded-lg">
                    <p className="text-card-foreground mb-2">
                      <strong>Address:</strong> B2/8, SBM Layout, Anthivadi, Hosur, Tamil Nadu 635109, India
                    </p>
                    <p className="text-card-foreground mb-2">
                      <strong>Email:</strong> info@sakthidentalclinic.in
                    </p>
                    <p className="text-card-foreground">
                      <strong>Phone:</strong> +91 9862890897 / +91 9363298118
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
