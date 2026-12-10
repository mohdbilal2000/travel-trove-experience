import CityGuidePage, { cityGuideMetadata } from "@/components/guide/CityGuidePage";

// Copy lives in data/cityGuides.ts; prices come from data/guidePricing.ts and data/plans.
export const metadata = cityGuideMetadata("agra");

export default function AgraTourGuidePage() {
    return <CityGuidePage cityKey="agra" />;
}
