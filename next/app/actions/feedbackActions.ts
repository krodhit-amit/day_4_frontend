"use server";

import fs from "fs/promises";
import path from "path";
import { revalidatePath } from "next/cache";

export interface Feedback {
  id: string;
  name: string;
  employeeId: string;
  feedback: string;
  createdAt: string;
}

const DB_PATH = path.join(process.cwd(), "db.json");

async function loadFeedback(): Promise<Feedback[]> {
  try {
    const data = await fs.readFile(DB_PATH, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

async function saveFeedback(feedbacks: Feedback[]): Promise<void> {
  await fs.writeFile(DB_PATH, JSON.stringify(feedbacks, null, 2));
}

export async function submitFeedback(
  previousState: { success: boolean; message: string } | null,
  formData: FormData
) {
  try {
    const name = formData.get("name") as string;
    const employeeId = formData.get("employeeId") as string;
    const feedback = formData.get("feedback") as string;

    // Validation
    if (!name.trim()) {
      return { success: false, message: "Name is required" };
    }
    if (!employeeId.trim()) {
      return { success: false, message: "Employee ID is required" };
    }
    if (!feedback.trim()) {
      return { success: false, message: "Feedback is required" };
    }

    // Load existing feedback
    const allFeedback = await loadFeedback();

    // Create new feedback entry
    const newFeedback: Feedback = {
      id: Date.now().toString(),
      name: name.trim(),
      employeeId: employeeId.trim(),
      feedback: feedback.trim(),
      createdAt: new Date().toISOString(),
    };

    // Add to array and save
    allFeedback.push(newFeedback);
    await saveFeedback(allFeedback);
    revalidatePath("/feedback");

    return {
      success: true,
      message: "Feedback submitted successfully!",
    };
  } catch (error) {
    console.error("Error submitting feedback:", error);
    return {
      success: false,
      message: "Failed to submit feedback. Please try again.",
    };
  }
}

export async function getFeedback(): Promise<Feedback[]> {
  try {
    return await loadFeedback();
  } catch (error) {
    console.error("Error loading feedback:", error);
    return [];
  }
}

export async function deleteFeedback(id: string): Promise<{
  success: boolean;
  message: string;
}> {
  try {
    const allFeedback = await loadFeedback();
    const filtered = allFeedback.filter((item) => item.id !== id);
    await saveFeedback(filtered);
    revalidatePath("/feedback");
    return { success: true, message: "Feedback deleted successfully" };
  } catch (error) {
    console.error("Error deleting feedback:", error);
    return { success: false, message: "Failed to delete feedback" };
  }
}
