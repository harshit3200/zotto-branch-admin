import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";
const { persistAtom } = recoilPersist();

//All Products
export const productsAtom = atom({
  key: "products",
  default: [],
  effects_UNSTABLE: [persistAtom],
});

// get Product By Id
export const productDetailsAtom = atom({
  key: "productDetails",
  default: {},
  effects_UNSTABLE: [persistAtom],
});