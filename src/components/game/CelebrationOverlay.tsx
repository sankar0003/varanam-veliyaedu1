import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Star } from "lucide-react";

interface CelebrationOverlayProps {
    show: boolean;
    onComplete?: () => void;
}

export function CelebrationOverlay({ show, onComplete }: CelebrationOverlayProps) {
    const [visible, setVisible] = useState(show);

    useEffect(() => {
        if (show) {
            setVisible(true);
            const timer = setTimeout(() => {
                setVisible(false);
                onComplete?.();
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [show, onComplete]);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
                >
                    <motion.div
                        initial={{ scale: 0.5, rotate: -10 }}
                        animate={{ scale: 1.2, rotate: 0 }}
                        exit={{ scale: 0.5, rotate: 10 }}
                        className="bg-white p-8 rounded-3xl shadow-2xl flex flex-col items-center text-center"
                    >
                        <div className="flex gap-2 mb-4">
                            {[1, 2, 3].map((i) => (
                                <motion.div
                                    key={i}
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <Star className="w-12 h-12 text-yellow-400 fill-yellow-400" />
                                </motion.div>
                            ))}
                        </div>
                        <h2 className="text-3xl font-bold text-primary mb-2">Super!</h2>
                        <p className="text-xl text-gray-600">அருமை!</p>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
