"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronDown, ChevronUp } from "lucide-react"
import Link from 'next/link'
export default function FAQPage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)

  const faqs = [
    {
      question: "Can medication completely relieve tooth pain?",
      answer:
        "Not entirely. While medications may offer short-term relief, long-lasting relief requires identifying and treating the root cause of the pain through professional dental care.",
    },
    {
      question: "Does teeth scaling cause enamel damage, sensitivity, or gaps between teeth?",
      answer:
        "No. Scaling safely removes plaque and tartar from teeth and below the gum line. It doesn't damage enamel or create gaps. Some temporary sensitivity may occur, but it usually subsides as gums heal and reattach to the teeth.",
    },
    {
      question: "Can fluorosis stains be removed through scaling?",
      answer:
        "Scaling can remove surface (extrinsic) stains but not fluorosis, which is an internal (intrinsic) stain. Fluorosis may require treatments like bleaching, veneers, or crowns for cosmetic improvement.",
    },
    {
      question: "Can painful teeth be treated with fillings?",
      answer:
        "Not always. If the cavity has reached the pulp—the innermost layer of the tooth—simple filling won't help. In such cases, root canal treatment or tooth extraction might be necessary. Fillings are effective only when the damage is limited to the outer layers (enamel and dentin).",
    },
    {
      question: "Is placing a cap or crown necessary after root canal treatment (RCT)?",
      answer:
        "Yes. A crown is recommended after RCT to protect the treated tooth, which may be weaker due to decay. It prevents fractures and adds durability, especially during chewing.",
    },
    {
      question: "Can milk teeth need root canal treatment (RCT)?",
      answer:
        "Yes. If a milk tooth has a deep cavity and is likely to remain in the mouth for some time, an RCT can preserve it and prevent infection or early loss.",
    },
    {
      question: "How can I maintain good oral hygiene?",
      answer:
        "Brush your teeth twice daily with proper technique, rinse after meals, floss regularly, and schedule routine check-ups with your dentist to maintain healthy teeth and gums.",
    },
    {
      question: "What is the best age to get braces?",
      answer:
        "Braces are most effective between ages 12 and 14, when the jaw and teeth are still developing. However, some cases may benefit from earlier intervention depending on the condition.",
    },
    {
      question: "Do all wisdom teeth need to be removed?",
      answer:
        "No. Wisdom teeth only require removal if they are impacted, infected, or causing pain due to crowding or damage to adjacent teeth.",
    },
    {
      question: "Is it important to replace missing teeth after extraction?",
      answer:
        "Yes. Replacing extracted teeth helps maintain proper bite alignment and prevents adjacent teeth from shifting, which can affect chewing and overall oral function.",
    },
    {
      question: "What are the benefits of dental implants?",
      answer:
        "Dental implants restore both the appearance and functionality of missing teeth. They provide a stable, natural-looking solution that can improve confidence and overall quality of life.",
    },
    {
      question: "Which type of toothbrush and toothpaste should I use?",
      answer:
        "Use a soft or medium-bristled toothbrush with a small head for better reach. Choose a non-abrasive fluoride toothpaste and replace your toothbrush every three months for optimal hygiene.",
    },
    {
      question: "What causes tooth sensitivity?",
      answer:
        "Tooth sensitivity can result from enamel wear (due to attrition or abrasion), tooth decay, exposed tooth roots, or hairline cracks in the teeth.",
    },
    {
      question: "How often should I see a dentist?",
      answer:
        "Visiting your dentist every six months is recommended for routine check-ups, professional cleaning, and preventive care to maintain good oral health.",
    },
  ]

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">Frequently Asked Questions</h1>
          <p className="text-lg text-primary-foreground/90 max-w-3xl mx-auto">
            Find answers to common questions about dental care and our services
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-0">
                    <button
                      className="w-full p-6 text-left flex justify-between items-center hover:bg-muted/50 transition-colors"
                      onClick={() => toggleFAQ(index)}
                    >
                      <h3 className="text-lg font-semibold text-card-foreground pr-4">{faq.question}</h3>
                      {openFAQ === index ? (
                        <ChevronUp className="w-5 h-5 text-accent flex-shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-accent flex-shrink-0" />
                      )}
                    </button>
                    {openFAQ === index && (
                      <div className="px-6 pb-6">
                        <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-card-foreground mb-4">Still Have Questions?</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Our friendly team is here to help. Contact us for personalized answers to your dental care questions.
          </p>
          <Link 
  href="/contact"
  className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 rounded-lg font-semibold transition-colors">
  Contact Us Today
</Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
