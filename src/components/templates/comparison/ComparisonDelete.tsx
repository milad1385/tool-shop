"use client"
import { removeFromComparison } from "@/libs/actions/comparison.action";
import { IComparisonDelete } from "@/libs/types";
import { useTransition } from "react";
import toast from "react-hot-toast";
import { FaTrash } from "react-icons/fa";

function ComparisonDelete({ productId }: IComparisonDelete) {
  const [pending, startTransition] = useTransition();

  const handleClick = () => {
    if (pending) return;

    startTransition(async () => {
      const result = await removeFromComparison(productId);

      if (!result.success) {
        toast.error(result.message);
      } else {
        toast.success(result.message);
      }
    });
  };

  return (
    <button onClick={handleClick} disabled={pending}>
      <FaTrash className="text-red-600 absolute left-5 top-5 text-base md:text-2xl" />
    </button>
  );
}

export default ComparisonDelete;
