'use client';
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Box, TextField, Button, Typography } from "@mui/material";
import { registerUser } from "@/actions/register";
import { signInSchema } from "@/shema/zod"

type RegisterFormData = z.infer<typeof signInSchema>

const RegistarionForm = () => {
    const [error, setError] = useState<string | null>(null)
    const [isPending, startTransition] = useTransition()

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<RegisterFormData>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            email: "",
            password: "",
        }
    })

    const onSubmit = (data: RegisterFormData) => {
        startTransition(async () => {
            try {
                await registerUser(data)
                alert('user зареганий')
                resetForm()
            } catch {
                setError("Failed to register. Please try again.")
            }
        })
    }

    const resetForm = () => {
        reset({
            email: "",
            password: undefined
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
                label="Password"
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
                loading={isPending}
                data-testid="auth-submit-btn"
            >
                Register
            </Button>
        </Box>
    );
}

export default RegistarionForm;
