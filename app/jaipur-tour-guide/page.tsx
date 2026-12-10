import CityGuidePage, { cityGuideMetadata } from "@/components/guide/CityGuidePage";

// Copy lives in data/cityGuides.ts; prices come from data/guidePricing.ts and data/plans.
export const metadata = cityGuideMetadata("jaipur");

export default function JaipurTourGuidePage() {
    return <CityGuidePage cityKey="jaipur" />;
}
