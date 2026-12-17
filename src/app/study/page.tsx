import { cookies } from "next/headers";
import { StudyPageContent } from "@/components/pages/StudyPageContent";
import { DEFAULT_USER_ID } from "@/lib/currentUser";
import { TEMARIO_OFICIAL } from "@/lib/officialTopics";
import { PROFILE_COOKIE_NAME } from "@/lib/profile/profileStore";
import { getTopicsWithActivity } from "@/lib/studyMetrics";

export default async function StudyPage() {
  const cookieStore = await cookies();
  const userId = cookieStore.get(PROFILE_COOKIE_NAME)?.value ?? DEFAULT_USER_ID;
  const topicsWithActivity = await getTopicsWithActivity(userId);

  return <StudyPageContent topics={TEMARIO_OFICIAL} topicsWithActivity={topicsWithActivity} />;
}
