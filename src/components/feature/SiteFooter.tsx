import { Link } from "react-router-dom";
import { profile } from "@/mocks/profile";

export default function SiteFooter() {
  return (
    <footer className="w-full bg-primary-900 text-background-100">
      <div className="w-full px-4 md:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr_1fr] gap-10 lg:gap-16">
          <div>
            <p className="font-script text-2xl text-accent-200">thank you for reading</p>
            <h2 className="font-heading text-3xl md:text-4xl leading-tight mt-2">
              {profile.name}
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-background-200">
              Biochemistry student, laboratory teaching assistant, and a firm believer that a
              well-written methods section is a form of kindness.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-background-100/30 text-background-100 hover:bg-accent-500 hover:text-primary-950 hover:border-accent-500 transition-colors"
              >
                <i className="ri-mail-line" />
              </a>
              <a
                href={`tel:${profile.phone.replace(/[^0-9+]/g, "")}`}
                aria-label="Phone"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-background-100/30 text-background-100 hover:bg-accent-500 hover:text-primary-950 hover:border-accent-500 transition-colors"
              >
                <i className="ri-phone-line" />
              </a>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Resume"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-background-100/30 text-background-100 hover:bg-accent-500 hover:text-primary-950 hover:border-accent-500 transition-colors"
              >
                <i className="ri-file-text-line" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-background-300">Sections</p>
            <ul className="mt-5 space-y-3 text-sm text-background-100">
              <li>
                <Link to="/#about" className="hover:text-accent-200 transition-colors">
                  About me
                </Link>
              </li>
              <li>
                <Link to="/#experience" className="hover:text-accent-200 transition-colors">
                  Experience
                </Link>
              </li>
              <li>
                <Link to="/#projects" className="hover:text-accent-200 transition-colors">
                  Lab reports
                </Link>
              </li>
              <li>
                <Link to="/#skills" className="hover:text-accent-200 transition-colors">
                  Skills
                </Link>
              </li>
              <li>
                <Link to="/#resume" className="hover:text-accent-200 transition-colors">
                  Resume
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-background-300">Reach me</p>
            <ul className="mt-5 space-y-3 text-sm text-background-100">
              <li className="leading-relaxed">
                {profile.school}
                <br />
                {profile.location}
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className="hover:text-accent-200 transition-colors break-all">
                  {profile.email}
                </a>
              </li>
              <li>{profile.phone}</li>
              <li className="text-background-300">Open to research and internship opportunities</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-background-100/20 pt-6">
          <p className="text-[11px] tracking-wide text-background-300">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="text-[11px] tracking-wide text-background-300">
            Designed and written in Rexburg, Idaho
          </p>
        </div>
      </div>
    </footer>
  );
}