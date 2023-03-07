import React, {useEffect, useState} from 'react';
import {View} from 'react-native';
// import {faArrowLeft} from '@fortawesome/free-solid-svg-icons';
import {isFulfilled} from '@reduxjs/toolkit';
import theme from '../../../styles/theme';
import {submitBusinessInformation, SubmitBusinessInformationPayload} from './businessInformationSlice';
import Icon from '../../../components/icon/icon';
import {PROFILE_MENU_SCREEN} from '../../../constants/screenConstants';
import {ErrorType} from '../../../constants/typesConstants';
import useAppNavigation from '../../../hooks/useAppNavigation';
import AppPressable from '../../../components/pressables/pressableElement';
import NavContainer from '../../../components/navContainer/navContainer';
import {useAppDispatch, useAppSelector} from '../../../store';
import Title, {TEXT_TYPE_SUBTITLE} from '../../../components/title/title';
import Spinner from '../../../components/spinner/spinner';
import {databaseDateFormat, displayDate, getError} from '../../../utils/utils';
import Input, {INPUT_TYPE_DATE, INPUT_TYPE_MULTILINE, INPUT_TYPE_TEXT} from '../../../components/input/input';
import {averageSalesChoices, businessOperationsChoices, industryChoices} from '../../../utils/choices';
import {NAIRA_SYMBOL} from '../../../constants/constants';
import CheckInput from '../../../components/checkInput/checkInput';
import PrimaryButton from '../../../components/primaryButton/primaryButton';
import PickerInput from '../../../components/pickerInput/pickerInput';
import { LEFT_VECTOR_ICON } from '../../../components/icon/svgIcons';

const BusinessInformation: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigation = useAppNavigation();

    const {businessData} = useAppSelector((state) => {
        return {
            businessData: state.home.business_data,
        };
    });

    const [errors, setErrors] = useState<ErrorType>();
    const [businessName, setBusinessName] = useState(
        businessData.business_information ? businessData.business_information.business_name : '',
    );
    const [industry, setIndustry] = useState<string | number | boolean>(
        businessData.business_information ? businessData.business_information.business_sector : '',
    );
    const [dateBusinessEstablishment, setDateBusinessEstablishment] = useState(
        businessData.business_information
            ? displayDate(businessData.business_information.business_date_of_incorporation)
            : '',
    );
    const [averageMoneySales, setAverageMoney] = useState<string | number | boolean>(
        businessData.business_information ? businessData.business_information.average_monthly_sales : '',
    );
    const [businessOperation, setBusinessOperations] = useState<string[]>(
        businessData.business_information ? businessData.business_information.business_activities : [],
    );
    const [businessDescription, setBusinessDescription] = useState(
        businessData.business_information ? businessData.business_information.business_description : '',
    );

    useEffect(() => {
        setBusinessName(businessData.business_information ? businessData.business_information.business_name : '');
        setIndustry(businessData.business_information ? businessData.business_information.business_sector : '');
        setDateBusinessEstablishment(
            businessData.business_information
                ? displayDate(businessData.business_information.business_date_of_incorporation)
                : '',
        );
        setAverageMoney(
            businessData.business_information ? businessData.business_information.average_monthly_sales : '',
        );
        setBusinessOperations(
            businessData.business_information ? businessData.business_information.business_activities : [],
        );
        setBusinessDescription(
            businessData.business_information ? businessData.business_information.business_description : '',
        );
    }, [businessData]);

    // SUBMIT FORM DATA
    const submitForm = async () => {
        const payload: SubmitBusinessInformationPayload = {
            business_name: businessName,
            business_sector: industry,
            business_date_of_incorporation: databaseDateFormat(dateBusinessEstablishment),
            average_monthly_sales: averageMoneySales,
            business_activities: businessOperation,
            business_description: businessDescription,
        };
        const result = await dispatch(submitBusinessInformation(payload));
        if (isFulfilled(result)) {
            setErrors(undefined);
            navigation.navigate(PROFILE_MENU_SCREEN);
        } else {
            setErrors(result.payload);
        }
    };

    let content = <Spinner />;

    if (businessData) {
        content = (
            <View style={{paddingBottom: 40}}>
                <View style={[theme.styles.flexRow, theme.styles.biggerMarginBottom]}>
                    <AppPressable
                        style={[theme.styles.flexOne, theme.styles.topBarArrow]}
                        onPress={() => navigation.navigate(PROFILE_MENU_SCREEN)}
                        eventName="tap_businessInformation_profile"
                    >
                        <View style={theme.styles.profileLeftArrow}>
                            <Icon name={LEFT_VECTOR_ICON} />
                        </View>
                    </AppPressable>
                    <View style={[theme.styles.flexTen, theme.styles.subInputMarginLeft]}>
                        <Title titleType={TEXT_TYPE_SUBTITLE} biggerSubtitle bold text="Business information" />
                    </View>
                </View>
                <View>
                    <View>
                        {/* Business Name */}
                        <Input
                            type={INPUT_TYPE_TEXT}
                            label="Business name"
                            placeholder="Business name"
                            setValue={setBusinessName}
                            error={getError('business_name', errors)}
                            tip=""
                            required
                            value={businessName}
                        />
                        {/* Industry */}
                        <PickerInput
                            choices={industryChoices}
                            label="Industry"
                            selected={industry || ''}
                            setSelected={setIndustry}
                            error={getError('business_sector', errors)}
                        />
                        <View style={theme.styles.biggerMarginBottom}>
                            {/* Date of business establishment */}
                            <Input
                                type={INPUT_TYPE_DATE}
                                label="Date of business establishment"
                                setValue={setDateBusinessEstablishment}
                                value={dateBusinessEstablishment}
                                error={getError('business_date_of_incorporation', errors)}
                                required={false}
                                tip=""
                            />
                        </View>
                        {/* Average Money Sales */}
                        <PickerInput
                            label={`Average monthly sales ( ${NAIRA_SYMBOL} )`}
                            choices={averageSalesChoices}
                            selected={averageMoneySales || ''}
                            setSelected={setAverageMoney}
                            error={getError('average_monthly_sales', errors)}
                            tip=""
                            required
                        />
                        <View style={[theme.styles.checkboxWrapper, theme.styles.biggerMarginBottom]}>
                            {/* Business Operations */}
                            <CheckInput
                                label="Business operations"
                                choices={businessOperationsChoices}
                                setSelected={setBusinessOperations}
                                selected={businessOperation}
                                error={getError('business_activities', errors)}
                                required={false}
                                tip=""
                            />
                        </View>
                        {/* Business Description */}
                        <Input
                            type={INPUT_TYPE_MULTILINE}
                            label="Business description"
                            placeholder="Please add your business description"
                            setValue={setBusinessDescription}
                            error={getError('business_description', errors)}
                            tip=""
                            required
                            value={businessDescription}
                        />
                        <PrimaryButton
                            title="Save"
                            onPress={submitForm}
                            disabled={false}
                            eventName="tap_businessInformation_save"
                        />
                    </View>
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

export default BusinessInformation;
