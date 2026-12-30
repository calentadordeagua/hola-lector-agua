import type { VolumeData } from "@/data/year1";

export function getVolumePreview(volume: VolumeData) {
    const { customChapters, coverImage, ...rest } = volume;
    return {
        ...rest,
        coverImage: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${coverImage}`,
    };
}
