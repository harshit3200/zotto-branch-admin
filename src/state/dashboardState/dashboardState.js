import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";
const { persistAtom } = recoilPersist();

export const totalOrderState = atom({
    key: "totalOrderState",
    default: {},
    effects_UNSTABLE: [persistAtom],
});

export const deliveryBoyCountState = atom({
    key: "deliveryBoyCountState",
    default: {},
    effects_UNSTABLE: [persistAtom],
});

export const totalIncomeState = atom({
    key: "totalIncomeState",
    default: {},
    effects_UNSTABLE: [persistAtom],
});

export const sellingBrandState = atom({
    key: "sellingBrandState",
    default: {},
    effects_UNSTABLE: [persistAtom],
});

export const recentOrderState = atom({
    key: "recentOrderState",
    default: {},
    effects_UNSTABLE: [persistAtom],
});

export const totalProductState = atom({
    key: "totalProductState",
    default: {},
    effects_UNSTABLE: [persistAtom],
});