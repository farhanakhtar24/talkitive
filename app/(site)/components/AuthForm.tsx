"use client";

import axios from "axios";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { BsGithub, BsGoogle } from "react-icons/bs";
import Button from "@/app/components/Button";
import Input from "@/app/components/Inputs/Input";
import { getErrorMessage } from "@/app/libs/getErrorMessage";
import { PASSWORD_MIN_LENGTH } from "@/app/libs/limits";

type Variant = "LOGIN" | "REGISTER";

const SOCIAL_PROVIDERS = [
  { id: "google", label: "Google", icon: BsGoogle },
  { id: "github", label: "GitHub", icon: BsGithub },
];

const AuthForm = () => {
  const [variant, setVariant] = useState<Variant>("LOGIN");
  const [isLoading, setIsLoading] = useState(false);
  const isRegister = variant === "REGISTER";

  const session = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session.status === "authenticated") {
      router.push("/users");
    }
  }, [session.status, router]);

  // NextAuth sends failed OAuth sign-ins back here with an ?error= code
  useEffect(() => {
    const error = new URLSearchParams(window.location.search).get("error");

    if (error) {
      toast.error(
        error === "OAuthAccountNotLinked"
          ? "This email is already registered with a different sign-in method."
          : "Sign in failed. Please try again.",
        { id: "auth-error" },
      );
      // signIn() returns to the current URL, so a leftover ?error= would show
      // this message again after a successful sign-in
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);

  const {
    register,
    handleSubmit,
    clearErrors,
    formState: { errors },
  } = useForm<FieldValues>({
    defaultValues: { name: "", email: "", password: "" },
  });

  const toggleVariant = () => {
    clearErrors();
    setVariant(isRegister ? "LOGIN" : "REGISTER");
  };

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    setIsLoading(true);

    try {
      if (isRegister) await axios.post("/api/register", data);

      const result = await signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect: false,
      });

      if (result?.ok && !result.error) {
        router.push("/users");
        return;
      }

      toast.error("Wrong email or password");
    } catch (error) {
      toast.error(getErrorMessage(error));
    }

    setIsLoading(false);
  };

  const socialAction = async (provider: string) => {
    setIsLoading(true);
    try {
      await signIn(provider, { callbackUrl: "/users" });
    } catch {
      toast.error("Sign in failed. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <>
      <h1 className="font-display text-3xl font-semibold tracking-tight">
        {isRegister ? "Create your account" : "Welcome back"}
      </h1>
      <p className="mt-2 text-[15px] text-muted">
        {isRegister ? "Already have an account?" : "New to Talkitive?"}{" "}
        <button
          type="button"
          onClick={toggleVariant}
          className="font-semibold text-accent hover:underline"
        >
          {isRegister ? "Sign in" : "Create an account"}
        </button>
      </p>

      <div className="mt-8 grid grid-cols-2 gap-3">
        {SOCIAL_PROVIDERS.map(({ id, label, icon: Icon }) => (
          <Button
            key={id}
            variant="secondary"
            disabled={isLoading}
            onClick={() => socialAction(id)}
          >
            <Icon aria-hidden="true" />
            {label}
          </Button>
        ))}
      </div>

      <div className="my-6 flex items-center gap-3 text-sm text-muted">
        <span className="h-px flex-1 bg-line" />
        or with email
        <span className="h-px flex-1 bg-line" />
      </div>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
        {isRegister && (
          <Input
            id="name"
            label="Name"
            autoComplete="name"
            disabled={isLoading}
            register={register}
            errors={errors}
            rules={{ required: "Enter your name", shouldUnregister: true }}
          />
        )}
        <Input
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          disabled={isLoading}
          register={register}
          errors={errors}
          rules={{
            required: "Enter your email",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Enter a valid email address",
            },
          }}
        />
        <Input
          // New rules only apply when the field registers again
          key={variant}
          id="password"
          label="Password"
          type="password"
          autoComplete={isRegister ? "new-password" : "current-password"}
          disabled={isLoading}
          register={register}
          errors={errors}
          rules={{
            required: "Enter your password",
            // Older accounts may have shorter passwords, so only check new ones
            minLength: isRegister
              ? {
                  value: PASSWORD_MIN_LENGTH,
                  message: `Use at least ${PASSWORD_MIN_LENGTH} characters`,
                }
              : undefined,
          }}
        />
        <Button type="submit" fullWidth loading={isLoading} className="!mt-6">
          {isRegister ? "Create account" : "Sign in"}
        </Button>
      </form>
    </>
  );
};

export default AuthForm;
