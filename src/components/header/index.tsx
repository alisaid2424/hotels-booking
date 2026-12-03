import { auth } from "@clerk/nextjs/server";
import { UserRole } from "@prisma/client";
import Navigation from "./Navigation";

const Header = async () => {
  const { userId, sessionClaims } = await auth();
  const metadata = sessionClaims?.publicMetadata as
    { role?: string } | undefined;
  const isOwner = metadata?.role === UserRole.HOTELOWNER;

  return <Navigation isSignedIn={Boolean(userId)} isOwner={isOwner} />;
};

export default Header;
