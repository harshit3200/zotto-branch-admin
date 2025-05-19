import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";

const { persistAtom } = recoilPersist();

export const userTermsAtom = atom({
  key: "userTerms",
  default: null,
  effects_UNSTABLE: [persistAtom],
});

export const userPolicyAtom = atom({
  key: "userPolicy",
  default: null,
  effects_UNSTABLE: [persistAtom],
});

export const aboutUsAtom = atom({
  key: "aboutUs",
  default: [],
  effects_UNSTABLE: [persistAtom],
});

