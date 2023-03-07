import crashlytics from '@react-native-firebase/crashlytics';

const reportError = (error: Error) => {
    if (!error || !(error instanceof Error)) return;
    crashlytics().recordError(error);
};

export default reportError;
