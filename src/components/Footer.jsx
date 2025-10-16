import { RiGithubFill, RiLinkedinFill } from "react-icons/ri";

const socialLinks = [
  {
    name: "GitHub",
    icon: <RiGithubFill />,
    url: "https://github.com/tu-usuario",
  },
  {
    name: "LinkedIn",
    icon: <RiLinkedinFill />,
    url: "https://linkedin.com/in/tu-usuario",
  },
];

function Footer() {
  return (
    <footer className="py-8 text-center text-muted border-t border-border">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex justify-center gap-6 mb-4">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              <span className="sr-only">{link.name}</span>
              <div className="h-6 w-6">{link.icon}</div>
            </a>
          ))}
        </div>
        <p className="text-sm">Desarrollado por MeyCode{"/>"}.</p>
      </div>
    </footer>
  );
}

export default Footer;
