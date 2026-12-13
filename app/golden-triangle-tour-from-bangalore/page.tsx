import TourLanding, { landingMetadata } from "@/components/landing/TourLanding";
import { fromBangalore } from "@/data/landingPages";

export const metadata = landingMetadata(fromBangalore);

export default function Page() {
    return <TourLanding config={fromBangalore} />;
}
