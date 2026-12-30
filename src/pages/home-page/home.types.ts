export type AddressAddressData = {
    street?: string;
    addOn?: string;
    neighborhood?: string;
    city?: string;
    uf?: string;
};

export type AddressState = {
    data?: AddressAddressData;
    isLoading: boolean;
};

export type AddressStore = {
    addressState: AddressState;

    clearState: () => void;
    checkAddress: (data?: string) => Promise<boolean>;
};
