import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Container } from "@/components/container";

const items = [
  {
    question: "Does Agen require an internet connection?",
    answer:
      "Agen runs offline by default. DuckDuckGo MCP requests the network only when invoked inside a plan.",
  },
  {
    question: "How do I manage API keys?",
    answer:
      "Keys live in %USERPROFILE%\\Desktop\\AgenWS\\config.json. Agen never transmits them to remote services.",
  },
  {
    question: "Can I extend the MCP pipeline?",
    answer:
      "Yes. Register custom servers inside config.json and Agen will launch them via stdio with restart policies.",
  },
];

export function PricingFaq() {
  return (
    <section>
      <Container>
        <Accordion type="single" collapsible className="space-y-4">
          {items.map((item, index) => (
            <AccordionItem value={`item-${index}`} key={item.question}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}
