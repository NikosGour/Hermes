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
import RequestVariables from "@/pages/MainView/RequestVariables.tsx";
import RequestOutput from "@/pages/MainView/RequestOutput.tsx";
import {useTranslation} from "react-i18next";

const MainView = () => {
    const {t} = useTranslation()
    return (
        <SidebarProvider defaultOpen={true}>
            <Sidebar/>
            <FlexCol className="w-full gap-2">
                <Flex className="justify-between items-center gap-2 px-2 py-1 w-full">
                    <SidebarTrigger className="size-auto"/>
                    <Input/>
                    <Button onClick={() => console.log("nikos")}>{t("request.send_button")}</Button>
                </Flex>
                <ResizablePanelGroup orientation="vertical">
                    <ResizablePanel className="ps-1"><RequestVariables/></ResizablePanel>
                    <ResizableHandle/>
                    <ResizablePanel className="ps-1"><RequestOutput/></ResizablePanel>
                </ResizablePanelGroup>
            </FlexCol>
        </SidebarProvider>
    );
};

export default MainView;