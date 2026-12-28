import Link from 'next/link';
import { landingPageDetails } from '../../data/landingPageDetails';

export default function LandingPageDetails({ page }) {
  const details = landingPageDetails[page];

  if (!details) {
    throw new Error(`Missing landing page details for "${page}"`);
  }

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: details.faqs.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
  const howToJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: details.heading,
    step: details.steps.map((text, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      text,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd).replace(/</g, '\\u003c') }}
      />
      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-slate-900 mb-4">{details.heading}</h2>
        {details.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-slate-700 mb-4">{paragraph}</p>
        ))}

        <div className="overflow-x-auto my-6">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="mb-2 text-left font-semibold text-slate-900">Barfi at a glance: feature and limitation</caption>
            <thead>
              <tr className="bg-slate-100">
                <th scope="col" className="border border-slate-300 p-3">Topic</th>
                <th scope="col" className="border border-slate-300 p-3">What Barfi offers</th>
                <th scope="col" className="border border-slate-300 p-3">What to keep in mind</th>
              </tr>
            </thead>
            <tbody>
              {details.comparison.map(([topic, offer, limitation]) => (
                <tr key={topic}>
                  <th scope="row" className="border border-slate-300 p-3 font-medium">{topic}</th>
                  <td className="border border-slate-300 p-3">{offer}</td>
                  <td className="border border-slate-300 p-3">{limitation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="text-xl font-semibold text-slate-900 mt-8 mb-3">Quick-start steps</h3>
        <ol className="list-decimal pl-6 space-y-2 text-slate-700 mb-6">
          {details.steps.map((step) => <li key={step}>{step}</li>)}
        </ol>

        <h3 className="text-xl font-semibold text-slate-900 mt-8 mb-3">Safety checklist</h3>
        <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6">
          {details.checklist.map((item) => <li key={item}>{item}</li>)}
        </ul>

        <h3 className="text-xl font-semibold text-slate-900 mt-8 mb-3">Frequently asked questions</h3>
        {details.faqs.map(([question, answer]) => (
          <details key={question} className="bg-slate-50 p-4 rounded-lg mb-4">
            <summary className="font-semibold text-slate-900 cursor-pointer">{question}</summary>
            <p className="mt-2 text-slate-600">{answer}</p>
          </details>
        ))}

        <nav aria-label="Related reading" className="mt-8">
          <h3 className="font-semibold text-slate-900 mb-2">Related reading</h3>
          <ul className="list-disc pl-6 space-y-1">
            {details.links.map(([href, label]) => (
              <li key={href}><Link href={href} className="text-pink-700 hover:underline">{label}</Link></li>
            ))}
          </ul>
        </nav>
      </section>
    </>
  );
}
