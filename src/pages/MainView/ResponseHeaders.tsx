import {useTranslation} from "react-i18next";

const ResponseHeaders = () => {
    const {t} = useTranslation();

    return (
        <div>
            {t("response.tabs.headers")}
        </div>
    );
};

export default ResponseHeaders;