import { getAllPyqQuestions } from "@/lib/dynamic-content";
import { sortQuestions } from "@/lib/pyq-practice";
import { staticPyqQuestions } from "@/lib/pyq-questions";

// Every topic-wise previous year question (admin-added and static), newest paper first.
export async function getPracticeQuestions() {
  return sortQuestions(await getAllPyqQuestions(staticPyqQuestions));
}
