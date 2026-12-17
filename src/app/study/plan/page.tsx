import { cookies } from "next/headers";
import { StudyPlanPageContent } from "@/components/pages/StudyPlanPageContent";
import { DEFAULT_USER_ID } from "@/lib/currentUser";
import { PROFILE_COOKIE_NAME } from "@/lib/profile/profileStore";
import { getTopicsWithActivity } from "@/lib/studyMetrics";

export default async function StudyPlanPage() {
  const cookieStore = await cookies();
  const userId = cookieStore.get(PROFILE_COOKIE_NAME)?.value ?? DEFAULT_USER_ID;
  const topicsWithActivity = await getTopicsWithActivity(userId);

  return <StudyPlanPageContent topicsWithActivity={topicsWithActivity} />;
}
