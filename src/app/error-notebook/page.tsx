import { cookies } from "next/headers";
import { ErrorNotebookPageContent } from "@/components/pages/ErrorNotebookPageContent";
import { DEFAULT_USER_ID } from "@/lib/currentUser";
import { loadErrorNotebook } from "@/lib/errorNotebookServer";
import { PROFILE_COOKIE_NAME } from "@/lib/profile/profileStore";

export default async function ErrorNotebookPage() {
  const cookieStore = await cookies();
  const userId =
    cookieStore.get(PROFILE_COOKIE_NAME)?.value ?? DEFAULT_USER_ID;
  const data = await loadErrorNotebook(userId);

  return <ErrorNotebookPageContent data={data} />;
}
