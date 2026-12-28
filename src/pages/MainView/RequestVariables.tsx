import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui";
import {useTranslation} from "react-i18next";
import RequestParams from "@/pages/MainView/RequestParams.tsx";
import RequestBody from "@/pages/MainView/RequestBody.tsx";
import RequestHeaders from "@/pages/MainView/RequestHeaders.tsx";
import RequestAuthorization from "@/pages/MainView/RequestAuthorization.tsx";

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
            <Tabs className="h-full">
                <TabsList>
                    <TabsTrigger value={TabValues.PARAMS}>{t("request.tabs.params")}</TabsTrigger>
                    <TabsTrigger value={TabValues.BODY}>{t("request.tabs.body")}</TabsTrigger>
                    <TabsTrigger value={TabValues.HEADERS}>{t("request.tabs.headers")}</TabsTrigger>
                    <TabsTrigger value={TabValues.AUTH}>{t("request.tabs.auth")}</TabsTrigger>
                </TabsList>
                <TabsContent className="bg-muted rounded-2xl m-1 p-2" value={TabValues.PARAMS}><RequestParams/></TabsContent>
                <TabsContent className="bg-muted rounded-2xl m-1 p-2" value={TabValues.BODY}><RequestBody/></TabsContent>
                <TabsContent className="bg-muted rounded-2xl m-1 p-2" value={TabValues.HEADERS}><RequestHeaders/></TabsContent>
                <TabsContent className="bg-muted rounded-2xl m-1 p-2" value={TabValues.AUTH}><RequestAuthorization/></TabsContent>
            </Tabs>
        </>
    );
};

export default RequestVariables;