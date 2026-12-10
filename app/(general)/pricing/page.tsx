import type { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Pricing',
    description: 'Página de Pricing',
    keywords: ['Pricing', 'Hola']
};


export default function PricingPage() {
    return (
        <>
            <span className="text-7xl">Pricing Page</span>
        </>
    )
}