import {useTranslation} from "react-i18next";

const RequestHeaders = () => {
    const {t} = useTranslation();

    return (
        <div>
            {t("request.tabs.headers")}
        </div>
    );
};

export default RequestHeaders;