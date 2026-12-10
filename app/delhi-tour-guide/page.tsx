import CityGuidePage, { cityGuideMetadata } from "@/components/guide/CityGuidePage";

// Copy lives in data/cityGuides.ts; prices come from data/guidePricing.ts and data/plans.
export const metadata = cityGuideMetadata("delhi");

export default function DelhiTourGuidePage() {
    return <CityGuidePage cityKey="delhi" />;
}
