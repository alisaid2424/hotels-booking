import Image from "next/image";
import FormSearchDestination from "./FormSearchDestination";
import { getUserRecentSearches } from "@/server/db/user";
import { auth } from "@clerk/nextjs/server";
import Motion from "./Motion";

const Hero = async () => {
  const { userId } = await auth();
  const cities = userId ? await getUserRecentSearches(userId) : [];

  return (
    <div className="relative flex items-center justify-center sm:justify-start h-screen text-white padding-x">
      <Image
        src="/heroImage.webp"
        alt="Hero background"
        fill
        priority
        quality={65}
        sizes="(min-width:1200px) 1200px, 100vw"
        className="object-cover"
      />
      <div className="overlay absolute inset-0 w-full h-full bg-black/80" />

      <div className="relative">
        <Motion fade={false} className="text-center sm:text-left">
          <p className="bg-[#49B9FF]/50 px-3.5 py-1 rounded-full w-fit mx-auto sm:mx-0">
            The Ultimate Hotel Experience
          </p>
          <h1 className="font-playfair max-sm:max-w-md text-2xl md:text-5xl xl:text-[56px] md:leading-[56px] font-bold md:font-extrabold my-5 max-w-xl">
            Discover Your Perfect Gateway Destination
          </h1>
          <p className="hidden sm:block text-sm md:text-base max-w-md">
            Unparalleled luxury and comfort await at the world&apos;s most
            exclusive hotels and resorts. Start your journey today.
          </p>
        </Motion>

        <FormSearchDestination cities={cities} />
      </div>
    </div>
  );
};

export default Hero;
