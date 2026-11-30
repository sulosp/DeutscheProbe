import { goetheB1Mock } from "../src/content/exams/goethe-b1/mock-1";
import { validateGoetheB1, validateGoetheB1Blueprint } from "../src/content/exams/validate";

const shape = validateGoetheB1(goetheB1Mock);
if (shape.length > 0) {
  console.error(shape.join("\n"));
  process.exit(1);
}

const blueprint = validateGoetheB1Blueprint({ ...goetheB1Mock, checkBlueprint: true });
console.log(`Modellsatz 1 gültig. Blueprint-Abweichungen des aktuellen Satzes: ${blueprint.length}.`);
