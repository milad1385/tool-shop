import connectToDB from "@/configs/db";
import Department from "@/models/Department";
import { normalizeData } from "@/utils/helper";

export const getDepartments = async () => {
  try {
    await connectToDB();
    const departments = await Department.find({});

    return normalizeData(departments);
  } catch (error) {
    throw new Error(error?.message);
  }
};
