import type { PyqQuestion } from "@/lib/pyq-practice";
import { algorithmsQuestions } from "@/lib/pyq/algorithms";
import { dataStructuresQuestions } from "@/lib/pyq/data-structures";
import { theoryOfComputationQuestions } from "@/lib/pyq/theory-of-computation";
import { operatingSystemsQuestions } from "@/lib/pyq/operating-systems";
import { computerNetworksQuestions } from "@/lib/pyq/computer-networks";
import { dbmsQuestions } from "@/lib/pyq/dbms";
import { digitalLogicQuestions } from "@/lib/pyq/digital-logic";
import { computerOrganizationQuestions } from "@/lib/pyq/computer-organization";

// GATE CSE previous year questions for /pyq/practice, one file per subject in lib/pyq/.
// The questions are from the official GATE papers; the solutions are our own.
// More questions can be added from the admin page (PYQ practice tab).

export const staticPyqQuestions: PyqQuestion[] = [
  ...algorithmsQuestions,
  ...dataStructuresQuestions,
  ...theoryOfComputationQuestions,
  ...operatingSystemsQuestions,
  ...computerNetworksQuestions,
  ...dbmsQuestions,
  ...digitalLogicQuestions,
  ...computerOrganizationQuestions,
];
