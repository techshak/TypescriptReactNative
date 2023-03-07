import React from 'react';
import {
    BANK_STATEMENT_MANUAL,
    BANK_STATEMENT_PROVIDER_MONO,
    BANK_STATEMENT_PROVIDER_OKRA,
} from '../../constants/constants';
import {ErrorType} from '../../constants/typesConstants';
import ManualBankStatements from '../../features/loanApplication/manualBankAccount/manualBankAccount';
import MonoCard from '../monoCard/monoCard';
import OkraCard from '../okraCard/okraCard';
import Spinner from '../spinner/spinner';

interface ConnectBankAccountProps {
    provider: string;
    getNextProvider?: (provider: string | undefined) => void;
    errors: ErrorType | undefined;
    setErrors: (payload: ErrorType | undefined) => void;
}

const ConnectBankAccount: React.FC<ConnectBankAccountProps> = ({provider, getNextProvider, errors, setErrors}) => {
    let content = <Spinner />;

    if (provider === BANK_STATEMENT_PROVIDER_OKRA) {
        content = <OkraCard getNextProvider={getNextProvider} />;
    } else if (provider === BANK_STATEMENT_PROVIDER_MONO) {
        content = <MonoCard getNextProvider={getNextProvider} />;
    } else if (provider === BANK_STATEMENT_MANUAL) {
        content = <ManualBankStatements errors={errors} setErrors={setErrors} />;
    }

    return content;
};

export default ConnectBankAccount;
