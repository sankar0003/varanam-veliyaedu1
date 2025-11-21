import { cn } from "@/lib/utils";
import { type Color } from "@/data/colors";

interface ColorCardProps {
    color: Color;
    onClick?: () => void;
    className?: string;
    showName?: boolean;
    size?: "sm" | "md" | "lg" | "xl";
    selected?: boolean;
}

export function ColorCard({
    color,
    onClick,
    className,
    showName = false,
    size = "md",
    selected = false,
}: ColorCardProps) {
    const sizeClasses = {
        sm: "w-16 h-16",
        md: "w-24 h-24",
        lg: "w-32 h-32",
        xl: "w-48 h-48",
    };

    return (
        <div
            onClick={onClick}
            className={cn(
                "flex flex-col items-center gap-2 cursor-pointer transition-transform active:scale-95",
                className
            )}
        >
            <div
                className={cn(
                    "rounded-2xl shadow-md border-4 border-white transition-all",
                    sizeClasses[size],
                    selected ? "ring-4 ring-primary ring-offset-2" : "",
                    "hover:shadow-lg"
                )}
                style={{ backgroundColor: color.hex }}
            />
            {showName && (
                <div className="text-center">
                    <p className="text-lg font-bold text-gray-800">{color.name}</p>
                    <p className="text-md text-gray-600">{color.tamilName}</p>
                </div>
            )}
        </div>
    );
}
