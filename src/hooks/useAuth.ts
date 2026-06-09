import { QUERY_KEY } from "@/constants/query-key";
import { getMe, login } from "@/services/api/auth";
import { useAuthStore } from "@/store/useAuthStore";
import { ILoginRequest } from "@/types/auth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

export const useLoginMutation = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setAuth = useAuthStore((state) => state.setAuth);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ILoginRequest) => login(data),
    onSuccess: async (response) => {
      const { accessToken } = response.data;

      localStorage.setItem("isLoggedIn", "true");
      setAuth(accessToken, null);

      try {
        const profileResponse = await queryClient.fetchQuery({
          queryKey: [QUERY_KEY.ME],
          queryFn: () => getMe(),
          staleTime: 1000 * 60 * 5,
        });

        const user = profileResponse.data.data;
        setAuth(accessToken, user);
        toast.success("Đăng nhập thành công!");

        // Điều hướng về trang trước đó nếu có, nếu không thì về trang chủ
        const redirectUrl = searchParams.get("redirect") || "/";
        router.push(redirectUrl);
      } catch (error: any) {
        toast.error("Không thể lấy thông tin người dùng");
      }
    },
    onError: (error: any) => {
      const errorMsg = error.message || "Tài khoản hoặc mật khẩu không đúng";
      toast.error(errorMsg);
    },
  });
};

export const useAuth = () => {
  const user = useAuthStore((state) => state.user);
  const accessToken = useAuthStore((state) => state.accessToken);
  const setAuth = useAuthStore((state) => state.setAuth);
  const logoutStore = useAuthStore((state) => state.logout);

  const isAuthenticated = !!accessToken;
  const isAdmin = user?.role === "ADMIN";

  return {
    user,
    accessToken,
    isAuthenticated,
    isAdmin,
    setAuth,
    logout: logoutStore,
  };
};
