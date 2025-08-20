import { NavLink, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, 
  Calendar, 
  Stethoscope, 
  FileText, 
  User, 
  LogOut,
  Heart,
  Users
} from "lucide-react";
import { useAuth } from "@/App";
import { useNavigate } from "react-router-dom";

const patientMenuItems = [
  { title: "Overview", url: "/patient-dashboard/overview", icon: LayoutDashboard },
  { title: "Find Doctors", url: "/patient-dashboard/doctors", icon: Stethoscope },
  { title: "Appointments", url: "/patient-dashboard/appointments", icon: Calendar },
  { title: "Medical Records", url: "/patient-dashboard/records", icon: FileText },
  { title: "Profile", url: "/patient-dashboard/profile", icon: User },
];

export function PatientSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path;
  const getNavClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? "bg-sidebar-accent text-sidebar-primary font-medium" : "hover:bg-sidebar-accent/50";

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Sidebar className={state === "collapsed" ? "w-14" : "w-64"} collapsible="icon">
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center space-x-2">
          <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
            <Heart className="h-5 w-5 text-primary-foreground" />
          </div>
          {state !== "collapsed" && (
            <div>
              <h2 className="font-semibold text-sidebar-foreground">MedPulse</h2>
              <p className="text-xs text-sidebar-foreground/70">Patient Portal</p>
            </div>
          )}
        </div>
      </div>

      <SidebarContent>
        <SidebarGroup>
          {state !== "collapsed" && (
            <div className="px-4 py-2">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-sidebar-foreground">
                  {user?.name}
                </span>
              </div>
            </div>
          )}

          <SidebarGroupLabel>Dashboard</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {patientMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} className={getNavClass}>
                      <item.icon className="h-4 w-4" />
                      {state !== "collapsed" && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <div className="mt-auto p-4">
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="w-full justify-start"
          >
            <LogOut className="h-4 w-4" />
            {state !== "collapsed" && <span className="ml-2">Logout</span>}
          </Button>
        </div>
      </SidebarContent>
      
      <SidebarTrigger className="m-2" />
    </Sidebar>
  );
}