import TourLanding, { landingMetadata } from "@/components/landing/TourLanding";
import { privateGuidedIndia } from "@/data/landingPages";

export const metadata = landingMetadata(privateGuidedIndia);

export default function Page() {
    return <TourLanding config={privateGuidedIndia} />;
}
