import {atom} from 'recoil';
import { recoilPersist } from 'recoil-persist';

const {persistAtom} = recoilPersist();

export const customersAtom = atom({
  key: 'customersAtom', 
  default: [],
  effects_UNSTABLE: [persistAtom],
});

export const customerDetailsAtom = atom({
    key: "customerDetailAtom",
    default: null,
    effects_UNSTABLE: [persistAtom],
});