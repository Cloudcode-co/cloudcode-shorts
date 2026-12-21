import { beatmap } from "../../kit";
import bm from "./beatmap.json";

// The track's measured beats, bars, phrases and drops (frames). Scenes that
// want a pump or a beat-snapped slam read it through this single instance.
export const MAP = beatmap(bm);
