import { useState, useRef, useCallback, useEffect } from "react"

export interface AudioRecorderState {
    isRecording: boolean
    isPaused: boolean
    duration: number
    audioBlob: Blob | null
    error: string | null
}

export interface UseAudioRecorderReturn extends AudioRecorderState {
    startRecording: () => Promise<void>
    stopRecording: () => void
    pauseRecording: () => void
    resumeRecording: () => void
    resetRecording: () => void
}

export function useAudioRecorder(): UseAudioRecorderReturn {
    const [isRecording, setIsRecording] = useState(false)
    const [isPaused, setIsPaused] = useState(false)
    const [duration, setDuration] = useState(0)
    const [audioBlob, setAudioBlob] = useState<Blob | null>(null)
    const [error, setError] = useState<string | null>(null)

    const mediaRecorderRef = useRef<MediaRecorder | null>(null)
    const chunksRef = useRef<Blob[]>([])
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
    const startTimeRef = useRef<number>(0)

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            stopTimer()
            if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
                mediaRecorderRef.current.stop()
                mediaRecorderRef.current.stream.getTracks().forEach((track) => track.stop())
            }
        }
    }, [])

    const startTimer = () => {
        startTimeRef.current = Date.now() - duration * 1000
        timerRef.current = setInterval(() => {
            setDuration((Date.now() - startTimeRef.current) / 1000)
        }, 100)
    }

    const stopTimer = () => {
        if (timerRef.current) {
            clearInterval(timerRef.current)
            timerRef.current = null
        }
    }

    const getSupportedMimeType = () => {
        const types = [
            "audio/webm;codecs=opus",
            "audio/webm",
            "audio/mp4", // Safari
            "audio/ogg;codecs=opus",
        ]
        for (const type of types) {
            if (MediaRecorder.isTypeSupported(type)) {
                return type
            }
        }
        return ""
    }

    const startRecording = useCallback(async () => {
        try {
            setError(null)
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true })

            const mimeType = getSupportedMimeType()
            const options = mimeType ? { mimeType } : undefined

            const mediaRecorder = new MediaRecorder(stream, options)
            mediaRecorderRef.current = mediaRecorder
            chunksRef.current = []

            mediaRecorder.ondataavailable = (event) => {
                if (event.data && event.data.size > 0) {
                    chunksRef.current.push(event.data)
                }
            }

            mediaRecorder.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: mimeType || "audio/webm" })
                setAudioBlob(blob)
                setIsRecording(false)
                setIsPaused(false)

                // Stop all tracks to release microphone
                stream.getTracks().forEach(track => track.stop())
            }

            mediaRecorder.start(100) // Collect chunks every 100ms
            setIsRecording(true)
            setIsPaused(false)
            startTimer()

        } catch (err: any) {
            console.error("Error accessing microphone:", err)
            setError(err.message || "Could not access microphone")
        }
    }, [])

    const stopRecording = useCallback(() => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
            mediaRecorderRef.current.stop()
            stopTimer()
        }
    }, [])

    const pauseRecording = useCallback(() => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
            mediaRecorderRef.current.pause()
            setIsPaused(true)
            stopTimer()
        }
    }, [])

    const resumeRecording = useCallback(() => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === "paused") {
            mediaRecorderRef.current.resume()
            setIsPaused(false)
            startTimer()
        }
    }, [])

    const resetRecording = useCallback(() => {
        setAudioBlob(null)
        setDuration(0)
        setError(null)
        setIsRecording(false)
        setIsPaused(false)
        chunksRef.current = []
    }, [])

    return {
        isRecording,
        isPaused,
        duration,
        audioBlob,
        error,
        startRecording,
        stopRecording,
        pauseRecording,
        resumeRecording,
        resetRecording,
    }
}
