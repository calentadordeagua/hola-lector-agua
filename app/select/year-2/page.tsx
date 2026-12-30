import { volumes, shortStories, VolumeData } from "@/data/year2";
import Year2Client from "./Year2Client";

export const dynamic = 'force-static';

export default function Year2Page() {
    // Strip heavy content (customChapters text)
    const stripContent = (vol: VolumeData): VolumeData => {
        const { customChapters, ...rest } = vol;
        return rest;
    };

    const lightVolumes = volumes.map(getVolumePreview);
    const lightShortStories = shortStories.map(getVolumePreview);

    return (
        <Year2Client volumes={lightVolumes} shortStories={lightShortStories} />
    );
}
