import { useMutation } from "@tanstack/react-query";
import { logoutAllApi } from "../auth.service";

export const useLogoutMutation = () =>
  useMutation({
    mutationFn: logoutAllApi,
  });
