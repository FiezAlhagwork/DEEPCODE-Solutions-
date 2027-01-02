"use client";

import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSignIn } from "@clerk/nextjs/legacy";
import { useTranslations } from "next-intl";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Link, useRouter } from "@/i18n/navigation";
import { createCodeSchema, createSignInEmailSchema } from "../schemas/Auth";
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

type Step = "identifier" | "code";

export default function SignInView({ locale, returnTo }: AuthViewProps) {
  const t = useTranslations("auth.signIn");
  const tCommon = useTranslations("auth.common");
  const { isLoaded, signIn, setActive } = useSignIn();
  const router = useRouter();

  const [step, setStep] = useState<Step>("identifier");
  const [email, setEmail] = useState("");
  const [emailAddressId, setEmailAddressId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const emailSchema = useMemo(() => createSignInEmailSchema(tCommon), [tCommon]);
  const emailForm = useForm({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: "" },
  });

  const codeSchema = useMemo(() => createCodeSchema(tCommon), [tCommon]);
  const codeForm = useForm({
    resolver: zodResolver(codeSchema),
    defaultValues: { code: "" },
  });

  async function handleGoogle() {
    if (!isLoaded) return;
    try {
      await signIn.authenticateWithRedirect({
        strategy: "oauth_google",
        redirectUrl: `/${locale}/sso-callback`,
        // Through `/preparing`: Google can create a brand-new account from
        // the sign-in page too, and an existing one passes straight through.
        redirectUrlComplete: `/${locale}${preparingHref(returnTo)}`,
      });
    } catch (error) {
      // Without this, a failed redirect (Clerk rejects the attempt for any
      // reason) left the button looking like it did nothing at all.
      toast.error(clerkErrorMessage(error, tCommon("genericError")));
    }
  }

  async function onSubmitEmail({ email: identifier }: { email: string }) {
    if (!isLoaded) return;
    setSubmitting(true);
    try {
      const attempt = await withTimeout(
        signIn.create({ identifier }),
        tCommon("timeoutError"),
      );
      const emailFactor = attempt.supportedFirstFactors?.find(
        (factor) => factor.strategy === "email_code",
      ) as { strategy: "email_code"; emailAddressId: string } | undefined;

      if (!emailFactor) {
        toast.error(tCommon("genericError"));
        return;
      }

      await withTimeout(
        signIn.prepareFirstFactor({
          strategy: "email_code",
          emailAddressId: emailFactor.emailAddressId,
        }),
        tCommon("timeoutError"),
      );
      setEmail(identifier);
      setEmailAddressId(emailFactor.emailAddressId);
      setStep("code");
    } catch (error) {
      const fieldError = clerkFieldError(error, "identifier");
      if (fieldError) emailForm.setError("email", { message: fieldError });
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
        signIn.attemptFirstFactor({ strategy: "email_code", code }),
        tCommon("timeoutError"),
      );
      if (attempt.status === "complete") {
        await setActive({ session: attempt.createdSessionId });
        router.push(returnTo ?? "/admin");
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
    if (!isLoaded || !emailAddressId) return;
    try {
      await withTimeout(
        signIn.prepareFirstFactor({ strategy: "email_code", emailAddressId }),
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
          step === "identifier" ? t("subtitle") : tCommon("codeSentTo", { email })
        }
      />

      {step === "identifier" ? (
        <form onSubmit={emailForm.handleSubmit(onSubmitEmail)} noValidate>
          <AuthTextField
            id="email"
            type="email"
            dir="ltr"
            label={tCommon("emailLabel")}
            error={emailForm.formState.errors.email?.message}
            autoComplete="email"
            autoFocus
            {...emailForm.register("email")}
          />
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
              onClick={() => setStep("identifier")}
              className={styles.link}
            >
              {t("changeEmail")}
            </button>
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
        {t("noAccount")}{" "}
        <Link href={authPageHref("/sign-up", returnTo)} className={styles.link}>
          {t("signUpLink")}
        </Link>
      </p>
    </>
  );
}
