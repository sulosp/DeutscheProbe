import { buildGoetheB1Mock } from "../src/content/exams/goethe-b1/build";
import { goetheB1Mock } from "../src/content/exams/goethe-b1/mock-1";
import { goetheB1Set as set2 } from "../src/content/exams/goethe-b1/sets/s02";
import { goetheB1Set as set3 } from "../src/content/exams/goethe-b1/sets/s03";
import { goetheB1Set as set4 } from "../src/content/exams/goethe-b1/sets/s04";
import { validateGoetheB1, validateGoetheB1Blueprint } from "../src/content/exams/validate";

const shape = validateGoetheB1(goetheB1Mock);
if (shape.length > 0) {
  console.error(shape.join("\n"));
  process.exit(1);
}

const blueprint = validateGoetheB1Blueprint({ ...goetheB1Mock, checkBlueprint: true });
const later = [set2, set3, set4].map((set, index) => buildGoetheB1Mock(index + 2, set));
const problems = later.flatMap((exam) => validateGoetheB1(exam));
if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}

console.log(`Modellsätze 1–4 gültig. Blueprint-Abweichungen von Satz 1: ${blueprint.length}.`);
