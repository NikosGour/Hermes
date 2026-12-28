import {useTranslation} from "react-i18next";

const ResponseCookies = () => {
    const {t} = useTranslation();

    return (
        <div>
            {t("response.tabs.cookies")}
        </div>
    );
};

export default ResponseCookies;