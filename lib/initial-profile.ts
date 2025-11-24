import { auth, currentUser } from "@clerk/nextjs/server";
import { db } from "@/lib/db";

export const initialProfile = async () => {
  const { isAuthenticated, redirectToSignIn, userId } = await auth();

  if (!isAuthenticated) return redirectToSignIn();

  const profile = await db.profile.findUnique({
    where: {
      userId: userId,
    },
  });

  if (profile) {
    return profile;
  }

  const user = await currentUser();

  const newProfile = await db.profile.create({
    data: {
      userId: userId,
      name: `${user?.firstName} ${user?.lastActiveAt}`,
      imageUrl: user?.imageUrl || "",
      email: user?.emailAddresses[0].emailAddress || "",
    },
  });

  return newProfile;
};
