export interface OkraDataType {
    customer_id: string;
    accounts?: {
        connected: boolean;
        id: string;
    }[];
}

export const getPayload = (data: OkraDataType) => {
    let customerId = '';
    let accountId = '';

    if (data && data.customer_id) {
        customerId = data.customer_id;
    }

    const accountFound = data.accounts!.find((x) => x.connected);

    if (accountFound) {
        if (data && data.accounts) {
            accountId = accountFound.id;
        }
    }

    return {
        customer_id: customerId,
        account_id: accountId,
    };
};
