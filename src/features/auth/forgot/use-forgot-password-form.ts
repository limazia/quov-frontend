import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { getAuthSubmitErrorMessage } from "../lib/auth-submit-error";

import { postAuthForgotPassword } from "./http/post-auth-forgot-password";
import {
  forgotPasswordFormSchema,
  type ForgotPasswordFormValues,
} from "./forgot-password-form.schema";

export function useForgotPasswordForm() {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");

  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordFormSchema),
    defaultValues: { email: "" },
    mode: "onTouched",
  });

  const { handleSubmit, formState } = form;

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      await postAuthForgotPassword(values);
      setSubmittedEmail(values.email);
      setSent(true);
    } catch (error) {
      setSubmitError(getAuthSubmitErrorMessage(error));
    }
  });

  return {
    form,
    onSubmit,
    submitError,
    sent,
    submittedEmail,
    isSubmitting: formState.isSubmitting,
    isDirty: formState.isDirty,
    isValid: formState.isValid,
  };
}
