// Server-side actions for managing docs in the application.
// These actions handle database interactions and business logic related to docs,
// including creating docs, checking for existing docs, retrieving docs by slug etc.
"use server";

import { auth } from "@clerk/nextjs/server";
import { CreateDoc, TextSegment } from "@/types";
import { connectToDatabase } from "@/database/mongoose";
import { escapeRegex, generateSlug, serializeData } from "@/lib/utils";
import Doc from "@/database/models/doc.model";
import DocSegment from "@/database/models/doc-segment.model";
import mongoose from "mongoose";

export const getAllDocs = async (search?: string) => {
  try {
    const { userId } = await auth();

    if (!userId) {
      return { success: false, error: "Unauthorized" };
    }

    await connectToDatabase();

    let query = {};

    if (search) {
      const escapedSearch = escapeRegex(search);
      const regex = new RegExp(escapedSearch, "i");
      query = {
        $or: [{ title: { $regex: regex } }, { author: { $regex: regex } }],
      };
    }

    const docs = await Doc.find(query).sort({ createdAt: -1 }).lean();

    return {
      success: true,
      data: serializeData(docs),
    };
  } catch (e) {
    console.error("Error connecting to database", e);
    return {
      success: false,
      error: e,
    };
  }
};

export const getDocBySlug = async (slug: string) => {
  try {
    const { userId } = await auth();

    if (!userId) {
      return { success: false, error: "Unauthorized" };
    }

    await connectToDatabase();

    const doc = await Doc.findOne({ slug }).lean();

    if (!doc) {
      return { success: false, error: "Doc not found" };
    }

    return {
      success: true,
      data: serializeData(doc),
    };
  } catch (e) {
    console.error("Error fetching doc by slug", e);
    return {
      success: false,
      error: e,
    };
  }
};

export const checkDocExists = async (title: string) => {
  // change function name
  try {
    const { userId } = await auth();

    if (!userId) {
      return { exists: false, error: "Unauthorized" };
    }

    await connectToDatabase();

    const slug = generateSlug(title);

    const existingDoc = await Doc.findOne({ slug }).lean();

    if (existingDoc) {
      return {
        exists: true,
        doc: serializeData(existingDoc),
      };
    }

    return {
      exists: false,
    };
  } catch (e) {
    console.error("Error checking doc exists", e);
    return {
      exists: false,
      error: e,
    };
  }
};

export const createDoc = async (data: CreateDoc) => {
  try {
    const { userId } = await auth();

    if (!userId || userId !== data.clerkId) {
      return { success: false, error: "Unauthorized" };
    }

    await connectToDatabase();

    const slug = generateSlug(data.title);

    const existingDoc = await Doc.findOne({ slug }).lean();

    if (existingDoc) {
      return {
        success: true,
        data: serializeData(existingDoc),
        alreadyExists: true,
      };
    }

    const { getUserPlan } = await import("@/lib/subscription.server");
    const { PLAN_LIMITS } = await import("@/lib/subscription-constants");

    const plan = await getUserPlan();
    const limits = PLAN_LIMITS[plan];

    const docCount = await Doc.countDocuments({ clerkId: userId });

    if (docCount >= limits.maxDocs) {
      const { revalidatePath } = await import("next/cache");
      revalidatePath("/");

      return {
        success: false,
        error: `You have reached the maximum number of docs allowed for your ${plan} plan (${limits.maxDocs}). Please upgrade to add more docs.`,
        isBillingError: true,
      };
    }

    const doc = await Doc.create({
      ...data,
      clerkId: userId,
      slug,
      totalSegments: 0,
    });

    return {
      success: true,
      data: serializeData(doc),
    };
  } catch (e) {
    console.error("Error creating a doc", e);

    return {
      success: false,
      error: e,
    };
  }
};

export const saveDocSegments = async (
  docId: string,
  clerkId: string,
  segments: TextSegment[],
) => {
  try {
    await connectToDatabase();

    console.log("Saving doc segments...");

    const segmentsToInsert = segments.map(
      ({ text, segmentIndex, pageNumber, wordCount }) => ({
        clerkId,
        docId,
        content: text,
        segmentIndex,
        pageNumber,
        wordCount,
      }),
    );

    await DocSegment.insertMany(segmentsToInsert);

    await Doc.findByIdAndUpdate(docId, { totalSegments: segments.length });

    console.log("Doc segments saved successfully.");

    return {
      success: true,
      data: { segmentsCreated: segments.length },
    };
  } catch (e) {
    console.error("Error saving doc segments", e);

    return {
      success: false,
      error: e,
    };
  }
};

// Searches doc segments using MongoDB text search with regex fallback
export const searchDocSegments = async (
  docId: string,
  query: string,
  limit: number = 5,
) => {
  try {
    const { userId } = await auth();

    if (!userId) {
      return { success: false, error: "Unauthorized", data: [] };
    }

    await connectToDatabase();

    console.log(`Searching for: "${query}" in doc ${docId}`);

    const docObjectId = new mongoose.Types.ObjectId(docId);

    // Try MongoDB text search first (requires text index)
    let segments: Record<string, unknown>[] = [];
    try {
      segments = await DocSegment.find({
        docId: docObjectId,
        $text: { $search: query },
      })
        .select("_id docId content segmentIndex pageNumber wordCount")
        .sort({ score: { $meta: "textScore" } })
        .limit(limit)
        .lean();
    } catch {
      // Text index may not exist — fall through to regex fallback
      segments = [];
    }

    // Fallback: regex search matching ANY keyword
    if (segments.length === 0) {
      const keywords = query.split(/\s+/).filter((k) => k.length > 2);
      const pattern = keywords.map(escapeRegex).join("|");

      segments = await DocSegment.find({
        docId: docObjectId,
        content: { $regex: pattern, $options: "i" },
      })
        .select("_id docId content segmentIndex pageNumber wordCount")
        .sort({ segmentIndex: 1 })
        .limit(limit)
        .lean();
    }

    console.log(`Search complete. Found ${segments.length} results`);

    return {
      success: true,
      data: serializeData(segments),
    };
  } catch (error) {
    console.error("Error searching segments:", error);
    return {
      success: false,
      error: (error as Error).message,
      data: [],
    };
  }
};
