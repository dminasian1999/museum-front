import {useEffect, useRef, useState} from "react";
import type {PostT} from "../../utils/types";

// Prevent duplicate submissions and stale navigation if a user leaves during a write.
export function usePostMutation() {
    const request = useRef<AbortController>();
    const [error, setError] = useState("");
    const [pending, setPending] = useState(false);
    useEffect(() => () => request.current?.abort(), []);

    async function save(write: (signal: AbortSignal) => Promise<PostT>, success: (post: PostT) => void) {
        if (request.current) return;
        const controller = new AbortController();
        request.current = controller;
        setError("");
        setPending(true);
        try {
            const updated = await write(controller.signal);
            if (!controller.signal.aborted) success(updated);
        } catch (error) {
            if (!controller.signal.aborted) {
                setError(error instanceof Error ? error.message : "Could not save changes. Please try again.");
            }
        } finally {
            request.current = undefined;
            if (!controller.signal.aborted) setPending(false);
        }
    }

    return {save, pending, error};
}
