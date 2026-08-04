export const loadCompanies = (defaultData) => {

    const data = localStorage.getItem("cpms_companies");

    if (data) return JSON.parse(data);

    localStorage.setItem(
        "cpms_companies",
        JSON.stringify(defaultData)
    );

    return defaultData;
};

export const saveCompanies = (companies) => {

    localStorage.setItem(
        "cpms_companies",
        JSON.stringify(companies)
    );

};