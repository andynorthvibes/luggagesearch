import Link from "next/link";
import type { Metadata } from "next";
import GuideArticle from "@/components/GuideArticle";
import { CARRY_ON_PICKS } from "@/lib/amazonPicks";

export const metadata: Metadata = {
  title: "ANA Baggage Allowance: 10 kg Cabin, 2 x 23 kg Checked",
  description:
    "ANA allows 10 kg of cabin baggage in total (55 x 40 x 25 cm). Economy includes up to 2 checked bags of 23 kg, now on domestic Japan flights too, depending on fare.",
  alternates: {
    canonical: "/guides/ana-baggage-allowance",
  },
};

const fareRows: { fare: string; checkedBags: string }[] = [
  { fare: "Economy (international)", checkedBags: "0 to 2 bags of 23 kg, depending on fare" },
  { fare: "Premium Economy (international)", checkedBags: "Up to 2 bags of 23 kg" },
  { fare: "Business Class (international)", checkedBags: "Up to 2 bags of 32 kg" },
  { fare: "First Class (international)", checkedBags: "3 bags of 32 kg" },
  { fare: "Economy (domestic Japan)", checkedBags: "Up to 2 bags of 23 kg, depending on fare" },
  { fare: "First Class / Premium Class (domestic Japan)", checkedBags: "Up to 3 bags of 32 kg" },
];

export default function AnaBaggageAllowance() {
  return (
    <GuideArticle href="/guides/ana-baggage-allowance" title="ANA baggage allowance, by fare" amazonPicks={CARRY_ON_PICKS}>
      <p>
        Since May 19, 2026, ANA&apos;s domestic Japan flights use the same piece-based checked baggage system as
        its international flights. Domestic Economy now includes up to two bags of 23 kg each, depending on the
        fare, instead of the old 20 kg total. The cabin allowance is the same everywhere: 10 kg in total.
      </p>

      <h2>Cabin bag</h2>
      <p>
        ANA sets a combined 10 kg weight limit across your cabin bag and personal item together -- a notably
        strict cap compared to airlines that allow more per item. Maximum dimensions are 55 x 40 x 25 cm, though
        smaller aircraft with under 100 seats use a reduced 45 x 35 x 20 cm limit instead. Check your bag against
        ANA and 52 other airlines with our <Link href="/tools/carry-on-checker">carry-on checker</Link>.
      </p>

      <h2>Checked baggage by fare and route</h2>
      <table>
        <thead>
          <tr>
            <th>Fare / route</th>
            <th>Checked baggage included</th>
          </tr>
        </thead>
        <tbody>
          {fareRows.map((row) => (
            <tr key={row.fare}>
              <td className="font-semibold">{row.fare}</td>
              <td>{row.checkedBags}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Each bag can be up to 158 cm in total dimensions, including wheels and handles. On domestic Japan
        flights, extra bags cost JPY 5,500 each, a bag of 23 to 32 kg costs JPY 1,100 extra (JPY 500 on some
        routes) and 32 to 45 kg costs JPY 5,500. No single piece can exceed 45 kg. International excess fees
        depend on the route, so check ANA&apos;s fee calculator before you fly.
      </p>

      <h2>Elite status</h2>
      <p>
        ANA Mileage Club members at Bronze, Platinum, and Diamond tiers each get one additional free checked
        piece. Notably, no US co-branded ANA credit card currently offers a baggage bonus, unlike several US
        domestic carriers&apos; cards.
      </p>

      <h2>Bottom line</h2>
      <p>
        Pack to 10 kg across your cabin bag and personal item together, and to 23 kg per checked bag in Economy.
        On the cheapest international Economy fares, check whether your ticket includes a checked bag at all. See our{" "}
        <Link href="/guides/best-checked-luggage">checked luggage guide</Link> for bags built for a 23 kg limit.
      </p>

      <h2>Sources</h2>
      <ul className="text-sm">
        <li>
          <a href="https://www.ana.co.jp/en/us/guide/boarding-procedures/baggage/domestic/free/" target="_blank" rel="noopener noreferrer nofollow">
            ANA — Checked baggage on Japan domestic flights
          </a>{" "}
          and{" "}
          <a href="https://www.ana.co.jp/en/ca/international/prepare/baggage/checked-in" target="_blank" rel="noopener noreferrer nofollow">
            ANA — Checked baggage on international flights
          </a>
        </li>
        <li>
          Official baggage policy — check current rules directly on 
          <a href="https://www.ana.co.jp" target="_blank" rel="noopener noreferrer nofollow">ana.co.jp</a> 
          before flying, since fares and allowances change. Last verified: 7 December 2026.
        </li>
      </ul>
    </GuideArticle>
  );
}
