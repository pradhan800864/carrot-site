export interface Product {
    id: string;
    name: string;
    subName: string;
    price: string;
    description: string;
    folderPath: string;
    themeColor: string;
    gradient: string;
    features: string[];
    stats: { label: string; val: string }[];
    section1: { title: string; subtitle: string };
    section2: { title: string; subtitle: string };
    section3: { title: string; subtitle: string };
    section4: { title: string; subtitle: string };
    detailsSection: { title: string; description: string; imageAlt: string };
    freshnessSection: { title: string; description: string };
    buyNowSection: {
        price: string;
        unit: string;
        processingParams: string[];
        deliveryPromise: string;
        returnPolicy: string;
    };
}

export const products: Product[] = [
    {
        id: "carrot",
        name: "Radiant Carrot",
        subName: "Golden glow.",
        price: "₹130",
        description: "Rich in Beta-Carotene - No preservatives - 100% roots",
        folderPath: "/images/carrot",
        themeColor: "#FF9800",
        gradient: "linear-gradient(135deg, #FF9800 0%, #EF6C00 100%)",
        features: ["Rich in Beta-Carotene", "No preservatives", "100% roots"],
        stats: [{ label: "Sugar", val: "2g" }, { label: "Water", val: "0%" }, { label: "Purity", val: "100%" }],
        section1: { title: "Radiant Carrot.", subtitle: "Golden glow." },
        section2: { title: "Harvested at dawn.", subtitle: "Crunchy, sweet carrots pulled from the earth at peak vitality." },
        section3: { title: "Visionary nutrition.", subtitle: "Packed with beta-carotene to fuel your eyes and skin from within." },
        section4: { title: "Rooted in purity.", subtitle: "" },
        detailsSection: {
            title: "The Root of Wellness",
            description: "Our Radiant Carrot juice is cold-pressed from 100% organic carrots. Known for their vibrant orange hue and natural sweetness, they are processed immediately to retain the enzymes and vitamins that heat destroys. It's not just juice; it's liquid vitality.",
            imageAlt: "Carrot Details"
        },
        freshnessSection: {
            title: "Soil to Seal",
            description: "We respect the root. Our cold-press technology extracts every drop of nutrient-dense nectar without applying heat. HPP technology then locks in the flavor and freshness for weeks, ensuring that the first sip tastes just like biting into a fresh carrot."
        },
        buyNowSection: {
            price: "₹130",
            unit: "per 300ml bottle",
            processingParams: ["Cold Pressed", "Raw & Unfiltered", "HPP Treated"],
            deliveryPromise: "Delivered chilled within 24 hours. Freshness guaranteed.",
            returnPolicy: "Love the glow or your money back."
        }
    }
];
