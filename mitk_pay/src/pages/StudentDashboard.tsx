import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { ThemeProvider } from "next-themes";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { HomePage } from "@/components/dashboard/HomePage";
import { ProfilePage } from "@/components/dashboard/ProfilePage";
import { SettingsPage } from "@/components/dashboard/SettingsPage";
import { PaymentsHistoryPage } from "@/components/dashboard/PaymentsHistoryPage";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState("home");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate("/auth");
      return;
    }

    setUser(session.user);
    await fetchProfile(session.user.id);
    setLoading(false);
  };

  const fetchProfile = async (userId: string) => {
    const { data: profileData } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    if (profileData) {
      setProfile(profileData);
    }
  };

  const handleProfileUpdate = () => {
    if (user) {
      fetchProfile(user.id);
    }
  };

  if (loading || !profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-muted/20">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage user={user} profile={profile} />;
      case "profile":
        return <ProfilePage user={user} profile={profile} onProfileUpdate={handleProfileUpdate} />;
      case "settings":
        return <SettingsPage />;
      case "payments":
        return <PaymentsHistoryPage user={user} />;
      default:
        return <HomePage user={user} profile={profile} />;
    }
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <DashboardLayout 
        currentPage={currentPage} 
        onPageChange={setCurrentPage}
        user={user}
        profile={profile}
      >
        {renderPage()}
      </DashboardLayout>
    </ThemeProvider>
  );
};

export default StudentDashboard;
