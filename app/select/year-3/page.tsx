import { volumes, shortStories, VolumeData } from "@/data/year3";
import Year3Client from "./Year3Client";

export const dynamic = 'force-static';

export default function Year3Page() {
    // Strip heavy content (customChapters text)
    const stripContent = (vol: VolumeData): VolumeData => {
        const { customChapters, ...rest } = vol;
        return rest;
    };

    const lightVolumes = volumes.map(getVolumePreview);
    const lightShortStories = shortStories.map(getVolumePreview);

    return (
        <Year3Client volumes={lightVolumes} shortStories={lightShortStories} />
    );
}
