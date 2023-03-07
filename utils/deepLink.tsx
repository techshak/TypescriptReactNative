import {JumiaOfferLetterLink, LoanApplicationSummaryLink, SurveyLink} from '../appNavigation/linkingConstants';
import {surveySliceParamsFromDeepLink} from '../features/home/homeSlice';
import {
    loanApplicationCreateSliceParamsFromDeepLink,
    loanApplicationSliceParamsFromDeepLink,
} from '../features/loanApplication/loanApplicationSlice';

const deepLinkSchema = 'https://app.lendigo.ng';
// const deepLinkSchema = 'http://localhost:8080';

interface DeepLinkDataType {
    [key: string]: string; // multiple attributes all key strings and value strings as well
}

// Get data from deeplink
export const getDeepLinkData = (deepLink: string) => {
    const deepData: DeepLinkDataType = {};

    // Empty deeplink - no params
    if (!deepLink) return deepData;

    // Wrong deepLink schema
    if (!deepLink.includes(deepLinkSchema)) {
        return deepData;
    }

    const splitLink = deepLink.split('?');

    // Get deepLink screen
    if (splitLink[0]) {
        const screen = splitLink[0].replace(deepLinkSchema, '');
        deepData.screen = screen;
    }

    // Deeplink has no params
    if (!splitLink[1]) return deepData;

    const params = new URLSearchParams(splitLink[1]);

    // Something wrong with params
    if (!params) return deepData;

    // Iterate the search parameters.
    params.forEach((value, key) => {
        deepData[key] = value;
    });

    return deepData;
};

// Pass params from deep link to reducer
// any because of cyclic import
// eslint-disable-next-line
export const populateDeepLinkParams = (deepLinkData: DeepLinkDataType, dispatch: any) => {
    if (!deepLinkData.screen && !deepLinkData.token) return;

    const {screen} = deepLinkData;

    // Set params from deepLink

    // Loan Application SUmmary
    if (screen === LoanApplicationSummaryLink) {
        dispatch(loanApplicationCreateSliceParamsFromDeepLink(deepLinkData));
    }

    // Jumia offer letter
    if (screen === JumiaOfferLetterLink) {
        dispatch(loanApplicationSliceParamsFromDeepLink(deepLinkData));
    }

    // nps survey
    if (screen === SurveyLink) {
        dispatch(surveySliceParamsFromDeepLink(deepLinkData));
    }
};
