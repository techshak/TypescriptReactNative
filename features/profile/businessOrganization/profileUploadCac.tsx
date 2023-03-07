import React, {useState} from 'react';
import {View} from 'react-native';
import theme from '../../../styles/theme';
import {HOME_SCREEN, PROFILE_SCREEN, UPLOAD_CAC_SCREEN} from '../../../constants/screenConstants';
import {ErrorType} from '../../../constants/typesConstants';
import NavContainer from '../../../components/navContainer/navContainer';
import {useAppDispatch, useAppSelector} from '../../../store';
import MultiDocumentManager, {
    StatementWithPassword,
    submitCacFiles,
} from '../../../components/multiDocumentManager/multiDocumentManager';
import PrimaryButton from '../../../components/primaryButton/primaryButton';
import {addRCNumber, deleteCacCertificate, RCNumberPayload} from './businessOrganizationSlice';
import {getError} from '../../../utils/utils';
import {showMessage} from '../../home/homeSlice';
import {getCacRequirements} from '../../../utils/choices';
import Spinner from '../../../components/spinner/spinner';
import {isFulfilled} from '@reduxjs/toolkit';
import useAppNavigation from '../../../hooks/useAppNavigation';
import Title, {TEXT_TYPE_SUBTITLE, TEXT_TYPE_TITLE} from '../../../components/title/title';
import Input, {INPUT_TYPE_NUMBER} from '../../../components/input/input';
import DocumentCard from '../../../components/multiDocumentManager/documentCard';

const UploadCac: React.FC = () => {
    const navigation = useAppNavigation();
    const dispatch = useAppDispatch();
    const {businessType, businessOrganization, messages} = useAppSelector((state) => {
        return {
            businessType: state.home.business_data.business_organization
                ? state.home.business_data.business_organization.business_type
                : null,
            businessOrganization: state.home.business_data.business_organization,
            messages: state.home.appMessages,
        };
    });

    const [errors, setErrors] = useState<ErrorType>();
    const [rcNumber, setRcNumber] = useState('');
    const [newCacDocuments, setNewCacDocuments] = useState<StatementWithPassword[]>([]);

    // SUBMIT FORM DATA
    const submitForm = async () => {
        const filesSubmitted = await submitCacFiles(newCacDocuments, dispatch, setErrors);
        if (filesSubmitted) {
            const payload: RCNumberPayload = {
                rc_bn_number: rcNumber,
            };
            const result = await dispatch(addRCNumber(payload));

            if (isFulfilled(result)) {
                if (messages) {
                    dispatch(showMessage());
                } else {
                    navigation.navigate(HOME_SCREEN);
                }
            } else {
                setErrors(result.payload);
            }
        }
    };

    let content = <Spinner />;

    if (businessType) {
        content = (
            <>
                <View style={theme.styles.flexRow}>
                    <View style={theme.styles.flexTen}>
                        <Title titleType={TEXT_TYPE_TITLE} text="Upload CAC" />
                    </View>
                </View>
                {/* RC/BN Number */}
                <Input
                    type={INPUT_TYPE_NUMBER}
                    label="RC/BN number"
                    placeholder="RC/BN number"
                    setValue={setRcNumber}
                    error={getError('rc_bn_number', errors)}
                    required={false}
                    tip=""
                    value={rcNumber || ''}
                />
                {/* CAC document */}
                <Title
                    titleType={TEXT_TYPE_SUBTITLE}
                    text="CAC documentation"
                    otherColor={theme.colors.COLOR_GRAY_DARK}
                />
                {businessOrganization &&
                    businessOrganization.cac_documents.map((cac_uploaded: {id: string; url: string}) => (
                        <DocumentCard
                            key={cac_uploaded.id}
                            document={cac_uploaded}
                            screenName={UPLOAD_CAC_SCREEN}
                            index={cac_uploaded.id}
                            // TODO create funtion with this set errors...
                            deleteDocument={() => dispatch(deleteCacCertificate({documentId: cac_uploaded.id}))}
                        />
                    ))}
                <MultiDocumentManager
                    documents={newCacDocuments}
                    setDocuments={setNewCacDocuments}
                    error={getError('business_cac_certificates', errors)}
                    requirements={businessType ? getCacRequirements(businessType.toString()) : []}
                    screenName={UPLOAD_CAC_SCREEN}
                />
                <PrimaryButton
                    title="SAVE"
                    onPress={() => submitForm()}
                    disabled={false}
                    eventName="tap_businessOrganization_save"
                />
            </>
        );
    }

    return (
        <NavContainer currentTab={PROFILE_SCREEN} errors={errors}>
            {content}
        </NavContainer>
    );
};
export default UploadCac;
