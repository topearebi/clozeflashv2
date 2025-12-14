import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { useAudioRecorder } from '../use-audio-recorder';

/* eslint-enable no-var */

// Mock MediaRecorder and getUserMedia
describe('useAudioRecorder', () => {
    let mockMediaRecorder: any;
    let mockStream: any;

    beforeEach(() => {
        vi.useFakeTimers();

        // Mock User Media
        mockStream = {
            getTracks: vi.fn().mockReturnValue([{ stop: vi.fn() }]),
        };

        Object.defineProperty(navigator, 'mediaDevices', {
            value: {
                getUserMedia: vi.fn().mockResolvedValue(mockStream),
            },
            writable: true,
        });

        // Mock MediaRecorder Class
        class MockMediaRecorder {
            start = vi.fn(() => {
                this.state = 'recording';
            });
            stop = vi.fn(() => {
                this.state = 'inactive';
            });
            pause = vi.fn();
            resume = vi.fn();
            state = 'inactive';
            stream: any;
            ondataavailable = null;
            onstop = null;
            static isTypeSupported = vi.fn().mockReturnValue(true);

            constructor(stream: any) {
                this.stream = stream;
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                mockMediaRecorder = this;
            }
        }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/ban-ts-comment
        // @ts-ignore
        (globalThis as any).MediaRecorder = MockMediaRecorder;
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.clearAllMocks();
    });

    it('initializes with default state', () => {
        const { result } = renderHook(() => useAudioRecorder());

        expect(result.current.isRecording).toBe(false);
        expect(result.current.isPaused).toBe(false);
        expect(result.current.duration).toBe(0);
        expect(result.current.audioBlob).toBeNull();
        expect(result.current.error).toBeNull();
    });

    it('starts recording correctly', async () => {
        const { result } = renderHook(() => useAudioRecorder());

        await act(async () => {
            await result.current.startRecording();
        });

        expect(navigator.mediaDevices.getUserMedia).toHaveBeenCalledWith({ audio: true });
        expect(mockMediaRecorder.start).toHaveBeenCalled();
        expect(result.current.isRecording).toBe(true);
        expect(result.current.error).toBeNull();
    });

    it('stops recording and produces a blob', async () => {
        const { result } = renderHook(() => useAudioRecorder());

        await act(async () => {
            await result.current.startRecording();
        });

        // Simulate recording duration
        act(() => {
            vi.advanceTimersByTime(1000);
        });

        act(() => {
            result.current.stopRecording();
            // Manually trigger onstop since mock doesn't emit events
            if (mockMediaRecorder.onstop) {
                mockMediaRecorder.onstop();
            }
        });

        expect(mockMediaRecorder.stop).toHaveBeenCalled();
        expect(result.current.isRecording).toBe(false);
        expect(result.current.audioBlob).toBeInstanceOf(Blob);

        // Check stream tracks were stopped
        expect(mockStream.getTracks()[0].stop).toHaveBeenCalled();
    });

    it('handles permission errors', async () => {
        const error = new Error('Permission denied');
        (navigator.mediaDevices.getUserMedia as any).mockRejectedValue(error);

        const { result } = renderHook(() => useAudioRecorder());

        await act(async () => {
            await result.current.startRecording();
        });

        expect(result.current.isRecording).toBe(false);
        expect(result.current.error).toBe('Permission denied');
    });
});
