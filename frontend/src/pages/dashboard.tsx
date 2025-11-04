import { useQuery, useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { authApi } from "@/api/auth";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";

function Dashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const {
    data: profile,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["profile"],
    queryFn: authApi.getProfile,
  });

  const logoutMutation = useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => {
      logout();
      navigate("/login");
    },
  });

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  if (isLoading) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center p-6">
        <div className="text-center">Loading...</div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center p-6">
        <div className="text-center text-red-600">
          Error loading profile. Please try again.
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center p-6">
      <div className="w-full max-w-md rounded-xl border p-6 bg-white shadow-lg">
        <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">Email:</p>
          <p className="font-medium">{profile?.email}</p>
          <p className="text-sm text-muted-foreground mt-4">
            Account Created:
          </p>
          <p className="font-medium">
            {new Date(profile?.createdAt).toLocaleDateString()}
          </p>
        </div>
        <Button
          onClick={handleLogout}
          className="w-full mt-6 text-black"
          variant="destructive"
          disabled={logoutMutation.isPending}
        >
          {logoutMutation.isPending ? "Logging out..." : "Logout"}
        </Button>
      </div>
    </main>
  );
}

export default Dashboard;
