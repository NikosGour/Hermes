import {useTranslation} from "react-i18next";

const RequestParams = () => {
    const {t} = useTranslation();
    return (
        <div>
            {t("request.tabs.params")}
        </div>
    );
};

export default RequestParams;