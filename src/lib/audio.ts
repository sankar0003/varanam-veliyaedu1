export const speak = (text: string, lang: "en-US" | "ta-IN" = "en-US") => {
    if (!("speechSynthesis" in window)) {
        console.warn("Web Speech API not supported");
        return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.9; // Slightly slower for children
    utterance.pitch = 1.1; // Slightly higher pitch

    // Try to find a voice for the language
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find((v) => v.lang.includes(lang));
    if (voice) {
        utterance.voice = voice;
    }

    window.speechSynthesis.speak(utterance);
};

export const playSuccessSound = () => {
    // Simple success beep using AudioContext if we wanted, but for now let's stick to speech or simple HTML5 audio if we had assets.
    // Since we don't have assets, we'll use a cheerful speech or just rely on visual feedback + speech.
    // Alternatively, we can generate a simple beep.

    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;

    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = "sine";
    osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
    osc.frequency.exponentialRampToValueAtTime(1046.5, ctx.currentTime + 0.1); // C6

    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);

    osc.start();
    osc.stop(ctx.currentTime + 0.3);
};

export const playErrorSound = () => {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;

    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(200, ctx.currentTime);
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.2);

    osc.start();
    osc.stop(ctx.currentTime + 0.2);
};
