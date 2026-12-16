import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PrintButton } from "@/components/print-button";
import { formatRange, sortQuestions, type PyqQuestion } from "@/lib/pyq-practice";

// A printable GATE PYQ worksheet: questions with blank space to solve in,
// and an optional answer key on a new page. The page prints as paper
// (white, black text) whatever the site theme; the site chrome is hidden
// in print by the .print-sheet rules in app/globals.css.

export type WorksheetSection = { title: string; questions: PyqQuestion[] };

const letters = "ABCDEFGH";

// Blank lines to work in: more for 2-mark questions.
function workLines(question: PyqQuestion) {
  return question.marks === 2 ? 10 : 6;
}

function typeLabel(question: PyqQuestion) {
  if (question.type === "nat") return "Numerical answer";
  if (question.type === "msq") return "One or more correct";
  return "Single correct";
}

function answerText(question: PyqQuestion) {
  if (question.type === "nat") return question.range ? formatRange(question.range) : "";
  return question.answers.map((index) => letters[index]).join(", ");
}

export function PyqWorksheet({
  heading,
  subheading,
  backHref,
  backLabel,
  sections,
}: {
  heading: string;
  subheading: string;
  backHref: string;
  backLabel: string;
  sections: WorksheetSection[];
}) {
  const ordered = sections
    .map((section) => ({ ...section, questions: sortQuestions(section.questions) }))
    .filter((section) => section.questions.length > 0);
  const total = ordered.reduce((sum, section) => sum + section.questions.length, 0);
  const marks = ordered.reduce((sum, section) => sum + section.questions.reduce((m, q) => m + q.marks, 0), 0);

  let number = 0;
  const numbered = ordered.map((section) => ({
    ...section,
    questions: section.questions.map((question) => ({ question, number: ++number })),
  }));

  return (
    <section className="container-page py-8 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-violet-300"
          >
            <ArrowLeft size={16} /> {backLabel}
          </Link>
          {total ? <PrintButton /> : null}
        </div>

        <div className="print-sheet rounded-2xl border border-slate-200 p-6 shadow-sm sm:p-10">
          {total ? (
            <label className="no-print mb-6 flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-sm">
              <input id="ws-key" type="checkbox" defaultChecked className="h-4 w-4 accent-violet-600" />
              Include the answer key at the end (on a new page)
              <span className="ml-auto text-xs text-slate-500">In the print dialog choose “Save as PDF”.</span>
            </label>
          ) : null}

          <header className="border-b-2 border-slate-900 pb-4">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
              CodeWithShreya · GATE CSE previous year questions
            </p>
            <h1 className="mt-1 text-2xl font-black">{heading}</h1>
            <p className="mt-1 text-sm text-slate-600">{subheading}</p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
              <span>
                Questions: <b>{total}</b>
              </span>
              <span>
                Total marks: <b>{marks}</b>
              </span>
              <span>
                Name: <span className="inline-block w-40 border-b border-slate-400" />
              </span>
              <span>
                Score: <span className="inline-block w-16 border-b border-slate-400" />
              </span>
            </div>
          </header>

          {total === 0 ? (
            <p className="py-10 text-center text-slate-600">No questions have been added here yet.</p>
          ) : null}

          {numbered.map((section) => (
            <div key={section.title}>
              {numbered.length > 1 ? (
                <h2 className="ws-section mt-8 border-b border-slate-300 pb-1 text-lg font-black">{section.title}</h2>
              ) : null}

              {section.questions.map(({ question, number: n }) => (
                <article key={question.id} className="ws-question mt-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-slate-500">
                    <span className="font-bold text-slate-900">Q{n}.</span>
                    <span>
                      {question.paper} · {question.marks} mark{question.marks === 1 ? "" : "s"} · {typeLabel(question)}
                    </span>
                  </div>
                  <p className="mt-1 whitespace-pre-line text-[15px] leading-relaxed">{question.question}</p>

                  {question.options.length ? (
                    <ol className="mt-2 grid gap-1 text-[15px] sm:grid-cols-2">
                      {question.options.map((option, index) => (
                        <li key={index} className="flex gap-2">
                          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border border-slate-500 text-xs font-bold">
                            {letters[index]}
                          </span>
                          <span className="whitespace-pre-line">{option}</span>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <p className="mt-2 text-sm">
                      Answer: <span className="inline-block w-32 border-b border-slate-500" />
                    </p>
                  )}

                  <div className="mt-3" aria-label="Space for rough work">
                    {Array.from({ length: workLines(question) }, (_, line) => (
                      <div key={line} className="ws-line h-7" />
                    ))}
                  </div>
                </article>
              ))}
            </div>
          ))}

          {total ? (
            <div className="ws-answers mt-12 border-t-2 border-slate-900 pt-4">
              <h2 className="text-lg font-black">Answer key</h2>
              <ol className="mt-3 space-y-3 text-sm">
                {numbered.flatMap((section) =>
                  section.questions.map(({ question, number: n }) => (
                    <li key={question.id} className="ws-question">
                      <b>
                        Q{n}. {answerText(question)}
                      </b>
                      {question.explanation ? <span className="text-slate-700"> — {question.explanation}</span> : null}
                    </li>
                  )),
                )}
              </ol>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
