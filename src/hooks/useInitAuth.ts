import { useEffect } from "react";
import api from "@/lib/api";
import { useAuthStore } from "@/stores/authStore";

export default function useInitAuth() {
  const setAuth = useAuthStore((s) => s.setAuth);

  useEffect(() => {
    const init = async () => {
      try {
        const res = await api.post("/auth/refresh");
        // console.log("Auth refreshed:", res.data);
        setAuth(res.data);
      } catch {
        // not logged in
      }
    };

    init();
  }, []);
}