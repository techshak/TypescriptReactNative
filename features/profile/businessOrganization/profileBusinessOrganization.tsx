import React, {useEffect, useState} from 'react';
import {View} from 'react-native';
// import {faArrowLeft} from '@fortawesome/free-solid-svg-icons';
import {isFulfilled} from '@reduxjs/toolkit';
import theme from '../../../styles/theme';
import {
    submitBusinessOrganization,
    PayloadSubmitBusinessOrganization,
    deleteCacCertificate,
} from './businessOrganizationSlice';
import Icon from '../../../components/icon/icon';
import {BUSINESS_ORGANIZATION_SCREEN, PROFILE_MENU_SCREEN} from '../../../constants/screenConstants';
import {ErrorType} from '../../../constants/typesConstants';
import useAppNavigation from '../../../hooks/useAppNavigation';
import AppPressable from '../../../components/pressables/pressableElement';
import NavContainer from '../../../components/navContainer/navContainer';
import {useAppDispatch, useAppSelector} from '../../../store';
import Title, {TEXT_TYPE_SUBTITLE} from '../../../components/title/title';
import MultiDocumentManager, {
    StatementWithPassword,
    submitCacFiles,
} from '../../../components/multiDocumentManager/multiDocumentManager';
import Spinner from '../../../components/spinner/spinner';
import Input, {INPUT_TYPE_NUMBER} from '../../../components/input/input';
import {getError} from '../../../utils/utils';
import {
    businessTypeChoices,
    getCacRequirements,
    positionChoices,
    yearsInBusinessChoices,
    yesNoChoices,
} from '../../../utils/choices';
import DocumentCard from '../../../components/multiDocumentManager/documentCard';
import PrimaryButton from '../../../components/primaryButton/primaryButton';
import PickerInput from '../../../components/pickerInput/pickerInput';
import { LEFT_VECTOR_ICON } from '../../../components/icon/svgIcons';

const BusinessOrganization: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();

    const businessData = useAppSelector((state) => state.home.business_data);

    const [errors, setErrors] = useState<ErrorType>();
    const [numberEmployees, setNumberEmployees] = useState(
        businessData.business_organization ? businessData.business_organization.number_employees : '',
    );
    const [womanEmployees, setWomanEmployees] = useState(
        businessData.business_organization ? businessData.business_organization.number_employees_woman : '',
    );
    const [companyPosition, setCompanyPosition] = useState<boolean | string | number>(
        businessData.business_organization ? businessData.business_organization.position : '',
    );
    const [yearsBusiness, setYearsBusiness] = useState<string | number | boolean>(
        businessData.business_organization ? businessData.business_organization.years_in_business : '',
    );
    const [businessType, setBusinessType] = useState<string | number | boolean>(
        businessData.business_organization ? businessData.business_organization.business_type : '',
    );
    const [rcNumber, setRcNumber] = useState(
        businessData.business_organization ? businessData.business_organization.rc_bn_number : '',
    );
    const [businessRegistered, setBusinessRegistered] = useState<boolean | number | string>(
        businessData.business_organization ? businessData.business_organization.is_registered : '',
    );
    const [newCacDocuments, setNewCacDocuments] = useState<StatementWithPassword[]>([]);

    useEffect(() => {
        setNumberEmployees(
            businessData.business_organization ? businessData.business_organization.number_employees : '',
        );
        setWomanEmployees(
            businessData.business_organization ? businessData.business_organization.number_employees_woman : '',
        );
        setCompanyPosition(businessData.business_organization ? businessData.business_organization.position : '');
        setYearsBusiness(
            businessData.business_organization ? businessData.business_organization.years_in_business : '',
        );
        setBusinessType(businessData.business_organization ? businessData.business_organization.business_type : '');
        setRcNumber(businessData.business_organization ? businessData.business_organization.rc_bn_number : '');
        setBusinessRegistered(
            businessData.business_organization ? businessData.business_organization.is_registered : '',
        );
    }, [businessData]);

    // SUBMIT FORM DATA
    const submitForm = async (documents: StatementWithPassword[]) => {
        const payload: PayloadSubmitBusinessOrganization = {
            number_employees: numberEmployees,
            number_employees_woman: womanEmployees,
            position: companyPosition,
            years_in_business: yearsBusiness,
            business_type: businessType,
            rc_bn_number: rcNumber,
            is_registered: !!businessRegistered,
        };
        const filesSubmitted = await submitCacFiles(documents, dispatch, setErrors);
        if (!filesSubmitted) {
            const result = await dispatch(submitBusinessOrganization(payload));
            if (isFulfilled(result)) {
                setErrors(undefined);
                navigation.navigate(PROFILE_MENU_SCREEN);
            } else {
                setErrors(result.payload);
            }
        }
    };

    let content = <Spinner />;

    if (businessData) {
        content = (
            <View>
                <View style={[theme.styles.flexRow, theme.styles.biggerMarginBottom]}>
                    <AppPressable
                        style={[theme.styles.flexOne, theme.styles.topBarArrow]}
                        onPress={() => navigation.navigate(PROFILE_MENU_SCREEN)}
                        eventName="tap_businessOrganization_profile"
                    >
                        <View style={theme.styles.profileLeftArrow}>
                            <Icon name={LEFT_VECTOR_ICON} />
                        </View>
                    </AppPressable>
                    <View style={[theme.styles.flexTen, theme.styles.subInputMarginLeft]}>
                        <Title titleType={TEXT_TYPE_SUBTITLE} biggerSubtitle bold text="Business organization" />
                    </View>
                </View>
                <View>
                    <View>
                        <View style={theme.styles.biggerMarginBottom}>
                            {/* Total Number of Employees */}
                            <Input
                                type={INPUT_TYPE_NUMBER}
                                label="Total Number of employees"
                                placeholder="Number of employees"
                                setValue={setNumberEmployees}
                                error={getError('number_employees', errors)}
                                required={false}
                                tip=""
                                value={numberEmployees || ''}
                            />
                        </View>
                        <View style={theme.styles.biggerMarginBottom}>
                            {/* Number of Woman Employees */}
                            <Input
                                type={INPUT_TYPE_NUMBER}
                                label="Number of woman employees"
                                placeholder="Number of woman employees"
                                setValue={setWomanEmployees}
                                error={getError('number_employees_woman', errors)}
                                required={false}
                                tip=""
                                value={womanEmployees || ''}
                            />
                        </View>
                        {/* Your position in the company */}
                        <PickerInput
                            label="Your position in the company"
                            choices={positionChoices}
                            setSelected={setCompanyPosition}
                            selected={companyPosition || ''}
                            error={getError('position', errors)}
                            required={false}
                            tip=""
                        />
                        {/* years In Business */}
                        <PickerInput
                            label="How long have you been in this business?"
                            choices={yearsInBusinessChoices}
                            setSelected={setYearsBusiness}
                            selected={yearsBusiness || ''}
                            error={getError('years_in_business', errors)}
                            required={false}
                            tip=""
                        />
                        {/* Business Type */}
                        <PickerInput
                            label="Business type"
                            choices={businessTypeChoices}
                            setSelected={setBusinessType}
                            selected={businessType || ''}
                            error={getError('business_type', errors)}
                            required={false}
                            tip=""
                        />

                        {/* Business Registered */}
                        <PickerInput
                            label="Business registered?"
                            choices={yesNoChoices}
                            setSelected={setBusinessRegistered}
                            selected={businessRegistered || ''}
                            error={getError('gender', errors)}
                            required={true}
                            tip=""
                        />
                        <View style={!!businessRegistered ? null : theme.styles.noDisplay}>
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
                            {businessData.business_organization &&
                                businessData.business_organization.cac_documents.map(
                                    (cac_uploaded: {id: string; url: string}) => (
                                        <DocumentCard
                                            key={cac_uploaded.id}
                                            document={cac_uploaded}
                                            screenName={BUSINESS_ORGANIZATION_SCREEN}
                                            index={cac_uploaded.id}
                                            // TODO create funtion with this set errors...
                                            deleteDocument={() =>
                                                dispatch(deleteCacCertificate({documentId: cac_uploaded.id}))
                                            }
                                        />
                                    ),
                                )}
                            <MultiDocumentManager
                                documents={newCacDocuments}
                                setDocuments={setNewCacDocuments}
                                error={getError('business_cac_certificates', errors)}
                                requirements={businessType ? getCacRequirements(businessType.toString()) : []}
                                screenName={BUSINESS_ORGANIZATION_SCREEN}
                            />
                        </View>
                    </View>
                    <PrimaryButton
                        title="SAVE"
                        onPress={() => submitForm(newCacDocuments)}
                        disabled={false}
                        eventName="tap_businessOrganization_save"
                    />
                </View>
            </View>
        );
    }

    return (
        <NavContainer errors={errors}>
            {content}
        </NavContainer>
    );
};

export default BusinessOrganization;
