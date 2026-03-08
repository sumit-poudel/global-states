import { create, type StateCreator } from "zustand";
import { devtools, persist } from "zustand/middleware";

interface countsSlice {
  counts: number;
  incrementCounts: () => void;
  decrementCounts: () => void;
}
interface personSlice {
  name: string;
  surname: string;
  eatCounts: () => void;
}
type reset = () => void;

// counter store
const createCountsSlice: StateCreator<
  countsSlice & personSlice,
  [],
  [],
  countsSlice
> = (set) => ({
  counts: 10,
  incrementCounts: () => set((state) => ({ counts: state.counts + 1 })),
  decrementCounts: () => set((state) => ({ counts: state.counts - 1 })),
});
// person store
const createPersonSlice: StateCreator<
  countsSlice & personSlice,
  [],
  [],
  personSlice
> = (set) => ({
  name: "user",
  surname: "",
  eatCounts: () => set((state) => ({ counts: state.counts - 1 })),
});
// sliced store

export const useBoundStore = create<countsSlice & personSlice>()(
  devtools(
    persist(
      (...a) => ({
        ...createCountsSlice(...a),
        ...createPersonSlice(...a),
      }),
      {
        name: "bound-store",
        partialize: (state) => ({
          name: state.name,
          surname: state.surname,
        }),
      },
    ),
  ),
);

// exports
export const reset: reset = () => {
  useBoundStore.setState({ name: "user", counts: 10 });
};
