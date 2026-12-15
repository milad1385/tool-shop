import {
  ICreatePagination,
  IPagination,
  IVerifyUser,
  StatusConfig,
  StatusType,
  TicketStatusType,
  UserRoleEnums,
} from "@/libs/types";
import jwt from "jsonwebtoken";

export const formattedPrice = (price: number, locale = "fa-IR") => {
  return price.toLocaleString(locale);
};

export const getDate = () => {
  const today = new Date();
  const options: Intl.DateTimeFormatOptions = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const formattedDate = today.toLocaleDateString("fa-IR", options);

  const parts = formattedDate.split(" ");
  const correctedFormat =
    `${parts[3]} ${parts[2]} ${parts[1]} ${parts[0]}`.replace(",", "");

  return correctedFormat;
};

export const getTime = (timeStamps) => {
  const date = new Date(timeStamps);

  const timeStr = date.toLocaleTimeString("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return timeStr;
};

export const setToLocalStorage = (key: string, value: any) => {
  if (key.length && value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

export const getFromLocalStorage = (key: string) => {
  const value = JSON.parse(localStorage.getItem(key));
  return value ? value : null;
};

export function verifyToken(token: string): IVerifyUser {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  if (typeof decoded === "string") {
    throw new Error("Invalid token format");
  }

  return {
    id: decoded.id,
    username: decoded.username,
    phone: decoded.phone,
    email: decoded.email,
    roles: decoded.roles,
    iat: decoded.iat,
    exp: decoded.exp,
  };
}

export const normalizeData = (data) => {
  return JSON.parse(JSON.stringify(data));
};

export const createPagination = ({
  page,
  count,
  limit,
}: ICreatePagination): IPagination => {
  const totalPages = Math.ceil(count / limit);
  return {
    currentPage: page,
    totalPages,
    totalItems: count,
    itemsPerPage: limit,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
    count,
  };
};

export const formatDate = (date: Date | string) => {
  return new Date(date).toLocaleDateString("fa-IR");
};

export const parseFilters = (filtersString: string) => {
  if (!filtersString) return [];

  try {
    const parsed = JSON.parse(filtersString);
    if (!Array.isArray(parsed)) return [];

    return parsed.map((filter) => ({
      ...filter,
      options: filter.options
        ? String(filter.options)
            .split(/[،,]+/)
            .map((s: string) => s.trim())
            .filter(Boolean)
        : [],
    }));
  } catch {
    return [];
  }
};

export const createPayment = async ({
  finalPrice,
  orderNumber,
}: {
  finalPrice: number;
  orderNumber: string;
}) => {
  try {
    const res = await fetch(`${process.env.ZIBAL_BASE_URL}/request`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        merchant: process.env.ZIBAL_MERCHANT_ID,
        amount: finalPrice * 10,
        callbackUrl: "http://localhost:3000/paymentStatus",
        orderId: orderNumber,
      }),
    });

    const data = await res.json();
    return data;
  } catch (error) {
    throw new Error(error?.message);
  }
};

export const getOrderInfo = (status: string) => {
  switch (status) {
    case "paid":
      return {
        title: "پرداخت شده",
        backgroundColor: "bg-green-500",
        color: "text-green-500",
        percentage: 10,
      };
    case "pending":
      return {
        title: "در انتظار پرداخت",
        backgroundColor: "bg-yellow-500",
        color: "text-yellow-500",
        percentage: 0,
      };
    case "unpaid":
      return {
        title: "در انتظار پرداخت",
        backgroundColor: "bg-yellow-500",
        color: "text-yellow-500",
        percentage: 0,
      };
    case "shipped":
      return {
        title: "در حال ارسال",
        backgroundColor: "bg-purple-500",
        color: "text-purple-500",
        percentage: 50,
      };
    case "delivered":
      return {
        title: "تحویل داده شده",
        backgroundColor: "bg-black",
        color: "text-black",
        percentage: 100,
      };
    case "cancelled":
      return {
        title: "لغو شده",
        backgroundColor: "bg-red-500",
        color: "text-red-500",
        percentage: 10,
      };
  }
};

export function toSafeInt(value: unknown, fallback: number, min = 1): number {
  const num = Number(value);
  if (!Number.isFinite(num) || num < min) return fallback;
  return Math.floor(num);
}

export const percentageClasses: Record<number, string> = {
  0: "w-[0%]",
  10: "w-[10%]",
  50: "w-[50%]",
  100: "w-[100%]",
};

export const getMemberDuration = (createdAt: string | Date) => {
  const start = new Date(createdAt);
  const now = new Date();

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();

  if (days < 0) {
    months--;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  const toPersian = (num: number) => num.toLocaleString("fa-IR");

  if (years > 0 && months > 0) {
    return `${toPersian(years)} سال و ${toPersian(months)} ماه`;
  }

  if (years > 0) {
    return `${toPersian(years)} سال`;
  }

  if (months > 0) {
    return `${toPersian(months)} ماه`;
  }

  return "کمتر از یک ماه";
};

export const getCheapestPrice = (
  sellers,
): {
  lowestPrice: number;
  finalPrice: number;
  discount: number;
  seller: any;
} => {
  const sellersWithFinalPrice = sellers.map((seller) => {
    const discount = seller.discount || 0;

    const finalPrice = seller.price - (seller.price * discount) / 100;

    return {
      ...seller,
      finalPrice,
    };
  });

  const cheapestSeller = sellersWithFinalPrice.reduce(
    (cheapest, current) =>
      current.finalPrice < cheapest.finalPrice ? current : cheapest,
    sellersWithFinalPrice[0],
  );

  const lowestPrice = cheapestSeller?.price ?? 0;
  const finalPrice = cheapestSeller?.finalPrice ?? 0;
  const discount = cheapestSeller?.discount ?? 0;

  return { lowestPrice, finalPrice, discount, seller: cheapestSeller.seller };
};

export const roleNames: Record<UserRoleEnums, string> = {
  [UserRoleEnums.SUPER_ADMIN]: "مدیر ارشد",
  [UserRoleEnums.ADMIN]: "مدیر",
  [UserRoleEnums.USER]: "کاربر عادی",
  [UserRoleEnums.SELLER]: "فروشنده",
};

export const getRoleNames = (
  roles: (UserRoleEnums | string)[] | undefined,
): string => {
  if (!roles || roles.length === 0) return "بدون نقش";

  return roles
    .map((role) => roleNames[role as UserRoleEnums] || role)
    .join(" ، ");
};

const statusMap: Record<StatusType, StatusConfig> = {
  accept: {
    label: "تایید شده",
    className: "bg-green-500 text-white",
  },
  pending: {
    label: "در حال بررسی",
    className: "bg-yellow-500 text-white",
  },
  reject: {
    label: "رد شده",
    className: "bg-red-500 text-white",
  },
};

export function getStatusConfig(status: StatusType): StatusConfig {
  return (
    statusMap[status] ?? {
      label: "نامشخص",
      className: "bg-gray-400 text-white",
    }
  );
}

export const getArticleStatus = (status: string) => {
  switch (status) {
    case "published":
      return {
        name: "تایید شده",
        className: "bg-green-500 text-white",
      };
    case "draft":
      return {
        name: "پیش نویس",
        className: "bg-yellow-500 text-white",
      };
    case "reject":
      return {
        name: "رد شده",
        className: "bg-red-500 text-white",
      };
  }
};

export const getQuestionStatus = (status: string) => {
  switch (status) {
    case "accept":
      return {
        name: "تایید شده",
        className: "bg-green-500 text-white",
      };
    case "pending":
      return {
        name: "در حال بررسی",
        className: "bg-yellow-500 text-white",
      };
    case "reject":
      return {
        name: "رد شده",
        className: "bg-red-500 text-white",
      };
  }
};

export const findCheapestPriceBTWSellers = (sellers) => {
  const getFinalPrice = (price: number, discount: number = 0) => {
    return price - (price * discount) / 100;
  };

  const cheapestSeller = sellers.reduce((cheapest, current) => {
    const currentFinal = getFinalPrice(current.price, current.discount);
    const cheapestFinal = getFinalPrice(cheapest.price, cheapest.discount);
    return currentFinal < cheapestFinal ? current : cheapest;
  });

  return cheapestSeller;
};

export const getFinalPrice = (price: number, discount: number = 0) => {
  return price - (price * discount) / 100;
};


const ticketStatusMap: Record<TicketStatusType, StatusConfig> = {
  answered: {
    label: "پاسخ داده شده",
    className: "bg-green-500 text-white",
  },
  in_progress: {
    label: "در انتظار پاسخ",
    className: "bg-yellow-500 text-white",
  },
  closed: {
    label: "بسته شده",
    className: "bg-red-500 text-white",
  },
  open: {
    label: "باز",
    className: "bg-green-500 text-white",
  },
};

export function getTicketStatusConfig(status: TicketStatusType): StatusConfig {
  return (
    ticketStatusMap[status] ?? {
      label: "نامشخص",
      className: "bg-gray-400 text-white",
    }
  );
}
