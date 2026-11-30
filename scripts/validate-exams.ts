import { buildGoetheB1Mock } from "../src/content/exams/goethe-b1/build";
import { goetheB1Mock } from "../src/content/exams/goethe-b1/mock-1";
import { goetheB1Set as set2 } from "../src/content/exams/goethe-b1/sets/s02";
import { goetheB1Set as set3 } from "../src/content/exams/goethe-b1/sets/s03";
import { goetheB1Set as set4 } from "../src/content/exams/goethe-b1/sets/s04";
import { goetheB1Set as set5 } from "../src/content/exams/goethe-b1/sets/s05";
import { goetheB1Set as set6 } from "../src/content/exams/goethe-b1/sets/s06";
import { goetheB1Set as set7 } from "../src/content/exams/goethe-b1/sets/s07";
import { goetheB1Set as set8 } from "../src/content/exams/goethe-b1/sets/s08";
import { goetheB1Set as set9 } from "../src/content/exams/goethe-b1/sets/s09";
import { goetheB1Set as set10 } from "../src/content/exams/goethe-b1/sets/s10";
import { goetheB1Set as set11 } from "../src/content/exams/goethe-b1/sets/s11";
import { goetheB1Set as set12 } from "../src/content/exams/goethe-b1/sets/s12";
import { goetheB1Set as set13 } from "../src/content/exams/goethe-b1/sets/s13";
import { goetheB1Set as set14 } from "../src/content/exams/goethe-b1/sets/s14";
import { goetheB1Set as set15 } from "../src/content/exams/goethe-b1/sets/s15";
import { validateGoetheB1, validateGoetheB1Blueprint } from "../src/content/exams/validate";

const shape = validateGoetheB1(goetheB1Mock);
if (shape.length > 0) {
  console.error(shape.join("\n"));
  process.exit(1);
}

const blueprint = validateGoetheB1Blueprint({ ...goetheB1Mock, checkBlueprint: true });
const later = [set2, set3, set4, set5, set6, set7, set8, set9, set10, set11, set12, set13, set14, set15].map((set, index) =>
  buildGoetheB1Mock(index + 2, set),
);
const problems = later.flatMap((exam) => validateGoetheB1(exam));
if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exit(1);
}

console.log(`Modellsätze 1–15 gültig. Blueprint-Abweichungen von Satz 1: ${blueprint.length}.`);
