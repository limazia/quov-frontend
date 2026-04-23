import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { getAuthSubmitErrorMessage } from "../lib/auth-submit-error";

import { postAuthLogin } from "./http/post-auth-login";
import { loginFormSchema, type LoginFormValues } from "./login-form.schema";

interface UseLoginFormOptions {
  onSuccess?: () => void;
}

export function useLoginForm(options: UseLoginFormOptions = {}) {
  const { onSuccess } = options;
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "you@quov.app",
      password: "",
    },
    mode: "onTouched",
  });

  const { handleSubmit, formState } = form;

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      await postAuthLogin(values);
      onSuccess?.();
    } catch (error) {
      setSubmitError(getAuthSubmitErrorMessage(error));
    }
  });

  return {
    form,
    onSubmit,
    submitError,
    isSubmitting: formState.isSubmitting,
    isDirty: formState.isDirty,
    isValid: formState.isValid,
  };
}
