"use client";

/**
 * Compress a phone or camera video in the browser before upload, so the
 * homepage slider gets a small, fast MP4 (no audio; the slider plays muted).
 *
 * - Long edge at most 1280 px (720p), at most 30 fps, H.264 where available.
 * - Trimmed to `maxSeconds`; bitrate chosen so the file stays under `maxBytes`
 *   (the content-media bucket accepts files up to 8 MB).
 * - Returns the MP4 plus a JPEG poster frame used as the still image.
 *
 * Uses WebCodecs through mediabunny, loaded only when a video is chosen.
 */
export type CompressedVideo = { video: Blob; poster: Blob; width: number; height: number; seconds: number };

export async function compressVideo(
  file: File,
  { maxSeconds = 40, maxBytes = 7.4 * 1024 * 1024, onProgress }: { maxSeconds?: number; maxBytes?: number; onProgress?: (fraction: number) => void } = {},
): Promise<CompressedVideo> {
  if (typeof window === "undefined" || !("VideoEncoder" in window)) {
    throw new Error("This browser cannot compress video. Use an up-to-date Chrome or Edge (computer or Android).");
  }
  const mb = await import("mediabunny");
  const input = new mb.Input({ source: new mb.BlobSource(file), formats: mb.ALL_FORMATS });
  const track = await input.getPrimaryVideoTrack();
  if (!track) throw new Error("No video picture found in this file.");
  const duration = await input.computeDuration();
  const seconds = Math.max(1, Math.min(duration || maxSeconds, maxSeconds));

  // Display size after rotation, scaled so the long edge is at most 1280 px (even numbers for the encoder).
  const w0 = track.displayWidth, h0 = track.displayHeight;
  const k = Math.min(1, 1280 / Math.max(w0, h0));
  const even = (v: number) => Math.max(2, Math.round((v * k) / 2) * 2);
  const width = even(w0), height = even(h0);

  const codec = await mb.getFirstEncodableVideoCodec(["avc", "vp9", "av1"], { width, height });
  if (!codec) throw new Error("This browser cannot encode video. Use an up-to-date Chrome or Edge.");
  // Bits available per second for the target size, with headroom for the container; capped at 2.5 Mb/s.
  const bitrate = Math.max(400_000, Math.min(2_500_000, Math.floor(((maxBytes * 0.92) * 8) / seconds)));

  const output = new mb.Output({ format: new mb.Mp4OutputFormat({ fastStart: "in-memory" }), target: new mb.BufferTarget() });
  const conversion = await mb.Conversion.init({
    input,
    output,
    video: { width, height, fit: "contain", frameRate: 30, codec, bitrate, keyFrameInterval: 2, forceTranscode: true },
    audio: { discard: true },
    trim: { start: 0, end: seconds },
  });
  if (!conversion.isValid) throw new Error("This video format could not be converted. Try exporting it as MP4 from your phone.");
  conversion.onProgress = (p) => onProgress?.(Math.min(0.97, p));
  await conversion.execute();
  const buffer = (output.target as InstanceType<typeof mb.BufferTarget>).buffer;
  if (!buffer) throw new Error("Video compression produced no file.");
  const video = new Blob([buffer], { type: "video/mp4" });
  if (video.size > 8 * 1024 * 1024) throw new Error("The compressed video is still over 8 MB. Use a shorter clip.");

  const poster = await posterFrame(video, Math.min(1, seconds / 3));
  onProgress?.(1);
  return { video, poster, width, height, seconds };
}

/** A JPEG still from the compressed video, used as the slide's image while the video loads. */
async function posterFrame(video: Blob, at: number): Promise<Blob> {
  const url = URL.createObjectURL(video);
  try {
    const el = document.createElement("video");
    el.muted = true;
    el.playsInline = true;
    el.preload = "auto";
    el.src = url;
    await new Promise<void>((resolve, reject) => { el.onloadeddata = () => resolve(); el.onerror = () => reject(new Error("Could not read the compressed video.")); });
    el.currentTime = at;
    await new Promise<void>((resolve) => { el.onseeked = () => resolve(); window.setTimeout(resolve, 3000); });
    const canvas = document.createElement("canvas");
    canvas.width = el.videoWidth;
    canvas.height = el.videoHeight;
    canvas.getContext("2d")?.drawImage(el, 0, 0);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.86));
    if (!blob) throw new Error("Could not make a still picture from the video.");
    return blob;
  } finally {
    URL.revokeObjectURL(url);
  }
}
