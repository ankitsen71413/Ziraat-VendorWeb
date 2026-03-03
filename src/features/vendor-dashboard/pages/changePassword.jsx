import React, { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  CircularProgress,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useChangePassword } from "@/hooks/useChangePassword";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const ChangePassword = () => {
  const { mutate, isPending } = useChangePassword();

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm();

  const newPassword = watch("newPassword");

  const onSubmit = (data) => {
    mutate(data, {
      onSuccess: (res) => {
        toast.success(res?.message || "Password changed successfully");
        reset();
      },
      onError: (err) => {
        toast.error(
          err?.response?.data?.message || "Something went wrong"
        );
      },
    });
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "var(--color-black-hover)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        px: 2,
        fontFamily: "Poppins, system-ui, Avenir, Helvetica, Arial, sans-serif",
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 420,
          borderRadius: 4,
          boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Typography
            variant="h5"
            sx={{
              textAlign: "center",
              fontWeight: 600,
              color: "var(--color-black)",
              mb: 4,
            }}
          >
            Change Password
          </Typography>

          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Current Password */}
            <TextField
              label="Current Password"
              type={showCurrent ? "text" : "password"}
              fullWidth
              margin="normal"
              {...register("currentPassword", {
                required: "Current password is required",
              })}
              error={!!errors.currentPassword}
              helperText={errors.currentPassword?.message}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowCurrent(!showCurrent)}
                      edge="end"
                    >
                      {showCurrent ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {/* New Password */}
            <TextField
              label="New Password"
              type={showNew ? "text" : "password"}
              fullWidth
              margin="normal"
              {...register("newPassword", {
                required: "New password is required",
                minLength: {
                  value: 6,
                  message: "Minimum 6 characters required",
                },
              })}
              error={!!errors.newPassword}
              helperText={errors.newPassword?.message}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowNew(!showNew)}
                      edge="end"
                    >
                      {showNew ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {/* Confirm Password */}
            <TextField
              label="Confirm Password"
              type={showConfirm ? "text" : "password"}
              fullWidth
              margin="normal"
              {...register("confirmPassword", {
                required: "Confirm password is required",
                validate: (value) =>
                  value === newPassword || "Passwords do not match",
              })}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword?.message}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowConfirm(!showConfirm)}
                      edge="end"
                    >
                      {showConfirm ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              fullWidth
              size="large"
              disabled={isPending}
              sx={{
                mt: 3,
                py: 1.5,
                borderRadius: 3,
                backgroundColor: "var(--color-primary)",
                fontWeight: 600,
                textTransform: "none",
                "&:hover": {
                  backgroundColor: "var(--color-primary-hover)",
                },
              }}
            >
              {isPending ? (
                <CircularProgress size={22} sx={{ color: "#fff" }} />
              ) : (
                "Update Password"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ChangePassword;