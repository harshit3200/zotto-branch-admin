import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";

const { persistAtom } = recoilPersist();

export const adminProfileAtom = atom({
    key: "adminProfileAtom",
    default: null,
    effects_UNSTABLE: [persistAtom],
});

