export type User = {
    id: number;
    firstName: string;
    middleName?: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    userName: string;
    isVerified: boolean;
    account: Account;
}

export type Account = {
    id: number;
    balance: number;
    userId: number;
    status: "ACTIVE" | "INACTIVE";
}