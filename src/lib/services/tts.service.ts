export interface TTSVoice {
    name: string;
    lang: string;
    localService: boolean; // default true usually
    voiceURI: string;
}

export const TTSService = {
    /**
     * Checks if TTS is supported in this browser
     */
    isSupported(): boolean {
        return typeof window !== 'undefined' && 'speechSynthesis' in window;
    },

    /**
     * Gets available voices.
     * Note: getVoices() is async in some browsers (Chrome) as it requires an event listener on first load.
     */
    getVoices(): Promise<TTSVoice[]> {
        if (!this.isSupported()) return Promise.resolve([]);

        return new Promise((resolve) => {
            let voices = window.speechSynthesis.getVoices();
            if (voices.length > 0) {
                resolve(voices);
                return;
            }

            // Chrome loads voices asynchronously
            window.speechSynthesis.onvoiceschanged = () => {
                voices = window.speechSynthesis.getVoices();
                resolve(voices);
            };
        });
    },

    /**
     * Speak the text.
     * @param text The text to speak
     * @param lang BCP 47 language tag (e.g. 'fr-FR')
     * @param rate Speed (0.5 to 2.0). 1.0 is normal. 0.8 is good for learning.
     */
    speak(text: string, lang: string = 'en-US', rate: number = 0.9): void {
        if (!this.isSupported()) {
            console.warn('TTS not supported');
            return;
        }

        // Cancel any ongoing speech
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang;
        utterance.rate = rate;

        // Try to find a voice that matches the language to avoid default voice mismatch if OS defaults are weird
        // This is optional but improves quality if we pre-fetched voices.
        // For now, letting the browser pick the "best" voice for 'lang' is simpler unless we stored a specific voiceURI in Collection.
        // Ideally, we'd look up the Collection's ttsVoiceId if set.

        const voices = window.speechSynthesis.getVoices();
        // Simple heuristic: exact match first, then prefix match
        const voice = voices.find(v => v.lang === lang) || voices.find(v => v.lang.startsWith(lang.split('-')[0]));
        if (voice) {
            utterance.voice = voice;
        }

        window.speechSynthesis.speak(utterance);
    },

    stop(): void {
        if (this.isSupported()) {
            window.speechSynthesis.cancel();
        }
    }
};
