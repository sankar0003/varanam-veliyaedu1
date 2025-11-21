import { Link } from "react-router-dom";
import { Palette, Grid3X3, PaintBucket, Trophy } from "lucide-react";
import { useEffect, useState } from "react";
import { getProgress } from "@/lib/storage";

export default function Home() {
    const [highScore, setHighScore] = useState(0);

    useEffect(() => {
        const progress = getProgress();
        setHighScore(progress.colorMatchHighScore);
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-50 flex flex-col items-center justify-center p-4 font-sans">
            <div className="text-center mb-12 space-y-2">
                <h1 className="text-4xl md:text-6xl font-bold text-primary tracking-tight">
                    Varanam Veliyaedu
                </h1>
                <h2 className="text-2xl md:text-4xl font-bold text-secondary-foreground">
                    வண்ணங்களை கற்றுக்கொள்வோம்!
                </h2>
                <p className="text-muted-foreground mt-4 text-lg">
                    Let's learn colors in Tamil & English
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
                <GameModeCard
                    title="Find the Color"
                    tamilTitle="வண்ணத்தை கண்டுபிடி"
                    icon={<Palette className="w-12 h-12 text-blue-500" />}
                    link="/find-color"
                    color="bg-blue-100 hover:bg-blue-200"
                />
                <GameModeCard
                    title="Color Match"
                    tamilTitle="வண்ண பொருத்தம்"
                    icon={<Grid3X3 className="w-12 h-12 text-green-500" />}
                    link="/color-match"
                    color="bg-green-100 hover:bg-green-200"
                    badge={
                        highScore > 0 ? (
                            <div className="flex items-center gap-1 text-sm font-bold text-yellow-700 bg-yellow-100 px-3 py-1 rounded-full">
                                <Trophy className="w-4 h-4" />
                                <span>{highScore}</span>
                            </div>
                        ) : undefined
                    }
                />
                <GameModeCard
                    title="Color Fill"
                    tamilTitle="வண்ணம் தீட்டுதல்"
                    icon={<PaintBucket className="w-12 h-12 text-orange-500" />}
                    link="/color-fill"
                    color="bg-orange-100 hover:bg-orange-200"
                />
            </div>

            <footer className="mt-16 text-center text-sm text-muted-foreground">
                <p>Designed for ages 2-8</p>
                <p className="text-xs mt-1">© 2025 Varanam Veliyaedu</p>
            </footer>
        </div>
    );
}

function GameModeCard({
    title,
    tamilTitle,
    icon,
    link,
    color,
    badge,
}: {
    title: string;
    tamilTitle: string;
    icon: React.ReactNode;
    link: string;
    color: string;
    badge?: React.ReactNode;
}) {
    return (
        <Link to={link} className="block group">
            <div
                className={`h-full p-8 rounded-3xl transition-all transform group-hover:scale-105 group-hover:shadow-xl shadow-md border-2 border-transparent group-hover:border-primary/20 flex flex-col items-center text-center gap-4 relative ${color}`}
            >
                {badge && (
                    <div className="absolute top-4 right-4">
                        {badge}
                    </div>
                )}
                <div className="bg-white p-4 rounded-full shadow-sm">{icon}</div>
                <div>
                    <h3 className="text-xl font-bold text-gray-800">{title}</h3>
                    <p className="text-lg text-gray-600 font-medium">{tamilTitle}</p>
                </div>
            </div>
        </Link>
    );
}
