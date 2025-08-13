"use server";

import { summarizeArticle } from "@/ai/flows/summarize-article";

export async function getSummary(articleText: string) {
  try {
    if (!articleText) {
      return { error: "Article text cannot be empty." };
    }
    const result = await summarizeArticle({ article: articleText });
    return { summary: result.summary };
  } catch (e) {
    console.error(e);
    return { error: "Failed to generate summary. Please try again later." };
  }
}
