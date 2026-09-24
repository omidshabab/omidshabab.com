"use client";

import { Button } from "@/components/button";
import RegistrationForm from "@/components/registration-form";
import { routes } from "@/config/routes";
import { GITHUB_REPO_URL } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Header = ({ webhookUrl }: { webhookUrl?: string }) => {
  const pathname = usePathname();
  const isCreatorStudio = pathname?.includes("creator-studio");

  return (
    <div className="sticky top-0 backdrop-blur-xl flex gap-x-2.5 bg-primary/[1%] border-b border-primary/10 px-5 pt-5 select-none z-50">
      <Link
        href={routes.default}
        className="flex items-center gap-x-2.5 pb-2.5 cursor-pointer"
      >
        <div className="p-0.5 border border-primary/15 rounded-full">
          <Image
            src="/profile-image.png"
            alt="profile"
            loading="lazy"
            width={50}
            height={50}
            className="aspect-square rounded-full"
          />
        </div>

        <div className="text-xl leading-2">
          Omid Shabab
          <span className="text-sm">
            &nbsp;—/ Founder & CEO of Dastyare Social
          </span>
        </div>
      </Link>

      <div className="pb-2.5"></div>

      <div className="flex-1" />

      <div className="hidden min-[450px]:flex items-center pb-2.5">
        {isCreatorStudio ? (
          <Button asChild variant="secondary">
            <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">
              View on GitHub — Now
            </a>
          </Button>
        ) : (
          <RegistrationForm
            primary_cta="Follow Build — Now"
            cta_location="header"
            webhookUrl={webhookUrl}
            source="website"
            triggerVariant="secondary"
            dialog_title={
              <>
                Never Miss a <span className="text-primary">Build Report —</span>
              </>
            }
            dialog_description="— drop your details and get the weekly build-in-public report — no spam — just real numbers and real mistakes"
            submit_label="Follow Build — Now"
          />
        )}
      </div>
    </div>
  );
};

export default Header;
