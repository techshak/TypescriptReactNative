import {
    BUSINESS_ADDRESS_SCREEN,
    BUSINESS_INFORMATION_SCREEN,
    BUSINESS_ORGANIZATION_SCREEN,
    CHANGE_PASSWORD_SCREEN,
    EMAIL_CONFIRMATION_PENDING_SCREEN,
    ONBOARDING_PERSONAL_INFORMATION_SCREEN,
    ONBOARDING_BUSINESS_INFORMATION_SCREEN,
    EMAIL_CONFIRMED_SCREEN,
    RESEND_EMAIL_CONFIRMATION_SCREEN,
    FINANCIAL_BANK_INFORMATION_SCREEN,
    JUMIA_BANK_ACCOUNT_INFO,
    JUMIA_CONNECT_BANK,
    JUMIA_OFFER_LETTER,
    LOAN_ACTIVE_SCREEN,
    LOAN_APPLICATION_GUARANTOR_SCREEN,
    LOAN_APPLICATION_SUMMARY_SCREEN,
    LOAN_APPLICATION_UPDATE_STATEMENTS_SCREEN,
    LOAN_HISTORY_SCREEN,
    LOAN_OFFER_SCREEN,
    MANDATE_FORM_SCREEN,
    PAYMENT_SUMMARY_SCREEN,
    PERSONAL_ADDRESS_SCREEN,
    PERSONAL_CONTACTS_SCREEN,
    PERSONAL_IDENTIFICATION_SCREEN,
    PERSONAL_INFORMATION_SCREEN,
    PROFILE_MENU_SCREEN,
    SURVEY_SCREEN,
    UPLOAD_BANK_STATEMENTS_SCREEN,
    NEW_LOAN_APPLICATION_SCREEN,
    HOME_SCREEN,
    ADD_BANK_ACCOUNT_SCREEN,
} from '../constants/screenConstants';

// LinkingAuthentication
export const SignInLink = '/login';
export const EstimateLoanLink = '/estimate_loan';
export const CreateAccountLink = '/create_account';
export const RecoverPasswordLink = '/recover_password';
export const ResetPasswordLink = '/reset_password';
export const NowNowInvitationLink = '/profile_invitation';

// LinkingOnboarding
export const OnboardingPersonalLink = '/onboarding/personal';
export const OnboardingBusinessLink = '/onboarding/business';

// Email Confirmation pending
export const EmailConfirmationPendingLink = '/email-confirmation-pending';
// Resend Email
export const ResendEmailConfirmationLink = '/email-confirmation-pending';

// LinkingMain
export const HomeLink = '/home';
export const LoanActiveLink = '/loans-active';
export const LoanHistoryLink = '/loans-historic';
export const PaymentSummaryLink = '/loans-payments-summary';
export const NewLoanApplicationScreenLink = '/new-loan-application';
export const LoanApplicationGuarantorLink = '/new-loan-application-guarantor';
export const LoanApplicationSummaryLink = '/new-loan-application-summary';
export const MandateFormLink = 'new-loan-application-mandate';
export const LoanOfferLink = '/new-loan-application-loan-offer';
export const ProfileMenuLink = '/profile-menu';
export const PersonalInformationLink = '/profile-personal-information';
export const PersonalIdentificationLink = '/profile-personal-identification';
export const PersonalAddressLink = '/profile-personal-address';
export const PersonalContactsLink = '/profile-personal-contacts';
export const BusinessInformationLink = '/profile-business-information';
export const BusinessAddressLink = '/profile-business-address';
export const BusinessOrganizationLink = '/profile-business-organization';
export const BusinessShareholdersLink = '/shareholders';
export const BusinessShareholdersDetailsLink = '/shareholders/details';
export const UploadCacLink = '/upload-cac';
export const FinancialBankAccountInformationLink = '/profile-financial-bank-account-information';
export const AddBankAccountScreenLink = '/connect-bank-account';
export const ChangePasswordLink = '/profile-personal-change_password';
export const EmailVerificationLink = '/email_confirmation';
export const LoanApplicationUpdateStatementsLink = '/new-loan-application-statements';
export const UploadBankStatementLink = '/upload-bank-statements';
export const ProfileLink = '/profile';
export const JumiaBankAccountInformationLink = '/jumia-bank-account-information';
export const JumiaConnectBankAccountLink = '/jumia-connect-bank-account';
export const JumiaOfferLetterLink = '/jumia-offer-letter';
export const SurveyLink = '/nps';

// Get screen from path for navigation
export const screens: {[key: string]: string} = {
    [EmailConfirmationPendingLink]: EMAIL_CONFIRMATION_PENDING_SCREEN,
    [OnboardingPersonalLink]: ONBOARDING_PERSONAL_INFORMATION_SCREEN,
    [OnboardingBusinessLink]: ONBOARDING_BUSINESS_INFORMATION_SCREEN,
    [HomeLink]: HOME_SCREEN,
    [LoanActiveLink]: LOAN_ACTIVE_SCREEN,
    [LoanHistoryLink]: LOAN_HISTORY_SCREEN,
    [PaymentSummaryLink]: PAYMENT_SUMMARY_SCREEN,
    [NewLoanApplicationScreenLink]: NEW_LOAN_APPLICATION_SCREEN,
    [LoanApplicationGuarantorLink]: LOAN_APPLICATION_GUARANTOR_SCREEN,
    [LoanApplicationSummaryLink]: LOAN_APPLICATION_SUMMARY_SCREEN,
    [MandateFormLink]: MANDATE_FORM_SCREEN,
    [LoanOfferLink]: LOAN_OFFER_SCREEN,
    [ProfileMenuLink]: PROFILE_MENU_SCREEN,
    [PersonalInformationLink]: PERSONAL_INFORMATION_SCREEN,
    [PersonalIdentificationLink]: PERSONAL_IDENTIFICATION_SCREEN,
    [PersonalAddressLink]: PERSONAL_ADDRESS_SCREEN,
    [PersonalContactsLink]: PERSONAL_CONTACTS_SCREEN,
    [BusinessInformationLink]: BUSINESS_INFORMATION_SCREEN,
    [BusinessAddressLink]: BUSINESS_ADDRESS_SCREEN,
    [BusinessOrganizationLink]: BUSINESS_ORGANIZATION_SCREEN,
    [FinancialBankAccountInformationLink]: FINANCIAL_BANK_INFORMATION_SCREEN,
    [AddBankAccountScreenLink]: ADD_BANK_ACCOUNT_SCREEN,
    [ChangePasswordLink]: CHANGE_PASSWORD_SCREEN,
    [EmailVerificationLink]: EMAIL_CONFIRMED_SCREEN,
    [ResendEmailConfirmationLink]: RESEND_EMAIL_CONFIRMATION_SCREEN,
    [LoanApplicationUpdateStatementsLink]: LOAN_APPLICATION_UPDATE_STATEMENTS_SCREEN,
    [UploadBankStatementLink]: UPLOAD_BANK_STATEMENTS_SCREEN,
    [JumiaBankAccountInformationLink]: JUMIA_BANK_ACCOUNT_INFO,
    [JumiaConnectBankAccountLink]: JUMIA_CONNECT_BANK,
    [JumiaOfferLetterLink]: JUMIA_OFFER_LETTER,
    [SurveyLink]: SURVEY_SCREEN,
};
