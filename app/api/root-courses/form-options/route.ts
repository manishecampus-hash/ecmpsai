import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export interface FormCourseOption {
  id: string;
  label: string;
  value: string;
}

let indexEnsured = false;

async function ensureFormCoursesIndex() {
  if (indexEnsured) return;
  try {
    const db = await getDb();
    await db
      .collection("root_courses")
      .createIndex({ displayInForms: 1, status: 1, formOrder: 1, name: 1 });
    indexEnsured = true;
  } catch (err) {
    console.warn("root_courses form-options index warning:", err);
  }
}

export async function GET() {
  try {
    const db = await getDb();
    await ensureFormCoursesIndex();

    const docs = await db
      .collection("root_courses")
      .find(
        { displayInForms: true, status: "active" },
        { projection: { _id: 1, name: 1, formVisibilityText: 1, formOrder: 1 } }
      )
      .toArray();

    docs.sort((a: any, b: any) => {
      const orderA = typeof a.formOrder === "number" ? a.formOrder : Number.MAX_SAFE_INTEGER;
      const orderB = typeof b.formOrder === "number" ? b.formOrder : Number.MAX_SAFE_INTEGER;
      if (orderA !== orderB) return orderA - orderB;
      return String(a.name || "").localeCompare(String(b.name || ""));
    });

    const seen = new Set<string>();
    const courses: FormCourseOption[] = [];

    for (const doc of docs) {
      const text = (doc.formVisibilityText || doc.name || "").trim();
      if (!text || seen.has(text)) continue;
      seen.add(text);
      courses.push({
        id: doc._id.toString(),
        label: text,
        value: text,
      });
    }

    return NextResponse.json({ success: true, courses });
  } catch (error: any) {
    console.error("GET /api/root-courses/form-options error:", error);
    return NextResponse.json(
      { success: false, courses: [], message: error?.message || "Failed to load form courses" },
      { status: 500 }
    );
  }
}

