import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface AppSettingsState {
    audio: {
        autoPlay: boolean;
        enableTts: boolean;
        ttsVolume: number; // 0.0 to 1.0 (though WebSpeech API uses volume separately, mostly for syncing UI)
        ttsSpeed: number; // 0.5 to 2.0
    };
    setAudioPreference: (key: keyof AppSettingsState['audio'], value: boolean | number) => void;
}

export const useAppSettingsStore = create<AppSettingsState>()(
    persist(
        (set) => ({
            audio: {
                autoPlay: true,
                enableTts: true,
                ttsVolume: 1.0,
                ttsSpeed: 0.9,
            },
            setAudioPreference: (key, value) => set((state) => ({
                audio: {
                    ...state.audio,
                    [key]: value
                }
            })),
        }),
        {
            name: 'clozeflash-app-settings',
        }
    )
);
