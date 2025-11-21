import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface GameHeaderProps {
    title: string;
    tamilTitle: string;
}

export function GameHeader({ title, tamilTitle }: GameHeaderProps) {
    return (
        <header className="flex items-center p-4 bg-white shadow-sm sticky top-0 z-10">
            <Button variant="ghost" size="icon" asChild className="mr-4">
                <Link to="/">
                    <ArrowLeft className="h-6 w-6" />
                    <span className="sr-only">Back</span>
                </Link>
            </Button>
            <div>
                <h1 className="text-xl font-bold text-primary">{title}</h1>
                <p className="text-sm text-muted-foreground">{tamilTitle}</p>
            </div>
        </header>
    );
}
