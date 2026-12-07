import Link from "next/link";
import type { Metadata } from "next";
import GuideArticle from "@/components/GuideArticle";
import { CARRY_ON_PICKS } from "@/lib/amazonPicks";

export const metadata: Metadata = {
  title: "Jetstar Baggage Allowance: New Carry-On Rules 2027",
  description:
    "From February 2, 2027, Jetstar Airways fares include one 40 x 30 x 20 cm underseat bag. An overhead bag is a paid upgrade, and the 7 kg limit becomes 10 kg per item.",
  alternates: {
    canonical: "/guides/jetstar-baggage-allowance",
  },
};

export default function JetstarBaggageAllowance() {
  return (
    <GuideArticle href="/guides/jetstar-baggage-allowance" title="Jetstar baggage allowance" amazonPicks={CARRY_ON_PICKS}>
      <p>
        Jetstar is switching from a weight-based to a size-based carry-on allowance. Which rules apply depends on
        when you fly: flights on Jetstar Airways (JQ) departing on or after <strong>February 2, 2027</strong>{" "}
        use the new model, while earlier flights and all Jetstar Japan (GK) flights keep the old 7 kg rule.
      </p>

      <h2>Flights from February 2, 2027</h2>
      <table>
        <thead>
          <tr>
            <th>Allowance</th>
            <th>What you can bring</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="font-semibold">Included on every fare</td>
            <td>One underseat bag, max 40 x 30 x 20 cm</td>
          </tr>
          <tr>
            <td className="font-semibold">Upgrade or select bundles</td>
            <td>Underseat bag plus an overhead bag, max 56 x 36 x 23 cm</td>
          </tr>
          <tr>
            <td className="font-semibold">Weight</td>
            <td>The 7 kg limit is removed; each item can weigh up to 10 kg</td>
          </tr>
          <tr>
            <td className="font-semibold">Infants on a lap</td>
            <td>An underseat bag of their own is included</td>
          </tr>
        </tbody>
      </table>
      <p>
        The practical change: a small wheeled carry-on that was included on the cheapest Starter fare is no
        longer included. If your bag goes in the overhead locker, you need the upgrade or a bundle that includes
        it. Bags over the size or item limit may have to be checked, for a fee.
      </p>

      <h2>Already booked?</h2>
      <p>
        If you booked before August 5, 2026 for a Jetstar Airways flight departing on or after February 2, 2027,
        Jetstar adds Priority Carry-on to the booking at no extra cost, whatever fare you bought, and refunds any
        +7kg extra carry-on you paid for. Group bookings are excluded.
      </p>

      <h2>Flights before February 2, 2027, and Jetstar Japan</h2>
      <p>
        The Starter fare includes 7 kg of carry-on across two items: a main bag of up to 56 x 36 x 23 cm and a
        small item that fits under the seat. It can be raised to 14 kg (no single item over 10 kg) with the +7kg
        Extra Carry-On Baggage add-on or a fare or bundle that includes it. If a trip mixes Jetstar Airways and
        Jetstar Japan flights, each leg follows its own airline&apos;s rule.
      </p>

      <h2>Checked baggage</h2>
      <p>
        Checked baggage isn&apos;t included on the cheapest fares. Up to 40 kg can be bought online during
        booking, and checked weight can never be used to top up your carry-on allowance. Check your bag against
        Jetstar and 52 other airlines with our <Link href="/tools/carry-on-checker">carry-on checker</Link>, or see
        how its new underseat size compares in{" "}
        <Link href="/guides/personal-item-size-by-airline">personal item size by airline</Link>.
      </p>

      <h2>Bottom line</h2>
      <p>
        For Jetstar Airways flights from February 2, 2027, pack for a 40 x 30 x 20 cm underseat bag unless
        you&apos;ve paid for the overhead upgrade. A soft backpack is the safest choice, since it can be squeezed
        into the sizer.
      </p>

      <h2>Sources</h2>
      <ul className="text-sm">
        <li>
          <a href="https://www.jetstar.com/au/en/flights/baggage/carry-on-baggage-updated" target="_blank" rel="noopener noreferrer nofollow">
            Jetstar — Carry-on baggage from 2 February 2027
          </a>{" "}
          and{" "}
          <a href="https://www.jetstar.com/au/en/flights/baggage/carry-on-baggage" target="_blank" rel="noopener noreferrer nofollow">
            Jetstar — Carry-on baggage (current rules)
          </a>
          . Last verified: 7 December 2026.
        </li>
      </ul>
    </GuideArticle>
  );
}
