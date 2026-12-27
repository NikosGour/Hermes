import {
    Sidebar as SidebarCN,
    SidebarContent, SidebarFooter, SidebarGroup,
    SidebarHeader,
} from "@/components/ui";


const Sidebar = () => {
    return (
        <SidebarCN>
            <SidebarHeader/>
            <SidebarContent>
                <SidebarGroup/>
                <SidebarGroup/>
            </SidebarContent>
            <SidebarFooter/>
        </SidebarCN>
    );
};

export default Sidebar;