import { useState, useEffect } from "react";
import { colors } from "@/data/colors";
import { GameHeader } from "@/components/game/GameHeader";
import { ColorCard } from "@/components/game/ColorCard";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Volume2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { speak } from "@/lib/audio";

export default function FindColor() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const currentColor = colors[currentIndex];

    const playColorName = () => {
        // Play Tamil name first, then English
        speak(currentColor.tamilName, "ta-IN");
        setTimeout(() => {
            speak(currentColor.name, "en-US");
        }, 1500);
    };

    useEffect(() => {
        // Auto play when color changes
        playColorName();
    }, [currentIndex]);

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % colors.length);
    };

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev - 1 + colors.length) % colors.length);
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <GameHeader title="Find the Color" tamilTitle="வண்ணத்தை கண்டுபிடி" />

            <main className="flex-1 flex flex-col items-center justify-center p-4 gap-8">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.3 }}
                    >
                        <ColorCard
                            color={currentColor}
                            size="xl"
                            className="pointer-events-none"
                        />
                    </motion.div>
                </AnimatePresence>

                <div className="text-center space-y-2">
                    <h2 className="text-4xl font-bold text-primary">{currentColor.name}</h2>
                    <p className="text-3xl text-gray-600">{currentColor.tamilName}</p>
                </div>

                <div className="flex items-center gap-4 mt-8">
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={handlePrev}
                        className="h-16 w-16 rounded-full"
                    >
                        <ChevronLeft className="h-8 w-8" />
                    </Button>

                    <Button
                        variant="secondary"
                        size="icon"
                        className="h-20 w-20 rounded-full shadow-lg"
                        onClick={playColorName}
                    >
                        <Volume2 className="h-10 w-10" />
                    </Button>

                    <Button
                        variant="outline"
                        size="icon"
                        onClick={handleNext}
                        className="h-16 w-16 rounded-full"
                    >
                        <ChevronRight className="h-8 w-8" />
                    </Button>
                </div>
            </main>
        </div>
    );
}
