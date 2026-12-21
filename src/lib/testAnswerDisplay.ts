import { isPlaceholderOptionText } from "@/lib/answerOptions";
import type { TestAnswer } from "@/lib/testSession";

export function getAnswerTextByLetter(
  answers: TestAnswer[],
  letter: string | null | undefined,
): string | null {
  if (!letter) {
    return null;
  }

  const text = answers.find((answer) => answer.letter === letter)?.text ?? null;

  // Una opción de relleno no se pinta: se queda solo la letra.
  if (text && isPlaceholderOptionText(text)) {
    return null;
  }

  return text;
}
