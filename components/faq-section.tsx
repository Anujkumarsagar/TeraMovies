import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"

const faqs = [
  {
    question: "What is StreamVibe?",
    answer: "StreamVibe is a streaming service that allows you to watch movies and shows on-demand across various devices.",
  },
  {
    question: "How much does StreamVibe cost?",
    answer: "StreamVibe offers different plans starting from $9.99/month. You can choose the plan that best suits your needs.",
  },
  {
    question: "What content is available on StreamVibe?",
    answer: "StreamVibe offers a wide variety of content including movies, TV shows, documentaries, and original productions.",
  },
  {
    question: "How can I watch StreamVibe?",
    answer: "You can watch StreamVibe on various devices including smartphones, tablets, smart TVs, laptops, and gaming consoles.",
  },
]

export default function FaqSection() {
  return (
    <section className="py-24 bg-black/50">
      <div className="container px-4 md:px-6">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight">Frequently Asked Questions</h2>
          <Button className="border  rounded-xl bg-[#E50914] ">Ask a Question</Button>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

