'use client';
import React from "react";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Box, TextField, Button, Typography, Paper } from "@mui/material";
import { signInWithCredentials } from "@/actions/sign-in";
import { signInSchema } from "@/shema/zod"

type LoginFormData = z.infer<typeof signInSchema>

const LoginForm = () => {
    const [error, setError] = useState<string | null>(null)
    const [isPending, startTransition] = useTransition()

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            email: "",
            password: "",
        }
    })



    const onSubmit = (data: LoginFormData, e:any) => {
        startTransition(async () => {
            try {
                e.preventDefault();
                const { email, password } = data
                await signInWithCredentials(email, password)
                // not best solutuion
                window.location.reload();
            } catch {
                  setError("Failed to login. Please try again.")
            }
        })
    }


    return (
        <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
            {error && <Typography color="error" variant="body2">{error}</Typography>}
            <TextField
                label="Email"
                {...register("email")}
                error={!!errors.email}
                helperText={errors.email?.message}
                fullWidth

                slotProps={{ htmlInput: { "data-testid": "auth-email-input" } }}
            />
            <TextField
                label='Password'
                type="password"
                {...register("password")}
                error={!!errors.password}
                helperText={errors.password?.message}
                fullWidth

                slotProps={{ htmlInput: { "data-testid": "auth-password-input" } }}
            />
            <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                data-testid="auth-submit-btn"
                loading={isPending}
            >
                {"Register"}
            </Button>
      </Box>
    );

}

export default LoginForm;