import { useState } from "react";
import { colors, type Color } from "@/data/colors";
import { GameHeader } from "@/components/game/GameHeader";
import { Button } from "@/components/ui/button";
import { Undo2, Save, ChevronLeft, ChevronRight } from "lucide-react";
import { CelebrationOverlay } from "@/components/game/CelebrationOverlay";
import { templates } from "@/components/game/ColorFillTemplates";

export default function ColorFill() {
    const [selectedColor, setSelectedColor] = useState<Color>(colors[0]);
    const [fillColors, setFillColors] = useState<Record<string, string>>({});
    const [showCelebration, setShowCelebration] = useState(false);
    const [currentTemplateIndex, setCurrentTemplateIndex] = useState(0);

    const currentTemplate = templates[currentTemplateIndex];

    const handleFill = (partId: string) => {
        setFillColors((prev) => ({
            ...prev,
            [partId]: selectedColor.hex,
        }));

        // Check if all parts are filled
        const filledPartsCount = Object.keys(fillColors).length + 1; // +1 because state update is async/batched
        if (filledPartsCount >= currentTemplate.parts.length) {
            setTimeout(() => setShowCelebration(true), 500);
        }
    };

    const handleUndo = () => {
        setFillColors({});
    };

    const handleNextTemplate = () => {
        setCurrentTemplateIndex((prev) => (prev + 1) % templates.length);
        setFillColors({});
    };

    const handlePrevTemplate = () => {
        setCurrentTemplateIndex((prev) => (prev - 1 + templates.length) % templates.length);
        setFillColors({});
    };

    return (
        <div className="min-h-screen bg-orange-50 flex flex-col">
            <GameHeader title="Color Fill" tamilTitle="வண்ணம் தீட்டுதல்" />

            <CelebrationOverlay show={showCelebration} onComplete={() => setShowCelebration(false)} />

            <main className="flex-1 flex flex-col md:flex-row items-center justify-center p-4 gap-8">

                {/* Template Navigation */}
                <div className="flex items-center gap-4 md:hidden w-full justify-between px-4">
                    <Button variant="outline" size="icon" onClick={handlePrevTemplate}>
                        <ChevronLeft className="w-6 h-6" />
                    </Button>
                    <div className="text-center">
                        <h2 className="text-xl font-bold">{currentTemplate.name}</h2>
                        <p className="text-sm text-gray-500">{currentTemplate.tamilName}</p>
                    </div>
                    <Button variant="outline" size="icon" onClick={handleNextTemplate}>
                        <ChevronRight className="w-6 h-6" />
                    </Button>
                </div>

                {/* Drawing Area */}
                <div className="relative">
                    <div className="absolute -left-16 top-1/2 -translate-y-1/2 hidden md:block">
                        <Button variant="ghost" size="icon" onClick={handlePrevTemplate} className="h-12 w-12">
                            <ChevronLeft className="w-8 h-8" />
                        </Button>
                    </div>

                    <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md aspect-square flex items-center justify-center relative">
                        <svg viewBox={currentTemplate.viewBox} className="w-full h-full">
                            {currentTemplate.parts.map((part) => (
                                <path
                                    key={part.id}
                                    d={part.d}
                                    fill={fillColors[part.id] || part.fill || "#fff"}
                                    stroke="#000"
                                    strokeWidth="3"
                                    onClick={() => handleFill(part.id)}
                                    className="cursor-pointer hover:opacity-90 transition-opacity"
                                />
                            ))}
                            {currentTemplate.decorations}
                        </svg>

                        <div className="absolute top-4 right-4 flex gap-2">
                            <Button variant="outline" size="icon" onClick={handleUndo} title="Reset">
                                <Undo2 className="w-5 h-5" />
                            </Button>
                            <Button variant="outline" size="icon" title="Save">
                                <Save className="w-5 h-5" />
                            </Button>
                        </div>
                    </div>

                    <div className="absolute -right-16 top-1/2 -translate-y-1/2 hidden md:block">
                        <Button variant="ghost" size="icon" onClick={handleNextTemplate} className="h-12 w-12">
                            <ChevronRight className="w-8 h-8" />
                        </Button>
                    </div>

                    <div className="text-center mt-4 hidden md:block">
                        <h2 className="text-2xl font-bold">{currentTemplate.name}</h2>
                        <p className="text-xl text-gray-500">{currentTemplate.tamilName}</p>
                    </div>
                </div>

                {/* Color Palette */}
                <div className="bg-white p-6 rounded-3xl shadow-lg w-full max-w-md">
                    <h3 className="text-lg font-bold mb-4 text-center">Choose Color / நிறம் தேர்வு</h3>
                    <div className="grid grid-cols-4 gap-4">
                        {colors.map((color) => (
                            <button
                                key={color.name}
                                onClick={() => setSelectedColor(color)}
                                className={`w-12 h-12 rounded-full border-2 transition-transform hover:scale-110 focus:outline-none ${selectedColor.name === color.name
                                    ? "ring-4 ring-primary ring-offset-2 border-transparent"
                                    : "border-gray-200"
                                    }`}
                                style={{ backgroundColor: color.hex }}
                                title={color.name}
                            />
                        ))}
                    </div>
                    <div className="mt-6 text-center">
                        <p className="font-bold text-xl">{selectedColor.name}</p>
                        <p className="text-gray-500">{selectedColor.tamilName}</p>
                    </div>
                </div>

            </main>
        </div>
    );
}
