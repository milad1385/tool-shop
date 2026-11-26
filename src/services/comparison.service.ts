import { auth } from "@/auth";
import connectToDB from "@/configs/db";
import Comparison from "@/models/Comparison";
import { normalizeData } from "@/utils/helper";

export async function getComparison() {
  const session = await auth();
  if (!session?.user?.id) return [];

  await connectToDB();

  const items = await Comparison.find({
    user: session.user.id,
  })
    .populate({
      path: "product",
      match: { status: "active" },
    })
    .sort({ createdAt: 1 })
    .lean();

  return normalizeData(items.map((i) => i.product));
}
