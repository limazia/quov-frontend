import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { getAuthSubmitErrorMessage } from "../lib/auth-submit-error";

import { postAuthRegister } from "./http/post-auth-register";
import {
  registerFormSchema,
  type RegisterFormValues,
} from "./register-form.schema";

interface UseRegisterFormOptions {
  onSuccess?: () => void;
}

export function useRegisterForm(options: UseRegisterFormOptions = {}) {
  const { onSuccess } = options;
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onTouched",
  });

  const { handleSubmit, formState } = form;

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      await postAuthRegister(values);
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
