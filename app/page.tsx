import { Download, Mail, MessageCircle, Phone } from 'lucide-react';
import { supabase, isSupabaseConfigured, STORAGE_BUCKET, type Project } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

const NAV = [
  ['Home', 'top'], ['About', 'about'], ['Qualifications', 'qualifications'], ['Skills', 'skills'],
  ['Certifications', 'certifications'], ['Projects', 'projects'], ['Experience', 'experience'], ['Contact', 'contact'],
] as const;

const SUPA = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
const RESUME_URL = SUPA ? `${SUPA}/storage/v1/object/public/${STORAGE_BUCKET}/resume.pdf` : '#';

export default async function Home() {
  let projects: Project[] = [];
  if (isSupabaseConfigured) {
    const { data } = await supabase
      .from('projects')
      .select('*')
      .eq('published', true)
      .order('sort_order');
    projects = (data ?? []) as Project[];
  }

  return (
    <>
      <header className="glass sticky top-3 z-50 mx-auto mt-3 flex h-16 w-[min(100%-2.5rem,72rem)] items-center justify-between px-5">
        <a href="#top" className="text-2xl font-black text-accent">MAH</a>
        <nav className="hidden gap-6 text-sm text-zinc-300 xl:flex">
          {NAV.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="hover:text-accent">{label}</a>
          ))}
        </nav>
        <a href={RESUME_URL} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent2 px-4 py-2 text-sm font-bold text-black" download>
          <Download size={16} aria-hidden /> Resume
        </a>
      </header>

      <main className="mx-auto w-[min(100%-2.5rem,72rem)]">
        <section id="top" className="grid items-center gap-10 py-16 md:grid-cols-2">
          <div>
            <p className="text-lg text-zinc-400">Hi, I am</p>
            <h1 className="mt-2 text-4xl font-black leading-tight xl:text-6xl">Muhammed Anas Hakkeem</h1>
            <p className="mt-3 text-2xl font-black text-accent xl:text-3xl">Diploma Holder in Electrical and Electronics Engineering</p>
            <p className="mt-2 text-zinc-400">Full Stack Python Developer &middot; Palakkad, Kerala, India</p>
            <p className="mt-6 max-w-xl text-zinc-300">
              Motivated and detail-oriented engineering student with interests in electrical systems, electronics, technical maintenance, HVAC systems and software development. Passionate about learning new technologies and applying engineering knowledge to practical problems.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="rounded-xl bg-accent px-6 py-3 font-bold text-black hover:bg-accent2">Hire Me</a>
              <a href={RESUME_URL} download className="glass px-6 py-3 font-bold hover:border-accent">Download CV</a>
            </div>
          </div>
          <img src="/hero.jpg" alt="Portrait of Muhammed Anas Hakkeem" className="glass order-first mx-auto aspect-[4/5] w-full max-w-md object-cover object-[center_25%] md:order-last" />
        </section>

        <section id="about" className="grid items-center gap-10 py-16 md:grid-cols-2">
          <img src="/about.jpg" alt="Muhammed Anas Hakkeem, casual portrait" className="glass aspect-[4/5] w-full max-w-md object-cover md:order-first" />
          <div>
            <h2 className="text-3xl font-black">About me</h2>
            <p className="mt-4 text-zinc-300">Alongside my diploma, I have hands-on exposure to audio amplifier assembly and repair, basic electronic board repair, electrical wiring, and basic air conditioner fitting and servicing. I also hold a Full Stack Python Developer qualification and I am working to combine engineering knowledge with modern software.</p>
            <p className="mt-4 text-zinc-400">Languages: Malayalam &middot; English &middot; Tamil</p>
          </div>
        </section>

        <section id="qualifications" className="py-16">
          <h2 className="text-3xl font-black">Qualifications</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="glass p-6"><h3 className="font-bold">Diploma in Electrical and Electronics Engineering</h3><p className="mt-2 text-accent">2026 &middot; 75%</p><p className="mt-2 text-sm text-zinc-400">St. Mary&apos;s Polytechnic College, Palakkad, Valliyode</p></div>
            <div className="glass p-6"><h3 className="font-bold">Class 12</h3><p className="mt-2 text-accent">2024 &middot; 60%</p><p className="mt-2 text-sm text-zinc-400">Gopal Memorial Vocational Higher Secondary School</p></div>
            <div className="glass p-6"><h3 className="font-bold">Class 10</h3><p className="mt-2 text-accent">2022 &middot; 70%</p><p className="mt-2 text-sm text-zinc-400">B.E.M</p></div>
          </div>
        </section>

        <section id="skills" className="py-16">
          <h2 className="text-3xl font-black">Technical skills</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              ['Electronics', ['Audio amplifier assembling and repairing', 'Basic electronic board repairing']],
              ['Electrical', ['Electrical wiring']],
              ['HVAC', ['Basic air conditioner fitting and servicing']],
              ['Software', ['AutoCAD Electrical', 'MATLAB', 'Full Stack Python Development']],
            ].map(([group, items]) => (
              <div key={group as string} className="glass p-6">
                <h3 className="font-bold text-accent">{group as string}</h3>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-300">
                  {(items as string[]).map((i) => <li key={i}>{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="certifications" className="py-16">
          <h2 className="text-3xl font-black">Certifications</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="glass p-6">NSQF Level 4: Field Technician, Air Conditioner</div>
            <div className="glass p-6">Full Stack Python Developer</div>
          </div>
        </section>

        <section id="projects" className="py-16">
          <h2 className="text-3xl font-black">Projects</h2>
          {projects.length === 0 ? (
            <p className="mt-6 text-zinc-400">Projects will appear here once they are published.</p>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((p) => (
                <article key={p.id} className="glass flex flex-col overflow-hidden transition hover:-translate-y-1 hover:border-accent/50">
                  {p.image_url && <img src={p.image_url} alt={p.title} className="aspect-video w-full object-cover" />}
                  <div className="flex flex-1 flex-col gap-3 p-6">
                    {p.category && <span className="text-xs font-bold uppercase tracking-wider text-accent">{p.category}</span>}
                    <h3 className="text-xl font-bold">{p.title}</h3>
                    <p className="text-sm text-zinc-300">{p.description}</p>
                    {p.technologies.length > 0 && (
                      <ul className="flex flex-wrap gap-2">
                        {p.technologies.map((t) => (
                          <li key={t} className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs">{t}</li>
                        ))}
                      </ul>
                    )}
                    {p.contribution && <p className="text-sm text-zinc-400"><span className="font-semibold text-zinc-200">My contribution: </span>{p.contribution}</p>}
                    {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-auto text-sm font-bold text-accent">View project</a>}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section id="experience" className="py-16">
          <h2 className="text-3xl font-black">Internship and training</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="glass p-6"><h3 className="font-bold">Amphix: Data and Communication Wiring</h3><p className="mt-2 text-sm text-zinc-400">Internship &middot; 12 May 2025 to 31 May 2025</p></div>
            <div className="glass p-6"><h3 className="font-bold">Jamal Sales &amp; Co-operation: Sales Training</h3><p className="mt-2 text-sm text-zinc-400">Training &middot; 3 months</p></div>
          </div>
        </section>

        <section id="contact" className="py-16 text-center">
          <h2 className="text-3xl font-black">Let&apos;s connect</h2>
          <p className="mx-auto mt-3 max-w-xl text-zinc-400">Interested in professional opportunities, technical projects, or collaboration? Feel free to get in touch.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-6">
            {[
              { href: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP}`, icon: MessageCircle, label: 'WhatsApp' },
              { href: `mailto:${process.env.NEXT_PUBLIC_EMAIL}`, icon: Mail, label: 'Email' },
              { href: `tel:${process.env.NEXT_PUBLIC_PHONE}`, icon: Phone, label: 'Call' },
              { href: RESUME_URL, icon: Download, label: 'Resume' },
            ].map(({ href, icon: Icon, label }) => (
              <a key={label} href={href} aria-label={label} title={label} className="glass grid h-16 w-16 place-items-center text-accent transition hover:-translate-y-1 hover:bg-accent hover:text-black">
                <Icon size={24} aria-hidden />
              </a>
            ))}
          </div>
          <p className="mt-6 text-sm text-zinc-500">Palakkad, Kerala, India</p>
        </section>
      </main>

      <footer className="mx-auto mt-10 w-[min(100%-2.5rem,72rem)] border-t border-white/10 py-8 text-sm text-zinc-500">
        <p>&copy; {new Date().getFullYear()} Muhammed Anas Hakkeem. All rights reserved.</p>
      </footer>
    </>
  );
}
