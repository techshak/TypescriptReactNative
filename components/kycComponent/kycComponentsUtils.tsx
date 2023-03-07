export const getPercentage = (object: {[key: string]: boolean}) => {
    let trueCount = 0;
    let totalElements = 0;
    Object.keys(object).forEach((value) => {
        if (object[value]) {
            trueCount += 1;
        }
        totalElements += 1;
    });

    return Math.floor((trueCount / totalElements) * 100);
};
