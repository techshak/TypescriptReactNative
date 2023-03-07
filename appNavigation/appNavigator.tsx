import React, {useEffect, useRef} from 'react';
import {Platform} from 'react-native';
import {NavigationContainer, useNavigationContainerRef} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {LinkingMain} from './linking';
import {adjustKeys, retrieveKey} from '../utils/utils';
import {updateAdjust, UpdateAdjustPayload} from '../features/auth/authSlice';
import {useAnalytics} from '../utils/analytics/analytics';
import {useAppDispatch, useAppSelector} from '../store';
// **Login Screens
import SignIn from '../features/auth/authSignIn';
import EstimateLoan from '../features/auth/authSignUpEstimateLoan';
import CreateAccount from '../features/auth/authSignUp';
import RecoverPassword from '../features/auth/authRecoverPassword';
import ResetPassword from '../features/auth/authResetPassword';
import NowNowInvitation from '../features/auth/authNowNowInvitation';
import EmailVerification from '../features/auth/authEmailVerification';
import EmailConfirmationPending from '../features/auth/authEmailConfirmationPending';
import ResendEmailConfirmation from '../features/auth/authResendEmail';

// ****Main Screens

// **Home Screen
import Home from '../features/home/home';

// Onboardings
import OnboardingPersonalInformation from '../features/onboarding/onboardingPersonalInformation/onboardingPersonalInformation';
import OnboardingBusinessInformation from '../features/onboarding/onboardingBusinessInformation/onboardingBusinessInformation';

// **Profile Screens
import ProfileMenu from '../features/profile/profileMenu';

// Personal
import PersonalInformation from '../features/profile/personalInformation/profilePersonalInformation';
import PersonalIdentification from '../features/profile/personalIdentification/profilePersonalIdentification';
import PersonalAddress from '../features/profile/personalAddress/profilePersonalAddress';
import PersonalContacts from '../features/profile/personalContacts/profilePersonalContacts';
import ChangePassword from '../features/profile/changePassword/profileChangePassword';

// Business
import BusinessInformation from '../features/profile/businessInformation/profileBusinessInformation';
import BusinessAddress from '../features/profile/businessAddress/profileBusinessAddress';
import BusinessOrganization from '../features/profile/businessOrganization/profileBusinessOrganization';
import UploadCac from '../features/profile/businessOrganization/profileUploadCac';

// Financial
import FinancialBankAccountInformation from '../features/profile/financialBankAccount.tsx/profileFinancialBankAccount';

// **Profile Links
import Webview from '../features/utils/webview';

// **Loan Application Screens
import NewLoanApplicationScreen from '../features/loanApplication/newLoanApplicationScreen';
import LoanApplicationGuarantor from '../features/loanApplication/loanApplicationGuarantor';
import LoanApplicationSummary from '../features/loanApplication/loanApplicationSummary';
import LoanApplicationUpdateStatements from '../features/loanApplication/loanApplicationUpdateStatements';
import LoanOffer from '../features/loanApplication/loanOffer';
import Okra from '../components/okraCard/okra';

// **Loan Screens
import LoanActive from '../features/loan/loanActive';
import LoanHistory from '../features/loan/loanHistory';
import PaymentSummary from '../features/loan/loanPaymentMethods';
import MandateForm from '../features/loanApplication/mandateForm';

// ** Jumia Partnership
import JumiaBankAccountInformation from '../features/jumia/bankAccountInformation';
import JumiaConnectBankAccount from '../features/jumia/bankStatementConnect';
import JumiaOfferLetter from '../features/jumia/offerLetter';

// Utils
import UploadBankStatement from '../features/utils/uploadBankStatement';
import Survey from '../features/survey/survey';
import {
    UPLOAD_CAC_SCREEN,
    ADD_BANK_ACCOUNT_SCREEN,
    BUSINESS_ADDRESS_SCREEN,
    BUSINESS_INFORMATION_SCREEN,
    BUSINESS_ORGANIZATION_SCREEN,
    CHANGE_PASSWORD_SCREEN,
    CREATE_ACCOUNT_SCREEN,
    EMAIL_VERIFICATION_SCREEN,
    ESTIMATE_LOAN_SCREEN,
    FINANCIAL_BANK_INFORMATION_SCREEN,
    // HOME_SCREEN,
    JUMIA_BANK_ACCOUNT_INFO,
    JUMIA_CONNECT_BANK,
    JUMIA_OFFER_LETTER,
    // LOANS_SCREEN,
    NEW_LOAN_APPLICATION_SCREEN,
    LOAN_ACTIVE_SCREEN,
    LOAN_APPLICATION_GUARANTOR_SCREEN,
    LOAN_APPLICATION_SUMMARY_SCREEN,
    LOAN_APPLICATION_UPDATE_STATEMENTS_SCREEN,
    LOAN_HISTORY_SCREEN,
    LOAN_OFFER_SCREEN,
    MANDATE_FORM_SCREEN,
    NOWNOW_INVITATION_SCREEN,
    OKRA_SCREEN,
    PAYMENT_SUMMARY_SCREEN,
    PERSONAL_ADDRESS_SCREEN,
    PERSONAL_CONTACTS_SCREEN,
    PERSONAL_IDENTIFICATION_SCREEN,
    PERSONAL_INFORMATION_SCREEN,
    PROFILE_MENU_SCREEN,
    PROFILE_SCREEN,
    RECOVER_PASSWORD_SCREEN,
    RESET_PASSWORD_SCREEN,
    SIGN_IN_SCREEN,
    UPLOAD_BANK_STATEMENTS_SCREEN,
    WEBVIEW_SCREEN,
    SURVEY_SCREEN,
    EMAIL_CONFIRMATION_PENDING_SCREEN,
    RESEND_EMAIL_CONFIRMATION_SCREEN,
    ONBOARDING_PERSONAL_INFORMATION_SCREEN,
    ONBOARDING_BUSINESS_INFORMATION_SCREEN,
    BUSINESS_SHAREHOLDERS_SCREEN,
    HOME_SCREEN,
} from '../constants/screenConstants';
import theme from '../styles/theme';
import BusinessShareholders from '../features/profile/businessShareholders/businessShareholders';
import AddBankAccount from '../features/profile/financialBankAccount.tsx/bankAccountDetails';

const Stack = createNativeStackNavigator();

const mainStack = (
    <Stack.Group
        screenOptions={{
            headerStyle: {
                backgroundColor: theme.colors.COLOR_PRIMARY,
            },
            headerTintColor: theme.colors.COLOR_WHITE,
            headerBackTitle: 'Back',
            headerShown: false,
        }}
    >
        {/* HOME */}
        <Stack.Screen name={HOME_SCREEN} component={Home} options={{title: 'Lendigo'}} />
        {/* EMAIL CONFIRMATION */}
        <Stack.Screen
            name={EMAIL_CONFIRMATION_PENDING_SCREEN}
            component={EmailConfirmationPending}
            options={{title: 'Email Confirmation', animation: 'slide_from_bottom'}}
        />
        <Stack.Screen
            name={RESEND_EMAIL_CONFIRMATION_SCREEN}
            component={ResendEmailConfirmation}
            options={{title: 'Resend Email Confirmation', animation: 'slide_from_bottom'}}
        />
        {/* onboarding personal */}
        <Stack.Screen
            name={ONBOARDING_PERSONAL_INFORMATION_SCREEN}
            component={OnboardingPersonalInformation}
            options={{title: 'Personal Information', animation: 'slide_from_bottom'}}
        />
        {/* onboarding business */}
        <Stack.Screen
            name={ONBOARDING_BUSINESS_INFORMATION_SCREEN}
            component={OnboardingBusinessInformation}
            options={{title: 'Business Information', animation: 'slide_from_bottom'}}
        />
        {/* APPLY FOR LOAN */}
        <Stack.Screen
            name={NEW_LOAN_APPLICATION_SCREEN}
            component={NewLoanApplicationScreen}
            options={{
                title: 'Lendigo - Loan application',
                animation: 'slide_from_bottom'
            }}
        />
        <Stack.Screen
            name={LOAN_APPLICATION_GUARANTOR_SCREEN}
            component={LoanApplicationGuarantor}
            options={{
                title: 'Lendigo - Loan application guarantor',
                animation: 'slide_from_bottom'
            }}
        />
        <Stack.Screen name={OKRA_SCREEN} component={Okra} options={{title: 'Lendigo - Okra'}} />
        <Stack.Screen
            name={UPLOAD_BANK_STATEMENTS_SCREEN}
            component={UploadBankStatement}
            options={{
                title: 'Lendigo - Add manual bank statements',
                animation: 'slide_from_bottom'
            }}
        />
        <Stack.Screen name={LOAN_APPLICATION_UPDATE_STATEMENTS_SCREEN} component={LoanApplicationUpdateStatements} />
        <Stack.Screen
            name={LOAN_APPLICATION_SUMMARY_SCREEN}
            component={LoanApplicationSummary}
            options={{
                title: 'Lendigo - Loan application summary',
                animation: 'slide_from_bottom'
            }}
        />
        <Stack.Screen name={LOAN_OFFER_SCREEN} component={LoanOffer} options={{title: 'Lendigo - Loan offer'}} />
        <Stack.Screen
            name={MANDATE_FORM_SCREEN}
            component={MandateForm}
            options={{
                title: 'Lendigo - Loan Application Mandate Form',
                animation: 'slide_from_bottom'
            }}
        />
        {/* LOANS */}
        <Stack.Screen name={LOAN_ACTIVE_SCREEN} component={LoanActive} options={{
            title: 'Lendigo - Loan active',
            animation: 'slide_from_bottom'
        }} />
        <Stack.Screen name={LOAN_HISTORY_SCREEN} component={LoanHistory} options={{
            title: 'Lendigo - Loan history',
            animation: 'slide_from_bottom'
        }} />
        <Stack.Screen
            name={PAYMENT_SUMMARY_SCREEN}
            component={PaymentSummary}
            options={{title: 'Lendigo - Payment summary', animation: 'slide_from_bottom'}}
        />
        {/* PROFILE */}
        {/* Both Profile and profile menu use same component, but it's because of the lack of tabs, this makes sense because of navigation */}
        <Stack.Screen name={PROFILE_SCREEN} component={ProfileMenu} options={{
            title: 'Lendigo - Profile menu',
            animation: 'slide_from_bottom'
        }} />
        <Stack.Screen name={PROFILE_MENU_SCREEN} component={ProfileMenu} options={{
            title: 'Lendigo - Profile menu',
            animation: 'slide_from_bottom'
        }} />
        <Stack.Screen
            name={PERSONAL_INFORMATION_SCREEN}
            component={PersonalInformation}
            options={{title: 'Lendigo - Personal information', animation: 'slide_from_bottom'}}
        />
        <Stack.Screen
            name={PERSONAL_IDENTIFICATION_SCREEN}
            component={PersonalIdentification}
            options={{
                title: 'Lendigo - Personal identification',
                animation: 'slide_from_bottom'
            }}
        />
        <Stack.Screen
            name={PERSONAL_ADDRESS_SCREEN}
            component={PersonalAddress}
            options={{title: 'Lendigo - Personal address',
            animation: 'slide_from_bottom'}}
        />
        <Stack.Screen
            name={PERSONAL_CONTACTS_SCREEN}
            component={PersonalContacts}
            options={{title: 'Lendigo - Personal contacts', animation: 'slide_from_bottom'}}
        />
        <Stack.Screen
            name={BUSINESS_INFORMATION_SCREEN}
            component={BusinessInformation}
            options={{title: 'Lendigo - Business information', animation: 'slide_from_bottom'}}
        />
        <Stack.Screen
            name={BUSINESS_ADDRESS_SCREEN}
            component={BusinessAddress}
            options={{title: 'Lendigo - Business address', animation: 'slide_from_bottom'}}
        />
        <Stack.Screen
            name={BUSINESS_ORGANIZATION_SCREEN}
            component={BusinessOrganization}
            options={{title: 'Lendigo - Business organization', animation: 'slide_from_bottom'}}
        />
        <Stack.Screen
            name={BUSINESS_SHAREHOLDERS_SCREEN}
            component={BusinessShareholders}
            options={{title: 'Lendigo - Business organization', animation: 'slide_from_bottom'}}
        />
        <Stack.Screen name={UPLOAD_CAC_SCREEN} component={UploadCac} options={{
            title: 'Lendigo - Upload CAC',
            animation: 'slide_from_bottom'
        }} />
        <Stack.Screen
            name={FINANCIAL_BANK_INFORMATION_SCREEN}
            component={FinancialBankAccountInformation}
            options={{title: 'Lendigo - Bank account',
            animation: 'slide_from_bottom'}}
        />
        <Stack.Screen
            name={ADD_BANK_ACCOUNT_SCREEN}
            component={AddBankAccount}
            options={{title: 'Lendigo - Bank account details', animation: 'slide_from_bottom'}}
        />
        <Stack.Screen
            name={CHANGE_PASSWORD_SCREEN}
            component={ChangePassword}
            options={{title: 'Lendigo - Change password', animation: 'slide_from_bottom'}}
        />
        <Stack.Screen
            name={EMAIL_VERIFICATION_SCREEN}
            component={EmailVerification}
            options={{title: 'Lendigo - Email confirmation', animation: 'slide_from_bottom'}}
        />
        <Stack.Screen name={WEBVIEW_SCREEN} component={Webview} options={{title: 'Lendigo'}} />
        <Stack.Screen name={SURVEY_SCREEN} component={Survey} />
        {/* JUMIA */}
        <Stack.Screen name={JUMIA_BANK_ACCOUNT_INFO} component={JumiaBankAccountInformation} />
        <Stack.Screen name={JUMIA_CONNECT_BANK} component={JumiaConnectBankAccount} />
        <Stack.Screen name={JUMIA_OFFER_LETTER} component={JumiaOfferLetter} />
    </Stack.Group>
);

const authStack = (
    <Stack.Group
        screenOptions={{
            headerStyle: {backgroundColor: theme.colors.COLOR_PRIMARY},
            headerTintColor: theme.colors.COLOR_WHITE,
            headerTitleStyle: {fontWeight: 'bold'},
            headerShown: false,
        }}
    >
        <Stack.Screen name={SIGN_IN_SCREEN} component={SignIn} options={{title: 'Lendigo - Sign in', animation: 'slide_from_bottom'}} />
        <Stack.Screen
            name={ESTIMATE_LOAN_SCREEN}
            component={EstimateLoan}
            options={{title: 'Lendigo - Estimate loan', animation: 'slide_from_bottom'}}
        />
        <Stack.Screen name={CREATE_ACCOUNT_SCREEN} component={CreateAccount} options={{
            title: 'Lendigo - Register',
            animation: 'slide_from_bottom'}}
        />
        <Stack.Screen
            name={RECOVER_PASSWORD_SCREEN}
            component={RecoverPassword}
            options={{title: 'Lendigo - Recover password', animation: 'slide_from_bottom'}}
        />
        <Stack.Screen
            name={RESET_PASSWORD_SCREEN}
            component={ResetPassword}
            options={{title: 'Lendigo - Reset password', animation: 'slide_from_bottom'}}
        />
        <Stack.Screen
            name={NOWNOW_INVITATION_SCREEN}
            component={NowNowInvitation}
            options={{title: 'Lendigo - Now Now invitation', animation: 'slide_from_bottom'}}
        />
        <Stack.Screen
            name={EMAIL_VERIFICATION_SCREEN}
            component={EmailVerification}
            options={{title: 'Lendigo - Email confirmation', animation: 'slide_from_bottom'}}
        />
        <Stack.Screen
            name={RESEND_EMAIL_CONFIRMATION_SCREEN}
            component={ResendEmailConfirmation}
            options={{title: 'Lendigo - Resend Email Confirmation', animation: 'slide_from_bottom'}}
        />
        <Stack.Screen name={WEBVIEW_SCREEN} component={Webview} />
    </Stack.Group>
);

const AppNavigator: React.FC = () => {
    const {trackScreenView} = useAnalytics();
    const dispatch = useAppDispatch();
    const token = useAppSelector((state) => state.auth.token);
    const navigationRef = useNavigationContainerRef();
    const routeNameRef = useRef<string | undefined>();
    // Update adjust
    useEffect(() => {
        if (!!token && Platform.OS !== 'web') {
            retrieveKey(adjustKeys.adjust).then(
                (
                    adjustData:
                        | {
                              deferredDeepLinkURLContent: string;
                              initialDeepLinkURLContent: string;
                              attribution: string;
                          }
                        | null
                        | undefined,
                ) => {
                    if (!adjustData) {
                        return;
                    } else {
                        const payload: UpdateAdjustPayload = {
                            adjust_data: {
                                deferredDeepLinkURLContent: adjustData && adjustData.deferredDeepLinkURLContent,
                                initialDeepLinkURLContent: adjustData && adjustData.initialDeepLinkURLContent,
                                attribution: adjustData && adjustData.attribution,
                            },
                        };
                        dispatch(updateAdjust(payload));
                    }
                },
            );
        }
    }, []);

    let stack = authStack;
    if (!!token) {
        stack = mainStack;
    }

    let initialRoute = HOME_SCREEN;

    return (
        <NavigationContainer
            ref={navigationRef}
            linking={LinkingMain}
            onReady={() => {
                routeNameRef.current = navigationRef.getCurrentRoute()!.name;
                if (process.env.NODE_ENV === 'production') {
                    trackScreenView(`${navigationRef.getCurrentRoute()!.name}_enter`.toLowerCase());
                } else {
                    console.log(`${navigationRef.getCurrentRoute()!.name}_enter`.toLowerCase());
                }
            }}
            onStateChange={() => {
                const previousRouteName = routeNameRef.current;
                const currentRouteName = navigationRef.getCurrentRoute()!.name;
                if (process.env.NODE_ENV === 'production') {
                    trackScreenView(`${previousRouteName}_exit`.toLowerCase());
                    trackScreenView(`${navigationRef.getCurrentRoute()!.name}_enter`.toLowerCase());
                } else {
                    console.log(`${previousRouteName}_exit`.toLowerCase());
                    console.log(`${navigationRef.getCurrentRoute()!.name}_enter`.toLowerCase());
                }

                // Update the current route name with the new route
                routeNameRef.current = currentRouteName;
            }}
        >
            <Stack.Navigator initialRouteName={initialRoute}>{stack}</Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
