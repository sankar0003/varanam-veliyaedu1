import React from "react";

export interface TemplatePart {
    id: string;
    d: string; // Path data
    fill?: string; // Default fill
}

export interface Template {
    id: string;
    name: string;
    tamilName: string;
    viewBox: string;
    parts: TemplatePart[];
    decorations?: React.ReactNode; // Eyes, lines, etc. that are not colorable
}

export const templates: Template[] = [
    {
        id: "elephant",
        name: "Elephant",
        tamilName: "யானை",
        viewBox: "0 0 200 200",
        parts: [
            { id: "body", d: "M40,100 Q40,50 90,50 T140,100 V150 H120 V120 H60 V150 H40 Z" },
            { id: "ear", d: "M40,80 Q10,80 10,110 T40,140 Z" },
            { id: "trunk", d: "M140,90 Q170,90 170,130 T150,160 L140,150 Q150,130 140,110 Z" },
        ],
        decorations: (
            <>
                <path
                    d="M140,100 Q160,100 160,130 T140,150"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    className="pointer-events-none text-black"
                />
                <circle cx="110" cy="80" r="5" fill="black" className="pointer-events-none" />
            </>
        ),
    },
    {
        id: "cat",
        name: "Cat",
        tamilName: "பூனை",
        viewBox: "0 0 200 200",
        parts: [
            { id: "head", d: "M60,60 Q60,30 100,30 T140,60 V100 H60 Z" },
            { id: "body", d: "M70,100 H130 V160 H70 Z" },
            { id: "ear_l", d: "M60,60 L40,30 L80,50 Z" },
            { id: "ear_r", d: "M140,60 L160,30 L120,50 Z" },
            { id: "tail", d: "M130,150 Q160,150 160,120 T130,110" },
        ],
        decorations: (
            <>
                <circle cx="85" cy="70" r="4" fill="black" className="pointer-events-none" />
                <circle cx="115" cy="70" r="4" fill="black" className="pointer-events-none" />
                <path d="M100,80 L90,90 L110,90 Z" fill="black" className="pointer-events-none" />
            </>
        ),
    },
    {
        id: "dog",
        name: "Dog",
        tamilName: "நாய்",
        viewBox: "0 0 200 200",
        parts: [
            { id: "head", d: "M70,50 H130 V100 H70 Z" },
            { id: "body", d: "M60,100 H140 V160 H60 Z" },
            { id: "ear_l", d: "M70,50 L50,80 L70,70 Z" },
            { id: "ear_r", d: "M130,50 L150,80 L130,70 Z" },
        ],
        decorations: (
            <>
                <circle cx="90" cy="70" r="4" fill="black" className="pointer-events-none" />
                <circle cx="110" cy="70" r="4" fill="black" className="pointer-events-none" />
                <path d="M95,85 Q100,95 105,85" fill="none" stroke="black" strokeWidth="2" className="pointer-events-none" />
            </>
        ),
    },
    {
        id: "bird",
        name: "Bird",
        tamilName: "பறவை",
        viewBox: "0 0 200 200",
        parts: [
            { id: "body", d: "M50,100 Q50,50 100,50 T150,100 Q150,150 100,150 T50,100 Z" },
            { id: "wing", d: "M80,100 Q110,80 140,100 Q110,120 80,100 Z" },
            { id: "beak", d: "M150,90 L170,100 L150,110 Z" },
        ],
        decorations: (
            <>
                <circle cx="130" cy="80" r="4" fill="black" className="pointer-events-none" />
            </>
        ),
    },
    {
        id: "fish",
        name: "Fish",
        tamilName: "மீன்",
        viewBox: "0 0 200 200",
        parts: [
            { id: "body", d: "M40,100 Q100,40 160,100 Q100,160 40,100 Z" },
            { id: "tail", d: "M160,100 L190,70 V130 Z" },
            { id: "fin", d: "M100,100 L120,70 L130,100 Z" },
        ],
        decorations: (
            <>
                <circle cx="70" cy="90" r="4" fill="black" className="pointer-events-none" />
            </>
        ),
    },
    {
        id: "butterfly",
        name: "Butterfly",
        tamilName: "பட்டாம்பூச்சி",
        viewBox: "0 0 200 200",
        parts: [
            { id: "body", d: "M95,60 H105 V140 H95 Z" },
            { id: "wing_tl", d: "M95,80 Q50,50 50,90 T95,100 Z" },
            { id: "wing_tr", d: "M105,80 Q150,50 150,90 T105,100 Z" },
            { id: "wing_bl", d: "M95,100 Q50,150 60,110 T95,100 Z" },
            { id: "wing_br", d: "M105,100 Q150,150 140,110 T105,100 Z" },
        ],
        decorations: (
            <>
                <path d="M95,60 L85,40" stroke="black" strokeWidth="2" className="pointer-events-none" />
                <path d="M105,60 L115,40" stroke="black" strokeWidth="2" className="pointer-events-none" />
            </>
        ),
    },
];
