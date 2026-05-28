import { Section, Shell } from "@/components/Shell";
import { screenAssets } from "@/lib/data";

export default function ScreensPage() {
  return (
    <Shell>
      <Section eyebrow="Screens and visuals" title="Product screens">
        <p className="max-w-3xl text-xl leading-8 text-slateText">
          Browse the core product surfaces that make Pedigree understandable to investors,
          buyers, builders, and employees.
        </p>
      </Section>
      <section className="pb-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 md:grid-cols-2 md:px-6 xl:grid-cols-3">
          {screenAssets.map(([file, title, description, audience, proof, category]) => (
            <article key={file} className="rounded-panel border border-line bg-white p-3 shadow-panel">
              <img
                src={`/images/generated/${file}`}
                alt={`${title} product visual`}
                className="aspect-video w-full rounded-[6px] object-cover"
              />
              <div className="p-3">
                <div className="mb-3 flex flex-wrap gap-2">
                  <span className="rounded-panel bg-steel/10 px-2 py-1 text-[11px] font-semibold text-steel">
                    {category}
                  </span>
                  <span className="rounded-panel bg-teal/10 px-2 py-1 text-[11px] font-semibold text-teal">
                    {audience}
                  </span>
                </div>
                <h2 className="text-lg font-semibold">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-slateText">{description}</p>
                <p className="mt-3 border-t border-line pt-3 text-xs leading-5 text-slateText">
                  {proof}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Shell>
  );
}
