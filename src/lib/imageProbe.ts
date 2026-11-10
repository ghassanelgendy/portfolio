// Loads an image URL once and caches the result. Dialogs use this before opening so a
// missing or broken image is treated as absent and never resizes the panel after it appears.

export type ImageSize = { width: number; height: number };

const probes = new Map<string, Promise<ImageSize | null>>();

export function probeImage(url: string): Promise<ImageSize | null> {
    let probe = probes.get(url);
    if (!probe) {
        probe = new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve(img.naturalWidth > 0 ? { width: img.naturalWidth, height: img.naturalHeight } : null);
            img.onerror = () => resolve(null);
            img.src = url;
        });
        probes.set(url, probe);
    }
    return probe;
}

const PROBE_TIMEOUT_MS = 1500;

// Probes every URL; anything still loading after the timeout counts as missing.
export async function probeImages(urls: string[]): Promise<(ImageSize | null)[]> {
    if (urls.length === 0) return [];
    const timeout = new Promise<null>((resolve) => setTimeout(() => resolve(null), PROBE_TIMEOUT_MS));
    const results = await Promise.race([Promise.all(urls.map(probeImage)), timeout]);
    return results ?? urls.map(() => null);
}

// Inline style that reserves the image's exact box before its pixels paint.
export function reservedImageStyle(size: ImageSize | null | undefined) {
    if (!size) return undefined;
    return {
        width: "100%",
        maxWidth: size.width,
        aspectRatio: `${size.width} / ${size.height}`,
    };
}
