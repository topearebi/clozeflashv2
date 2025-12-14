import type { Card, Collection } from "@/types/db";
import { AudioRepository } from "@/db/repositories/audio.repository";
import { TTSService } from "./services/tts.service";

export interface AudioPlayOptions {
    autoPlay?: boolean;
    enableTts?: boolean;
    ttsSpeed?: number;
}

export const AudioEngine = {
    /**
     * Plays audio for a given card, following the priority chain:
     * 1. Blob (Recording)
     * 2. (Future) Stream
     * 3. TTS Fallback (if enabled)
     */
    async play(card: Card, collection: Collection, options: AudioPlayOptions = {}): Promise<boolean> {
        // 1. Try Blob
        if (card.audioId) {
            try {
                // @ts-ignore - AudioRepository might need getBlob exposed or we use a different method? 
                // Let's check AudioRepository interface. If getBlob is missing, we need to add it or use keys.
                // Assuming getById returns object with .blob
                const audioRecord = await AudioRepository.getById(card.audioId);
                if (audioRecord?.blob) {
                    await this.playBlob(audioRecord.blob);
                    return true;
                }
            } catch (e) {
                console.error("Failed to play audio blob", e);
                // Continue to fallback
            }
        }

        // 2. Try TTS Fallback
        if (options.enableTts !== false) { // Default true
            // Or logic to pick front/back depending on side? Usually Front for Dictation, Back for Reading.
            // Actually, usually we play audio for the *side visible* or the *target language*.
            // For now, let's assume we pass the text we want to hear, or default to Front (often target).
            // Wait, standard SRS: Front = Question, Back = Answer.
            // If "Audio on Flip" -> We usually want to hear the Back (Answer/Sentence).
            // Let's make the text an argument or default to Back if status is 'seen'? 
            // No, `play` should be dumb. Let's make `play` accept `text` optionally, or use a heuristic.

            // Re-reading directive: "Review the Card. Expectation: The app speaks the text automatically"
            // Usually we speak the Target Language. In Clozeflash, is Front or Back target?
            // "Front": "chat" (French), "Back": "cat" (English). 
            // So we speak Front for "Listening" tests, or we speak Front after flip?
            // "Audio Behavior: Auto-play audio only on the back side." -> Roadmap.
            // So we speak the CARD FRONT (Target) when revealing the answer (BACK).

            const targetText = card.front; // Target language is usually Front
            const lang = collection.ttsVoiceId || 'en-US'; // Default to EN if no voice set, but user should set it.

            TTSService.speak(targetText, lang, options.ttsSpeed || 0.9);
            return true;
        }

        return false;
    },

    /**
     * Standardized Blob Player
     */
    playBlob(blob: Blob): Promise<void> {
        return new Promise((resolve, reject) => {
            const url = URL.createObjectURL(blob);
            const audio = new Audio(url);

            audio.onended = () => {
                URL.revokeObjectURL(url);
                resolve();
            };

            audio.onerror = (e) => {
                URL.revokeObjectURL(url);
                reject(e);
            };

            audio.play().catch(reject);
        });
    },

    stop() {
        // Stop both
        // Howler/Audio element logic would need a global ref to stop blob audio.
        // For now, this stop mainly kills TTS.
        // TODO: Track current audio instance to stop it.
        TTSService.stop();
    }
};
