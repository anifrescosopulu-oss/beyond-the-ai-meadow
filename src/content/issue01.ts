import masterCopy from './issue-01.md?raw';

// The approved manuscript remains editable as Markdown, without external rendering services.
export const issueParts = masterCopy.split(/^## /m).slice(1).map(part => {
  const newline = part.indexOf('\n');
  return { title: part.slice(0, newline), body: part.slice(newline + 1).trim() };
});

export const industryArticle = issueParts[2]?.body ?? '';
const industryChunks = industryArticle.split(/^### /m);
export const industryIntroduction = industryChunks[0] ?? '';
export const industryScenarios = industryChunks.slice(1).map(part => {
  const newline = part.indexOf('\n');
  return { title: part.slice(0, newline), body: part.slice(newline + 1).trim() };
});
const finalScenario = industryScenarios.at(-1);
const closingIndex = finalScenario?.body.indexOf('\n\nThese examples illustrate') ?? -1;
export const industryClosing = closingIndex >= 0 ? finalScenario?.body.slice(closingIndex).trim() ?? '' : '';
if (finalScenario && closingIndex >= 0) finalScenario.body = finalScenario.body.slice(0, closingIndex);