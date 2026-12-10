import { model, Schema, models } from "mongoose";
import { IDocSegment } from "@/types";

const DocSegmentSchema = new Schema<IDocSegment>(
  {
    clerkId: { type: String, required: true },
    docId: {
      type: Schema.Types.ObjectId,
      ref: "Doc",
      required: true,
      index: true,
    },
    content: { type: String, required: true },
    segmentIndex: { type: Number, required: true, index: true },
    pageNumber: { type: Number, index: true },
    wordCount: { type: Number, required: true },
  },
  { timestamps: true },
);

DocSegmentSchema.index({ docId: 1, segmentIndex: 1 }, { unique: true });
DocSegmentSchema.index({ docId: 1, pageNumber: 1 });

DocSegmentSchema.index({ docId: 1, content: "text" });

const DocSegment =
  models.DocSegment || model<IDocSegment>("DocSegment", DocSegmentSchema);

export default DocSegment;
