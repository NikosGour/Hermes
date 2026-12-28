import {useTranslation} from "react-i18next";

const RequestAuthorization = () => {
    const {t} = useTranslation();

    return (
        <div>
            {t("request.tabs.auth")}
        </div>
    );
};

export default RequestAuthorization;