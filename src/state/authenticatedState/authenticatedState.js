import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";
const { persistAtom } = recoilPersist();

export const adminAuthState = atom({
    key: "adminAuthState",
    default: {
        isAuthenticated: false,
    },
    effects_UNSTABLE: [persistAtom],
});

export const getAdminProfileState = atom({
    key: "getAdminProfileState",
    default: {},
    effects_UNSTABLE: [persistAtom],
});