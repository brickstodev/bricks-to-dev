/**
 * Texts of the project contact block; the prompt is optional and, when missing, the block shows no prompt.
 */
export interface ProjectContactTexts {
  readonly prompt?: string;
  readonly title: string;
  readonly text: string;
  readonly linkLabel: string;
}
