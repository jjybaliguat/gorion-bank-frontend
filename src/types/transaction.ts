export type Transaction = {
    id: number;
    amount: number;
    type: 'DEPOSIT' | 'WITHDRAW' | 'TRANSFER';
    description?: string;
    referenceNumber: string;
    createdAt: string;
    fromAccountId?: number;
    toAccountId?: number;
    direction: 'INCOMING' | 'OUTGOING';
};