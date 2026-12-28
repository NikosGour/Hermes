import {useTranslation} from "react-i18next";

const RequestBody = () => {
    const {t} = useTranslation();

    return (
        <div>
            {t("request.tabs.body")}
        </div>
    );
};

export default RequestBody;