import { useState, useEffect } from "react";
import { colors, type Color } from "@/data/colors";
import { GameHeader } from "@/components/game/GameHeader";
import { ColorCard } from "@/components/game/ColorCard";
import { CelebrationOverlay } from "@/components/game/CelebrationOverlay";
import { motion } from "framer-motion";
import { speak, playSuccessSound, playErrorSound } from "@/lib/audio";
import { updateHighScore, getProgress } from "@/lib/storage";

export default function ColorMatch() {
    const [targetColor, setTargetColor] = useState<Color>(colors[0]);
    const [options, setOptions] = useState<Color[]>([]);
    const [showCelebration, setShowCelebration] = useState(false);
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(0);

    useEffect(() => {
        const progress = getProgress();
        setHighScore(progress.colorMatchHighScore);
        generateLevel();
    }, []);

    const generateLevel = () => {
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        setTargetColor(randomColor);

        // Generate 3 random options including the target
        const otherColors = colors.filter((c) => c.name !== randomColor.name);
        const shuffledOthers = otherColors.sort(() => 0.5 - Math.random()).slice(0, 3);
        const allOptions = [randomColor, ...shuffledOthers].sort(
            () => 0.5 - Math.random()
        );
        setOptions(allOptions);

        // Speak the target color
        setTimeout(() => {
            speak(`Find ${randomColor.name}`, "en-US");
        }, 500);
    };

    const handleOptionClick = (color: Color) => {
        if (color.name === targetColor.name) {
            playSuccessSound();
            speak("Super!", "en-US");
            setShowCelebration(true);
            const newScore = score + 1;
            setScore(newScore);
            if (newScore > highScore) {
                setHighScore(newScore);
                updateHighScore(newScore);
            }
        } else {
            playErrorSound();
            speak("Try again", "en-US");
            console.log("Incorrect");
            // Optional: Reset score on wrong answer? For now, keep it simple.
        }
    };

    const handleNextLevel = () => {
        setShowCelebration(false);
        generateLevel();
    };

    return (
        <div className="min-h-screen bg-green-50 flex flex-col">
            <GameHeader title="Color Match" tamilTitle="வண்ண பொருத்தம்" />

            <CelebrationOverlay show={showCelebration} onComplete={handleNextLevel} />

            <main className="flex-1 flex flex-col items-center justify-center p-4 gap-8">
                <div className="text-center space-y-2">
                    <h2 className="text-2xl font-bold text-gray-600">Find this color:</h2>
                    <h3 className="text-4xl font-bold text-primary">{targetColor.name}</h3>
                    <p className="text-3xl text-gray-600">{targetColor.tamilName}</p>
                </div>

                <div className="grid grid-cols-2 gap-6 mt-8">
                    {options.map((color) => (
                        <motion.div
                            key={color.name}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <ColorCard
                                color={color}
                                onClick={() => handleOptionClick(color)}
                                size="lg"
                            />
                        </motion.div>
                    ))}
                </div>

                <div className="mt-8 flex gap-8 text-xl font-bold text-gray-500">
                    <p>Score: {score}</p>
                    <p>Best: {highScore}</p>
                </div>
            </main>
        </div>
    );
}
