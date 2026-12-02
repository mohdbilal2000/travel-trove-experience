
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface BreadcrumbsProps {
    items: BreadcrumbItem[];
    className?: string;
}

export default function Breadcrumbs({ items, className }: BreadcrumbsProps) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://www.guideindiatours.com"
            },
            ...items.map((item, index) => ({
                "@type": "ListItem",
                "position": index + 2,
                "name": item.label,
                "item": item.href ? `https://www.guideindiatours.com${item.href}` : undefined
            }))
        ]
    };

    // Callers on a dark photo hero pass a white text class; the trail then uses light inks.
    const onDark = /\btext-white\b/.test(className ?? "");
    const linkInk = onDark ? "text-white/75 hover:text-white" : "text-gray-500 hover:text-maroon-600";

    return (
        <nav aria-label="Breadcrumb" className={cn("flex flex-wrap items-center text-sm mb-6", className)}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <ol className="flex items-center space-x-2">
                <li>
                    <Link href="/" className={cn(linkInk, "transition-colors flex items-center")}>
                        <Home size={14} className="mr-1" />
                        <span className="sr-only">Home</span>
                    </Link>
                </li>
                {items.map((item, index) => (
                    <li key={index} className="flex items-center space-x-2">
                        <ChevronRight size={14} className={onDark ? "text-white/50" : "text-gray-300"} />
                        {item.href ? (
                            <Link href={item.href} className={cn(linkInk, "transition-colors")}>
                                {item.label}
                            </Link>
                        ) : (
                            <span className={cn("font-medium line-clamp-1", onDark ? "text-white" : "text-gray-900")} aria-current="page">{item.label}</span>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
}
