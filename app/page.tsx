import Link from "next/link";
import Script from "next/script";
import { ArrowRight, BookOpen, Code2, PenLine, PlayCircle } from "lucide-react";
import { ArticleCard } from "@/components/content-cards";
import { DailyQuestionCard } from "@/components/daily-question-card";
import { HeroPuzzle } from "@/components/hero-puzzle";
import { SectionHeading } from "@/components/section-heading";
import { SubjectNotesGrid } from "@/components/subject-notes";
import { SubjectCard } from "@/components/subject-cards";
import { getDailyQuestion } from "@/lib/daily-question";
import { gateNotes } from "@/lib/notes";
import { staticPyqPapers } from "@/lib/pyq";
import { getSiteContent, subjectsWithContent } from "@/lib/site-content";
import { subjects, tracks } from "@/lib/subjects";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "CodeWithShreya",
  url: "https://codewithshreya.com",
  logo: "https://codewithshreya.com/codewithshreya-logo-final.png",
  description:
    "Computer science learning platform for GATE CSE preparation and software job interviews: articles, video lectures, quizzes, previous year papers and an online compiler.",
};

export const dynamic = "force-dynamic";

export default async function Home() {
  const content = await getSiteContent();
  const { articles, videos, quizzes } = content;
  const coreSubjects = subjectsWithContent(
    content,
    subjects.filter((subject) => subject.tracks.length > 1),
  );
  const notes = gateNotes(articles);
  const daily = getDailyQuestion();
  // Four ways to learn, each one click from the home page.
  const paths = [
    { title: "Read", text: "Short, clear articles on every core topic.", href: "/blog", icon: BookOpen, count: `${articles.length} articles` },
    { title: "Watch", text: "Video lectures, subject by subject.", href: "/videos", icon: PlayCircle, count: `${videos.length} videos` },
    { title: "Practise", text: "Quizzes with explanations and real GATE papers.", href: "/quizzes", icon: PenLine, count: `${quizzes.length} quizzes · ${staticPyqPapers.length} papers` },
    { title: "Code", text: "Run Python, C#, Java, C++ and JavaScript in your browser.", href: "/compiler", icon: Code2, count: "Online compiler" },
  ];

  return (
    <>
      <Script
        id="organization-json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />

      <section className="premium-hero relative overflow-hidden border-b border-line">
        <div className="container-page relative grid items-start gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div className="min-w-0 lg:pt-6">
            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Ready for GATE CSE? Start with one question.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-gray-300">
              Try the one here. If it catches you out, there is a short note that explains why, plus lectures, quizzes and previous year papers for every core subject.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={tracks.gate.href} className="button-primary">
                Prepare for GATE <ArrowRight size={16} />
              </Link>
              <Link href="/pyq" className="button-secondary">
                Solve previous papers
              </Link>
            </div>
          </div>
          <HeroPuzzle />
        </div>
      </section>

      {articles.length ? (
        <section className="border-b border-line py-16">
          <div className="container-page">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <SectionHeading eyebrow="Latest articles" title="Fresh from the blog" />
              <Link href="/blog" className="button-secondary shrink-0">
                All articles <ArrowRight size={16} />
              </Link>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {articles.slice(0, 9).map((article) => (
                <ArticleCard key={article.slug ?? article.title} article={article} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {notes.length ? (
        <section className="border-b border-line py-16">
          <div className="container-page">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <SectionHeading eyebrow="Notes" title="GATE notes by subject" />
              <Link href="/notes" className="button-secondary shrink-0">
                All notes <ArrowRight size={16} />
              </Link>
            </div>
            <div className="mt-8">
              <SubjectNotesGrid groups={notes} />
            </div>
          </div>
        </section>
      ) : null}

      <section className="py-16">
        <div className="container-page">
          <SectionHeading eyebrow="Start learning" title="Learn the way that suits you" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {paths.map(({ title, text, href, icon: Icon, count }) => (
              <Link key={href} href={href} className="group card card-hover p-5">
                <Icon size={20} aria-hidden className="text-violet-300" />
                <h3 className="mt-4 flex items-center justify-between text-lg font-bold text-white">
                  {title}
                  <ArrowRight size={16} className="text-gray-500 transition-colors group-hover:text-violet-300" />
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-400">{text}</p>
                <p className="mt-4 text-xs font-semibold text-gray-500">{count}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {daily ? (
        <section className="container-page pb-16">
          <DailyQuestionCard question={daily} />
        </section>
      ) : null}

      <section className="border-t border-line py-16">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Core subjects"
              title="Learn once, use it for GATE and interviews"
              description="DSA, DBMS, operating systems and computer networks are on the GATE syllabus and come up in almost every technical interview."
            />
            <Link href="/topics" className="button-secondary shrink-0">
              All subjects <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {coreSubjects.map(({ subject, content: subjectContent }) => (
              <SubjectCard key={subject.slug} subject={subject} content={subjectContent} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="card flex flex-col justify-between gap-6 p-6 sm:p-10 lg:flex-row lg:items-center">
          <div>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Not sure where to start?</h2>
          <p className="mt-3 max-w-lg leading-7 text-gray-400">
            Pick your goal and follow the path: subjects in order, with a quiz after each one.
          </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link href={tracks.gate.href} className="button-primary">
              GATE CSE path <ArrowRight size={16} />
            </Link>
            <Link href={tracks.jobs.href} className="button-secondary">
              Job prep path
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
