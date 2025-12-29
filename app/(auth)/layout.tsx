import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/sidebar/app-sidebar";
import { Separator } from "@/components/ui/separator";
import { ModeToggle } from "@/components/theme-toggle";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider >
      <AppSidebar variant="sidebar" />
      <SidebarInset>
        <div className="flex items-center gap-2 px-4" >
          <SidebarTrigger className="-ml-1" />
          <ModeToggle />
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-10"
          />
          <h1 className="text-2xl font-bold">Dashboard</h1>
        </div>
        <main className="p-4 w-full">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
