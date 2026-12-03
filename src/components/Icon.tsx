import { Github, Linkedin, Link2, Mail, type LucideProps } from 'lucide-react';

const icons = { github: Github, linkedin: Linkedin, mail: Mail, email: Mail };

/** Maps the `icon` name in the socials JSON to an icon; unknown names get a generic link icon. */
export function SocialIcon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = icons[name.toLowerCase() as keyof typeof icons] ?? Link2;
  return <Cmp aria-hidden="true" {...props} />;
}
