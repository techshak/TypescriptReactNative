import React from 'react';
import {
    BANK_STATEMENT_MANUAL,
    BANK_STATEMENT_PROVIDER_MONO,
    BANK_STATEMENT_PROVIDER_OKRA,
} from '../../constants/constants';
import {ErrorType} from '../../constants/typesConstants';
import MonoCard from '../../components/monoCard/monoCard';
import OkraCard from '../../components/okraCard/okraCard';
import Spinner from '../../components/spinner/spinner';
import {View} from 'react-native';
import MultiDocumentManager, {StatementWithPassword} from '../../components/multiDocumentManager/multiDocumentManager';
import {getError} from '../../utils/utils';

interface ConnectBankAccountJumiaProps {
    provider: string;
    getNextProvider?: (provider: string | undefined) => void;
    errors: ErrorType | undefined;
    setErrors: (payload: ErrorType | undefined) => void;
    documents: StatementWithPassword[];
    setDocuments: (arg0: StatementWithPassword[]) => void;
}

const ConnectBankAccountJumia: React.FC<ConnectBankAccountJumiaProps> = ({
    provider,
    getNextProvider,
    errors,
    documents,
    setDocuments,
}) => {
    let content = <Spinner />;

    if (provider === BANK_STATEMENT_PROVIDER_OKRA) {
        content = <OkraCard getNextProvider={getNextProvider} />;
    } else if (provider === BANK_STATEMENT_PROVIDER_MONO) {
        content = <MonoCard getNextProvider={getNextProvider} />;
    } else if (provider === BANK_STATEMENT_MANUAL) {
        {
            /* STATEMENTS */
        }
        content = (
            <View>
                <MultiDocumentManager
                    documents={documents}
                    setDocuments={setDocuments}
                    mimeType="application/pdf"
                    error={getError('bank_statement', errors)}
                    requirements={['1) 12 MONTHS OF BANK STATEMENT']}
                    screenName="manualStatement"
                    askPassword
                />
            </View>
        );
    }

    return content;
};

export default ConnectBankAccountJumia;
