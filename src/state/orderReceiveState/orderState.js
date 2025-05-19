import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";
const { persistAtom } = recoilPersist();

export const branchOrdersAtom = atom({
  key: "branchOrders",
  default: [],
  effects_UNSTABLE: [persistAtom],
});

export const branchOrderDetailsAtom = atom({
  key: "branchOrderDetails",
  default: {},
  effects_UNSTABLE: [persistAtom],
});

export const orderStatusAtom = atom({
  key: "orderStatuses",
  default: [],
  effects_UNSTABLE: [persistAtom],
});

export const deliveryBoyListAtom = atom({
  key: "deliveryBoyList",
  default: [],
  effects_UNSTABLE: [persistAtom],
});
