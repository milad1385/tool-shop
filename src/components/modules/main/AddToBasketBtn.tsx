import {
  addToCart,
  checkProductInCart,
  removeFromCart,
} from "@/libs/actions/cart.action";
import { IAddToBasketBtn } from "@/libs/types";
import { useRouter } from "next/navigation";
import React, { useEffect, useState, useTransition } from "react";
import toast from "react-hot-toast";
import { HiOutlineShoppingBag, HiTrash } from "react-icons/hi";

function AddToBasketBtn({ productId, sellerId }: IAddToBasketBtn) {
  const [isAdding, startAdding] = useTransition();
  const [isRemoving, startRemoving] = useTransition();
  const [isInCart, setIsInCart] = useState(false);
  const [itemId, setItemId] = useState(null);
  const router = useRouter();

  const addToCartHandler = () => {
    startAdding(async () => {
      try {
        const result = await addToCart(productId, sellerId);

        if (result.success) {
          toast.success(result.message);
          setIsInCart(true);

          router.refresh();
        } else {
          toast.error(result.message);
        }
      } catch (error) {
        toast.error("خطا در ارتباط با سرور");
      }
    });
  };

  const deleteProductFromBasket = () => {
    startRemoving(async () => {
      try {
        const result = await removeFromCart(itemId);

        if (result.success) {
          toast.success(result.message);
          setIsInCart(false);
          setItemId(undefined);
          router.refresh();
        } else {
          toast.error(result.message);
        }
      } catch (error) {
        toast.error("خطا در ارتباط با سرور");
      }
    });
  };

  useEffect(() => {
    const getBasketInfo = async () => {
      const { inCart, itemId } = await checkProductInCart(productId, sellerId);

      setIsInCart(inCart);
      setItemId(itemId);
    };

    getBasketInfo();
  }, []);

  return (
    <div
      className={`${isInCart ? "bg-red-600 text-white" : "bg-yellow-500 hover:bg-yellow-600"} w-[40px] h-[40px] flex-center text-white rounded-lg`}
    >
      {!isInCart ? (
        <button disabled={isAdding}>
          <HiOutlineShoppingBag
            onClick={addToCartHandler}
            className="text-2xl"
          />
        </button>
      ) : (
        <button disabled={isRemoving}>
          <HiTrash onClick={deleteProductFromBasket} className="text-2xl" />
        </button>
      )}
    </div>
  );
}

export default AddToBasketBtn;
