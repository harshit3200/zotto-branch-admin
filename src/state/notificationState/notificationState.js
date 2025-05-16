import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";
const { persistAtom } = recoilPersist();

export const countNotificationAtom = atom({
    key: "countNotification",
    default: 0,
    effects_UNSTABLE: [persistAtom],
});

export const readNotificationAtom = atom({
    key: "readNotifications",
    default: [],
    effects_UNSTABLE: [persistAtom],
});

export const unReadNotificationAtom = atom({
    key: "unReadNotifications",
    default: [],
    effects_UNSTABLE: [persistAtom],
});

