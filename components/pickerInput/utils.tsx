const parseBoolean = (value: string | number | boolean) => {
    if (typeof value === 'string') {
        return !!parseInt(value);
    }
    return value;
};

export default parseBoolean;
