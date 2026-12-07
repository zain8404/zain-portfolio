import { site } from "@/data/site";

export const socials = [
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
  { label: "Facebook", href: site.facebook },
  { label: "Fiverr", href: site.fiverr },
  { label: "PeoplePerHour", href: site.peopleperhour },
].filter((s) => s.href);

export default function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={className}>
      {socials.map((s) => (
        <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer me">{s.label} ↗</a>
      ))}
    </div>
  );
}
