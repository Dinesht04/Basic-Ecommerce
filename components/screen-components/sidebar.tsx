import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from '@/components/ui/sidebar';

export function AppSideBar() {
  return (
    <Sidebar className="">
      <SidebarContent className="bg-blue-400">
        <SidebarGroup id="Category filter (checkboxes or pills)">
          <div>category filter</div>
        </SidebarGroup>
        <SidebarGroup id="Price range slider">price range slider</SidebarGroup>
        <SidebarGroup id="Brand filter">Brand filter</SidebarGroup>
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}
