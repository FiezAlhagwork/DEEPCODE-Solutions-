"use client";

import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSignUp } from "@clerk/nextjs/legacy";
import { useTranslations } from "next-intl";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Link, useRouter } from "@/i18n/navigation";
import { createCodeSchema, createSignUpDetailsSchema } from "../schemas/Auth";
import {
  authPageHref,
  clerkErrorMessage,
  clerkFieldError,
  preparingHref,
  withTimeout,
} from "../utils/Auth";
import type { AuthViewProps } from "../types/Auth";
import AuthButton from "./AuthButton";
import AuthField from "./AuthField";
import AuthHeading from "./AuthHeading";
import AuthTextField from "./AuthTextField";
import CodeInput from "./CodeInput";
import GoogleButton from "./GoogleButton";
import styles from "./Auth.module.css";

type Step = "details" | "code";

export default function SignUpView({ locale, returnTo }: AuthViewProps) {
  const t = useTranslations("auth.signUp");
  const tCommon = useTranslations("auth.common");
  const { isLoaded, signUp, setActive } = useSignUp();
  const router = useRouter();

  const [step, setStep] = useState<Step>("details");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const detailsSchema = useMemo(() => createSignUpDetailsSchema(tCommon), [tCommon]);
  const detailsForm = useForm({
    resolver: zodResolver(detailsSchema),
    defaultValues: { firstName: "", lastName: "", email: "" },
  });

  const codeSchema = useMemo(() => createCodeSchema(tCommon), [tCommon]);
  const codeForm = useForm({
    resolver: zodResolver(codeSchema),
    defaultValues: { code: "" },
  });

  async function handleGoogle() {
    if (!isLoaded) return;
    try {
      await signUp.authenticateWithRedirect({
        strategy: "oauth_google",
        redirectUrl: `/${locale}/sso-callback`,
        redirectUrlComplete: `/${locale}${preparingHref(returnTo)}`,
      });
    } catch (error) {
      // Without this, a failed redirect (Clerk rejects the attempt for any
      // reason) left the button looking like it did nothing at all.
      toast.error(clerkErrorMessage(error, tCommon("genericError")));
    }
  }

  async function onSubmitDetails(values: {
    firstName: string;
    lastName: string;
    email: string;
  }) {
    if (!isLoaded) return;
    setSubmitting(true);
    try {
      // `signUp.create()` is the call that waits on the Turnstile token, so it
      // is the one that can sit pending forever when the challenge never
      // resolves — the timeout is what turns that into a visible error.
      await withTimeout(
        signUp.create({
          firstName: values.firstName,
          lastName: values.lastName,
          emailAddress: values.email,
        }),
        tCommon("timeoutError"),
      );
      await withTimeout(
        signUp.prepareEmailAddressVerification({ strategy: "email_code" }),
        tCommon("timeoutError"),
      );
      setEmail(values.email);
      setStep("code");
    } catch (error) {
      const fieldError = clerkFieldError(error, "email_address");
      if (fieldError) detailsForm.setError("email", { message: fieldError });
      else toast.error(clerkErrorMessage(error, tCommon("genericError")));
    } finally {
      setSubmitting(false);
    }
  }

  async function onSubmitCode({ code }: { code: string }) {
    if (!isLoaded) return;
    setSubmitting(true);
    try {
      const attempt = await withTimeout(
        signUp.attemptEmailAddressVerification({ code }),
        tCommon("timeoutError"),
      );
      if (attempt.status === "complete") {
        await setActive({ session: attempt.createdSessionId });
        router.push(preparingHref(returnTo));
        return;
      }
      toast.error(tCommon("genericError"));
    } catch (error) {
      const fieldError = clerkFieldError(error, "code");
      if (fieldError) codeForm.setError("code", { message: fieldError });
      else toast.error(clerkErrorMessage(error, tCommon("genericError")));
    } finally {
      setSubmitting(false);
    }
  }

  async function handleResend() {
    if (!isLoaded) return;
    try {
      await withTimeout(
        signUp.prepareEmailAddressVerification({ strategy: "email_code" }),
        tCommon("timeoutError"),
      );
      toast.success(tCommon("codeResent"));
    } catch (error) {
      toast.error(clerkErrorMessage(error, tCommon("genericError")));
    }
  }

  return (
    <>
      <AuthHeading
        title={t("title")}
        subtitle={
          step === "details" ? t("subtitle") : tCommon("codeSentTo", { email })
        }
      />

      {step === "details" ? (
        <form onSubmit={detailsForm.handleSubmit(onSubmitDetails)} noValidate>
          <div className={styles.pair}>
            <AuthTextField
              id="firstName"
              label={tCommon("firstNameLabel")}
              error={detailsForm.formState.errors.firstName?.message}
              autoComplete="given-name"
              autoFocus
              {...detailsForm.register("firstName")}
            />
            <AuthTextField
              id="lastName"
              label={tCommon("lastNameLabel")}
              error={detailsForm.formState.errors.lastName?.message}
              autoComplete="family-name"
              {...detailsForm.register("lastName")}
            />
          </div>
          <AuthTextField
            id="email"
            type="email"
            dir="ltr"
            label={tCommon("emailLabel")}
            error={detailsForm.formState.errors.email?.message}
            autoComplete="email"
            {...detailsForm.register("email")}
          />

          {/* Clerk's smart CAPTCHA auto-manages this widget by its id — it stays
              invisible unless a challenge is actually required. */}
          <div id="clerk-captcha" />

          {/* `loading` covers `!isLoaded` too: until Clerk's SDK has booted,
              every handler here returns early, and a button that silently does
              nothing on click is indistinguishable from a broken one. */}
          <AuthButton loading={submitting || !isLoaded}>
            {tCommon("continueButton")}
          </AuthButton>

          <div className={styles.or}>{tCommon("orDivider")}</div>
          <GoogleButton
            onContinue={handleGoogle}
            disabled={submitting || !isLoaded}
          />
        </form>
      ) : (
        <form onSubmit={codeForm.handleSubmit(onSubmitCode)}>
          <Controller
            control={codeForm.control}
            name="code"
            render={({ field }) => (
              <AuthField
                id="code"
                label={tCommon("codeLabel")}
                error={codeForm.formState.errors.code?.message}
              >
                <CodeInput
                  id="code"
                  value={field.value}
                  onChange={field.onChange}
                  invalid={codeForm.formState.errors.code !== undefined}
                />
              </AuthField>
            )}
          />
          <AuthButton loading={submitting || !isLoaded}>
            {tCommon("verifyButton")}
          </AuthButton>
          <div className={styles.choices}>
            <button
              type="button"
              onClick={handleResend}
              className={styles.link}
            >
              {tCommon("resendCode")}
            </button>
          </div>
        </form>
      )}

      <p className={styles.switch}>
        {t("haveAccount")}{" "}
        <Link href={authPageHref("/sign-in", returnTo)} className={styles.link}>
          {t("signInLink")}
        </Link>
      </p>
    </>
  );
}
