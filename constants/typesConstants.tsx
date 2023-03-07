export interface BusinessKYCType {
    organization: boolean;
    information: boolean;
    address: boolean;
}

export interface FinancialKYCType {
    loan_information: boolean;
    primary_bank_account: boolean;
}

export interface PersonalKYCType {
    information: boolean;
    identification: boolean;
    address: boolean;
    contacts: boolean;
}

export interface InstallmentType {
    id: number;
    amount: number;
    penalty: number;
    amount_remaining: number;
    status: string;
    date_due: string;
}

// STATUS TYPES
export const IDLE_STATUS = 'idle';
export const PENDING_STATUS = 'pending';
export const FAILED_STATUS = 'failed';
export const SUCCEEDED_STATUS = 'succeeded';
export const UPLOADED_STATUS = 'uploaded';
export const GUARANTOR_CREATED = 'guarantor_created';

export type StatusType =
    | typeof IDLE_STATUS
    | typeof PENDING_STATUS
    | typeof SUCCEEDED_STATUS
    | typeof FAILED_STATUS
    | typeof UPLOADED_STATUS
    | typeof GUARANTOR_CREATED;

export interface ErrorType {
    [key: string]: string;
}
