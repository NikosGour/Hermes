import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui";
import {useTranslation} from "react-i18next";

enum TabValues {
    AUTH = "auth",
    BODY = "body",
    HEADERS = "headers",
    PARAMS = "params",
}

const RequestVariables = () => {
    const {t} = useTranslation();
    return (
        <>
            <Tabs>
                <TabsList>
                    <TabsTrigger value={TabValues.PARAMS}>{t("request.tabs.params")}</TabsTrigger>
                    <TabsTrigger value={TabValues.BODY}>{t("request.tabs.body")}</TabsTrigger>
                    <TabsTrigger value={TabValues.HEADERS}>{t("request.tabs.headers")}</TabsTrigger>
                    <TabsTrigger value={TabValues.AUTH}>{t("request.tabs.auth")}</TabsTrigger>
                </TabsList>
                <TabsContent value={TabValues.PARAMS}>{t("request.tabs.params")}</TabsContent>
                <TabsContent value={TabValues.BODY}>{t("request.tabs.body")}</TabsContent>
                <TabsContent value={TabValues.HEADERS}>{t("request.tabs.headers")}</TabsContent>
                <TabsContent value={TabValues.AUTH}>{t("request.tabs.auth")}</TabsContent>
            </Tabs>
        </>
    );
};

export default RequestVariables;