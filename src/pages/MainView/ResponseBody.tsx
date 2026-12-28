import {useTranslation} from "react-i18next";

const ResponseBody = () => {
    const {t} = useTranslation();

    return (
        <div>
            {t("response.tabs.body")}
        </div>
    );
};

export default ResponseBody;