// this is important so that the app doesn't crash on the import of this function
const reportError = (error: Error | unknown) => {
    return error;
};

export default reportError;
