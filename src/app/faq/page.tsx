import { Section, Shell } from "@/components/Shell";
import { faqs } from "@/lib/data";

export default function FAQPage() {
  return (
    <Shell>
      <Section eyebrow="FAQ" title="Common questions">
        <div className="grid gap-4">
          {faqs.map(([question, answer]) => (
            <details key={question} className="rounded-panel border border-line bg-white p-5 shadow-panel" open>
              <summary className="cursor-pointer text-lg font-semibold">{question}</summary>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slateText">{answer}</p>
            </details>
          ))}
        </div>
      </Section>
    </Shell>
  );
}
