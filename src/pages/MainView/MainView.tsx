import {
    Button,
    Input,
    ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup,
    SidebarProvider,
    SidebarTrigger
} from "@/components/ui";
import Sidebar from "./Sidebar";
import {Flex, FlexCol} from "@/components";
import RequestParams from "@/pages/MainView/RequestParams.tsx";
import RequestOutput from "@/pages/MainView/RequestOutput.tsx";
import {useTranslation} from "react-i18next";

const MainView = () => {
    const {t} = useTranslation()
    return (
        <SidebarProvider defaultOpen={true}>
            <Sidebar/>
            <FlexCol className="w-full">
                <Flex>
                    <SidebarTrigger/>
                    <Input/>
                    <Button onClick={() => console.log("nikos")}>{t("request.send_button")}</Button>
                </Flex>
                <ResizablePanelGroup orientation="vertical">
                    <ResizablePanel><RequestParams/></ResizablePanel>
                    <ResizableHandle/>
                    <ResizablePanel><RequestOutput/></ResizablePanel>
                </ResizablePanelGroup>
            </FlexCol>
        </SidebarProvider>
    );
};

export default MainView;