import { atom } from "recoil";

import { recoilPersist } from "recoil-persist";

const { persistAtom } = recoilPersist();

export const deliveryBoyListAtom = atom({
    key: "deliveryListAtom",
    default: {},
    effects_UNSTABLE: [persistAtom],
})

export const deliveryBoyDetailsAtom = atom({
    key: "deliveryDetailsAtom",
    default: {},
    effects_UNSTABLE: [persistAtom],
})

export const deliveryBoyOrderDetailsAtom = atom({
    key: "deliveryBoyOrderDetailsInfoAtom",
    default: {},
    effects_UNSTABLE: [persistAtom]
})

export const branchDetailsAtom = atom({
    key: "branchDetailsAtom",
    default: {},
    effects_UNSTABLE: [persistAtom],
})

