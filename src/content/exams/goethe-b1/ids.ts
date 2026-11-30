export function setPrefix(setNumber: number) {
  return setNumber === 1 ? "gb1" : `gb1-m${String(setNumber).padStart(2, "0")}`;
}

export function mockExamId(setNumber: number) {
  return `goethe-b1-mock-${setNumber}`;
}

export function teilId(setNumber: number, skill: string, teil: number) {
  return `${setPrefix(setNumber)}-${skill}-${teil}`;
}
