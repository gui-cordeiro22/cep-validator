// Dependencies
import { create } from "zustand";

// Services
import { restAPI } from "@/services/api";

// Types
import type { AddressAddressData, AddressStore } from "./home.types";

const defaultState = {
    data: undefined,
    isLoading: true,
};

export const useAddressStore = create<AddressStore>((set) => ({
    addressState: defaultState,

    clearState: () =>
        set({
            addressState: defaultState,
        }),

    checkAddress: async (cep) => {
        try {
            set((state) => ({
                addressState: {
                    ...state.addressState,
                    isLoading: true,
                },
            }));

            const response = await restAPI.get<AddressAddressData>(
                `/${cep}/json`,
            );

            set((state) => ({
                addressState: {
                    ...state.addressState,
                    data: response.data,
                    isLoading: false,
                },
            }));

            return true;
        } catch (error) {
            console.error("Error fetching address:", error);

            set((state) => ({
                addressState: {
                    ...state.addressState,
                    isLoading: false,
                },
            }));

            return false;
        }
    },
}));
