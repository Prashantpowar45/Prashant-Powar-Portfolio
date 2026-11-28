import Link from "next/link";
import type { IconType } from "react-icons";
import { RiGithubLine, RiLinkedinLine, RiMailLine, RiCodeLine } from "react-icons/ri";

export const socialData: { name: string; link: string; Icon: IconType }[] = [{name:"Github",link:"https://github.com/Prashantpowar45",Icon:RiGithubLine},{name:"LinkedIn",link:"https://www.linkedin.com/in/prashant-powar-1108a7257/",Icon:RiLinkedinLine},{name:"LeetCode",link:"https://leetcode.com/u/prashant67/",Icon:RiCodeLine},{name:"Email",link:"mailto:powarprashant68@gmail.com",Icon:RiMailLine}];

const Socials = () => {
  return (
    <div className="flex items-center gap-x-5 text-lg">
      {socialData.map((social, i) => (
        <Link
          key={i}
          title={social.name}
          href={social.link}
          target="_blank"
          rel="noreferrer noopener"
          className={`${
            social.name === "Github"
              ? "bg-accent rounded-full p-1.25 hover:text-white"
              : "hover:text-accent"
          } transition-all duration-300`}
        >
          <social.Icon aria-hidden />
          <span className="sr-only">{social.name}</span>
        </Link>
      ))}
    </div>
  );
};

export default Socials;
