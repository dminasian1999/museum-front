// Allow for a cold start on Render, while still cancelling requests on navigation.
export async function fetchWithTimeout(url: string, options: RequestInit = {}, timeoutMs = 60000) {
    const {signal} = options;
    const controller = new AbortController();
    const abort = () => controller.abort();
    const timeout = window.setTimeout(abort, timeoutMs);
    if (signal?.aborted) abort();
    signal?.addEventListener("abort", abort);
    try {
        return await fetch(url, {...options, signal: controller.signal});
    } catch (error) {
        if (controller.signal.aborted && !signal?.aborted) {
            throw new Error("The museum service took too long to respond. Please try again.");
        }
        throw error;
    } finally {
        window.clearTimeout(timeout);
        signal?.removeEventListener("abort", abort);
    }
}
