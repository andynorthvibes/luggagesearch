import Link from "next/link";
import type { Metadata } from "next";
import GuideArticle from "@/components/GuideArticle";

export const metadata: Metadata = {
  title: "EU Free Cabin Bag Rules 2027: What the Law Says",
  description:
    "From 23 October 2027 a 40 x 30 x 15 cm personal item is free on flights from the EU, and fares must show a cabin bag by default. What changes, and what doesn't.",
  alternates: {
    canonical: "/guides/eu-cabin-bag-rules-2027",
  },
};

// Read against the published text of Regulation (EU) 2026/2202 on EUR-Lex
// (OJ 2 October 2026) on 7 December 2026.
const FAQ = [
  {
    q: "When do the new EU cabin bag rules start?",
    a: "Regulation (EU) 2026/2202 applies from 23 October 2027. It was published in the EU Official Journal on 2 October 2026. Until the start date, each airline's own baggage policy still applies.",
  },
  {
    q: "Is a 7 kg cabin bag free under the new EU rules?",
    a: "Not as such. The free item guaranteed by the regulation is a personal item of up to 40 x 30 x 15 cm, or one that fits under the seat in front. A cabin bag for the overhead locker must be allowed subject to cabin space, and fares that include one must be shown by default, but airlines may still sell cheaper fares to passengers who choose to travel without it. The 7 kg / 100 cm free bag reported in the news was the European Parliament's proposal; the published text leaves cabin-bag size to each airline.",
  },
  {
    q: "Which flights are covered?",
    a: "All flights departing from an airport in the EU. Flights from outside the EU into the EU are covered only when the airline is an EU carrier and the passenger has not already received equivalent rights in the departure country.",
  },
  {
    q: "Can an airline charge me if my cabin bag has to go in the hold?",
    a: "No. If safety, cabin space or a change of aircraft means your cabin bag has to travel in the hold, the regulation says this must be at no extra cost to you.",
  },
];

export default function EuCabinBagRules2027() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <GuideArticle href="/guides/eu-cabin-bag-rules-2027" title="EU cabin bag rules from 2027">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p>
        Headlines in 2026 said the EU was making cabin bags free. The law that was actually published, Regulation
        (EU) 2026/2202, is narrower than that. We read the text on EUR-Lex. Here is what it guarantees, what it
        leaves to the airlines, and when it starts.
      </p>

      <h2>The short version</h2>
      <table>
        <thead>
          <tr>
            <th>Rule</th>
            <th>What the regulation says</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="font-semibold">Start date</td>
            <td>Applies from 23 October 2027</td>
          </tr>
          <tr>
            <td className="font-semibold">Personal item</td>
            <td>Free on every fare: max 40 x 30 x 15 cm, or fits under the seat in front</td>
          </tr>
          <tr>
            <td className="font-semibold">Cabin bag (overhead)</td>
            <td>Must be allowed, subject to cabin space. Fares including one are shown by default</td>
          </tr>
          <tr>
            <td className="font-semibold">Cheaper fare without cabin bag</td>
            <td>Still allowed, if you choose it</td>
          </tr>
          <tr>
            <td className="font-semibold">Cabin bag moved to the hold</td>
            <td>No extra charge</td>
          </tr>
          <tr>
            <td className="font-semibold">Cabin bag size and weight</td>
            <td>Set by each airline (a &quot;reasonable policy&quot;), shown at booking</td>
          </tr>
        </tbody>
      </table>

      <h2>What becomes free</h2>
      <p>
        Only one thing is guaranteed free of charge on every ticket: a <strong>personal item</strong>. The
        regulation defines it as a bag of at most <strong>40 x 30 x 15 cm</strong>, or one that fits under the
        seat in front of you. That is the same size many airlines already allow on their cheapest fares (see{" "}
        <Link href="/guides/personal-item-size-by-airline">personal item size by airline</Link>). The airlines that
        allow a bigger free bag today, such as Ryanair (40 x 30 x 20 cm) or easyJet (45 x 36 x 20 cm), can keep
        doing so.
      </p>

      <h2>What happens to the cabin bag</h2>
      <p>
        Airlines must let you bring a piece of hand baggage into the cabin, subject to the space on board, and the
        fare that includes it must be the one shown by default when you search. But they can still offer a cheaper
        fare to passengers who choose to travel without one. In practice, that means the price you see first
        should include a cabin bag, and the bag-free fare becomes the option you pick, not the other way round.
      </p>
      <p>
        The regulation does not set a size or weight for the cabin bag. It asks airlines for a reasonable policy
        and says they must tell you the maximum dimensions and weight when you book. So today&apos;s different
        limits (55 x 40 x 20 cm on Ryanair, 56 x 45 x 25 cm on easyJet, and so on) don&apos;t disappear. Check
        your bag against 53 airlines with our <Link href="/tools/carry-on-checker">carry-on checker</Link>.
      </p>

      <h2>Why the news said &quot;free 7 kg cabin bag&quot;</h2>
      <p>
        The European Parliament wanted a free cabin bag of up to 7 kg and 100 cm in total dimensions on every
        fare. That was its negotiating position, and it was widely reported. The final text agreed with EU
        governments is different: the free item is the personal item, and the cabin bag is handled through
        default pricing rather than a ban on charging for it.
      </p>

      <h2>No fee when your bag goes in the hold</h2>
      <p>
        If your cabin bag can&apos;t travel in the cabin because of safety, lack of space or a change of aircraft,
        the airline may put it in the hold, but at no further cost to you. That ends charges for bags that are
        gate-checked only because the overhead lockers are full.
      </p>

      <h2>Which flights are covered</h2>
      <p>
        The rules cover every flight departing from an EU airport, whichever airline operates it. Flights into the
        EU from outside are covered only if the airline is an EU carrier and you didn&apos;t already get
        equivalent rights in the departure country. A flight from London to Spain on a UK airline is therefore not
        covered, while the return flight from Spain is.
      </p>

      <h2>What to do now</h2>
      <p>
        Nothing changes before 23 October 2027. Until then, the rules in each of our airline guides still apply,
        and fares without a cabin bag remain the default on most budget airlines. If you are buying a new
        under-seat bag, 40 x 30 x 15 cm is the size that will be free on every airline from late 2027.
      </p>

      <h2>Frequently asked questions</h2>
      <div className="space-y-2">
        {FAQ.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>

      <h2>Sources</h2>
      <ul className="text-sm">
        <li>
          <a href="https://eur-lex.europa.eu/eli/reg/2026/2202/oj/eng" target="_blank" rel="noopener noreferrer nofollow">
            Regulation (EU) 2026/2202, Official Journal of the EU, 2 October 2026
          </a>{" "}
          (Articles 2, 3, 6b and 11a, recitals 43 and 45). Last verified: 7 December 2026.
        </li>
      </ul>
    </GuideArticle>
  );
}
