import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";
const { persistAtom } = recoilPersist();

export const paymentListState = atom({
  key: "paymentList",
  default: null,
  effects_UNSTABLE: [persistAtom],
});

export const paymentDetailsState = atom({
  key: "paymentDetails",
  default: null,
  effects_UNSTABLE: [persistAtom],
});

export const paymentStatusState = atom({
    key: "paymentStatus",
    default: [],
    effects_UNSTABLE: [persistAtom],
});