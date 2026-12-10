import { guideLevels, type GuideLevel } from "@/data/guidePricing";

/**
 * The guide price table. Every figure is read from data/guidePricing.ts, so the table,
 * the booking form and the FAQ answers cannot disagree.
 */
export default function GuidePriceTable({ levels = guideLevels, label }: { levels?: GuideLevel[]; label: string }) {
    return (
        <div className="bg-white border border-gray-100 rounded-2xl overflow-x-auto" tabIndex={0} role="region" aria-label={label}>
            <table className="w-full text-left text-base">
                <thead>
                    <tr className="border-b border-gray-100 text-[11px] font-black uppercase tracking-widest text-gray-500">
                        <th scope="col" className="py-3 pl-5 pr-3">Level</th>
                        <th scope="col" className="py-3 pr-3">What it is</th>
                        <th scope="col" className="py-3 pr-5">Starting price</th>
                    </tr>
                </thead>
                <tbody>
                    {levels.map((level) => (
                        <tr key={level.id} className="border-b border-gray-50 last:border-0 align-top">
                            <th scope="row" className="py-4 pl-5 pr-3 font-semibold text-gray-900">{level.name}</th>
                            <td className="py-4 pr-3 text-gray-700">{level.summary}</td>
                            <td className="py-4 pr-5 font-semibold text-maroon-600">
                                {level.halfDay && level.fullDay ? (
                                    <>
                                        <span className="block whitespace-nowrap">{level.halfDay} half day</span>
                                        <span className="block whitespace-nowrap">{level.fullDay} full day</span>
                                    </>
                                ) : (
                                    <span className="whitespace-nowrap">{level.price}</span>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
