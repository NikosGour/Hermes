import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui";
import {useTranslation} from "react-i18next";
import ResponseBody from "@/pages/MainView/ResponseBody.tsx";
import ResponseHeaders from "@/pages/MainView/ResponseHeaders.tsx";
import ResponseCookies from "@/pages/MainView/ResponseCookies.tsx";

enum TabValues {
    BODY = "body",
    HEADERS = "headers",
    COOKIES = "cookies",
}

const RequestOutput = () => {
    const {t} = useTranslation();

    return (
        <Tabs className="h-full">
            <TabsList className="mt-2">
                <TabsTrigger value={TabValues.BODY}>{t("request.tabs.body")}</TabsTrigger>
                <TabsTrigger value={TabValues.HEADERS}>{t("request.tabs.headers")}</TabsTrigger>
                <TabsTrigger value={TabValues.COOKIES}>{t("request.tabs.params")}</TabsTrigger>
            </TabsList>
            <TabsContent className="bg-muted rounded-2xl m-1 p-2" value={TabValues.BODY}><ResponseBody/></TabsContent>
            <TabsContent className="bg-muted rounded-2xl m-1 p-2"
                         value={TabValues.HEADERS}><ResponseHeaders/></TabsContent>
            <TabsContent className="bg-muted rounded-2xl m-1 p-2"
                         value={TabValues.COOKIES}><ResponseCookies/></TabsContent>
        </Tabs>
    );
};

export default RequestOutput;