import {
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

const MainView = () => {
    return (
        <SidebarProvider defaultOpen={true}>
            <Sidebar/>
            <FlexCol className="w-full">
                <Flex>
                    <SidebarTrigger/>
                    <Input/>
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