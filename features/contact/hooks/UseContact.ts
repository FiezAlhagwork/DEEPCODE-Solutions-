import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { ApiError } from "@/lib/Api";
import { contactKeys } from "../QueryKeys";
import {
  createContactMessage,
  deleteContactMessage,
  getContactMessages,
  updateContactStatus,
} from "../services/Contact";
import type { ContactQueryParams, CreateContactPayload } from "../types/Contact";

/** Same test the order form uses: the backend prefixes the failed field. */
export const isContactPhoneRejection = (error: unknown): boolean =>
  error instanceof ApiError &&
  error.code === "VALIDATION_ERROR" &&
  error.message.startsWith("phone:");

/**
 * Which message under `contact.form` says why a send failed.
 *
 * `429` (5 an hour per IP) is matched on the status, not a code: the limiter
 * answers with express-rate-limit's plain-text default, so the `ApiError`
 * arrives with no `code`.
 */
export const contactErrorKey = (error: unknown) => {
  if (error instanceof ApiError && error.status === 429)
    return "errors.rateLimited";
  if (isContactPhoneRejection(error)) return "phoneInvalid";
  return "errors.genericError";
};

/**
 * The public form's send. It shows no toast, for success or failure: the form
 * says both itself, right above the keyboard the visitor has just pressed.
 */
export const useCreateContactMessage = () =>
  useMutation({
    mutationFn: (payload: CreateContactPayload) =>
      createContactMessage(payload),
  });

export const useContactMessages = (params?: ContactQueryParams) =>
  useQuery({
    queryKey: contactKeys.list(params),
    queryFn: () => getContactMessages(params),
  });

const PENDING_PARAMS: ContactQueryParams = {
  page: 1,
  limit: 1,
  status: "pending",
};

/**
 * How many messages are still waiting on the team — the sidebar badge and the
 * dashboard tile share it, and one request between them. It polls, like the
 * requests count, because a message arrives from a visitor rather than from
 * anything the admin does.
 */
export const usePendingContactCount = () =>
  useQuery({
    queryKey: contactKeys.list(PENDING_PARAMS),
    queryFn: () => getContactMessages(PENDING_PARAMS),
    select: (page) => page.pagination.total,
    refetchInterval: 60_000,
  });

/** The failure handling both row actions share. */
const useMessageActionError = () => {
  const queryClient = useQueryClient();
  const t = useTranslations("admin.messages.messages");

  return (error: unknown) => {
    if (!(error instanceof ApiError)) {
      toast.error(t("genericError"));
    } else if (error.status === 404) {
      // Gone since the list was fetched — refresh so the row goes too.
      queryClient.invalidateQueries({ queryKey: contactKeys.all });
      toast.error(t("notFound"));
    } else {
      toast.error(error.message || t("genericError"));
    }
  };
};

/**
 * Takes the id alone so `useConfirmedAction` can drive its dialog. Refreshing
 * `contactKeys.all` updates the table, the badge and the tile together.
 */
export const useMarkMessageContacted = () => {
  const queryClient = useQueryClient();
  const t = useTranslations("admin.messages.messages");
  const onError = useMessageActionError();

  return useMutation({
    mutationFn: (id: string) => updateContactStatus(id, "contacted"),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: contactKeys.all });
      toast.success(t("contacted"));
    },
    onError,
  });
};

/** Permanent, whatever the message's status: the API keeps no copy. */
export const useDeleteContactMessage = () => {
  const queryClient = useQueryClient();
  const t = useTranslations("admin.messages.messages");
  const onError = useMessageActionError();

  return useMutation({
    mutationFn: deleteContactMessage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: contactKeys.all });
      toast.success(t("deleted"));
    },
    onError,
  });
};
