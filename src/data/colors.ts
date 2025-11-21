export interface Color {
    name: string;
    tamilName: string;
    hex: string;
    category?: string;
}

export const colors: Color[] = [
    { name: "Red", tamilName: "சிவப்பு", hex: "#FF0000" },
    { name: "Blue", tamilName: "நீலம்", hex: "#0000FF" },
    { name: "Yellow", tamilName: "மஞ்சள்", hex: "#FFFF00" },
    { name: "Green", tamilName: "பச்சை", hex: "#008000" },
    { name: "Orange", tamilName: "ஆரஞ்சு", hex: "#FFA500" },
    { name: "Purple", tamilName: "ஊதா", hex: "#800080" },
    { name: "Pink", tamilName: "இளஞ்சிவப்பு", hex: "#FFC0CB" },
    { name: "Brown", tamilName: "பழுப்பு", hex: "#A52A2A" },
    { name: "Black", tamilName: "கருப்பு", hex: "#000000" },
    { name: "White", tamilName: "வெள்ளை", hex: "#FFFFFF" },
    { name: "Gray", tamilName: "சாம்பல்", hex: "#808080" },
    { name: "Violet", tamilName: "வயலட்", hex: "#EE82EE" },
];
