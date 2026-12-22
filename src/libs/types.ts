import React, { SetStateAction } from "react";
import { Control } from "react-hook-form";

export interface IActionState {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
  data?: any;
}
export interface IProductSeller {
  seller: {
    _id: string;
    name: string;
    city?: string;
  };
  price: number;
  discount: number;
  stock: number;
}

interface ISellerItem {
  seller: {
    _id: string;
    name: string;
    city?: string;
    commission?: number;
    contactDetails?: {
      address?: string;
      email?: string;
      phone?: string;
      postalCode?: string;
    };
  };
  price: number;
  discount: number;
  stock: number;
}
export interface ISellersBox {
  sellers: ISellerItem[];
  productId?: string;
  slug?: string;
}
export interface ISellerBox {
  seller: {
    _id: string;
    name: string;
    city?: string;
    commission?: number;
    contactDetails?: {
      address?: string;
      email?: string;
      phone?: string;
      postalCode?: string;
    };
  };
  price: number;
  discount: number;
  stock: number;
  isMain?: boolean;
  productId?: string;
  slug?: string;
}

export interface IFeature {
  name: string;
  value: string;
  slug: string;
}

export interface IProduct {
  _id: string;
  name: string;
  slug: string;
  sellers: IProductSeller[];
  images: string[];
  description: string;
  category: {
    _id: string;
    name: string;
    href: string;
  };
  features: IFeature[];
  customFeatures: IFeature[];
  shortIdentifier: string;
  status?: "active" | "inactive" | "draft";
  createdAt?: Date;
  updatedAt?: Date;
  index?: number;
  isInComparison?: boolean;
}

export interface ICompareButton {
  productId: string;
  isInComparison?: boolean;
  className?: string;
}

export interface ITitle {
  title: string;
  className?: string;
}

export interface IBestSellerBox extends IProduct {
  quantity: number;
}

export interface IBanner {
  src?: string;
}

export interface IPage {
  params: Promise<{
    id?: string;
    [key: string]: string | undefined;
  }>;
  searchParams?: Promise<{
    [key: string]: string | string[] | undefined | any;
  }>;
}

interface ILink {
  id: string | number;
  href: string;
  name: string;
}

export interface IBreadcrumb {
  links: ILink[];
}

export interface ITabButton {
  tab: string;
  onTab: React.Dispatch<React.SetStateAction<string>>;
  name: string;
  label: string;
}

export interface IFeature {
  _id: number;
  name: string;
  value: string;
  slug: string;
}

export interface IFeatureList {
  features: IFeature[];
  title: string;
}

export interface IFeatureItem {
  feature: IFeature;
}

export interface IFooterSliderBox {
  img: string;
}

export interface IAboutUsBox {
  title: string;
  desc: string;
  icon: React.ReactNode;
}

export interface IStaffSliderBox {
  image: string;
}

export interface IAccordionTitle {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export interface IPagination {
  count?: number;
}

export interface IArticleCategory {
  title: string;
  subCategories: SubCategories[];
}

type SubCategories = {
  id: number;
  title: string;
};

export interface IRecentArticleBox {
  image: string;
  title: string;
  description: string;
}

export interface ITArticleSectionTitle {
  title: string;
}

export interface ILinks {
  id: number;
  title: string;
  icon: React.ReactNode;
  href: string;
}

export interface IStatBox {
  className?: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}

export interface IUserPanelTitle {
  content: string;
  children?: React.ReactNode;
  isBack?: boolean;
}

export interface ISidebar {
  title: string;
}

export interface ITopbar {
  role: string;
}

interface IDuration {
  duration: string;
  value: number;
  color: string;
  slug: string;
}

export interface IDurationChart {
  data: IDuration[];
  title: string;
}

export interface ISaleChart {
  label: string;
  totalSales: number;
  extrasSales: number;
}

export interface ISalesChart {
  orders: any;
  numDays?: number;
}

export interface IFilters {
  items: IFilterItem[];
  slug: string;
}

interface IFilterItem {
  id: string | number;
  title: string;
  slug: string;
}

export interface IFilterProduct {
  id: string | number;
  label: string;
  slug: string;
}
export interface IInput {
  label?: string;
  name: string;
  className?: string;
  register: any;
  errors: any;
  placeholder?: string;
  multiple?: boolean;
  setImage?: any;
  options?: TOption[];
  setValue?: any;
  type:
    | "text"
    | "number"
    | "email"
    | "password"
    | "file"
    | "textarea"
    | "select"
    | "color";
  disable?: boolean;
  labelClassName?: string;
}

export interface IIOrderList {
  panel?: "seller" | "admin" | "user";
  data: IUserOrders[];
  pagination: IPaginationItems;
}

export interface IModal {
  onClose?: any;
  isQuestion?: boolean;
  status?: string;
  onSubmit?: any;
  isLoading?: boolean;
  message?: string;
  name?: string;
  id?: string;
  comment?: string;
}

export type SearchItem = {
  id: string;
  title: string;
  type: "product" | "article" | "category";
  image?: string;
  price?: number;
  slug: string;
  excerpt?: string;
};

export interface IAddressModal {
  onClose?: any;
  userAdresses?: any;
}

export interface IRecentProducts {
  title?: string;
  numQuery?: string;
}
export interface IAnswerBox {
  body?: string;
  creator?: string;
  createdAt?: number | Date;
  isFromUserPanel?: boolean;
}

type TOption = {
  id: string | number;
  value: string | number;
  label: string;
};

export type TSelectBox = {
  title: string;
  register?: any;
  errors?: any;
  name: string;
  options: any;
  dateName?: string;
  disable?: boolean;
  multiple?: boolean;
  selected?: any;
  onSelected?: any;
  placeholder?: string;
  className?: string;
  searchable?: boolean;
  noOptionMsg?: string;
  defaultValue?: any;
  control?: Control<any>;
  labelClassName?: string;
};

export interface ISelectBox {
  label: string;
  value: string;
}

export type TRadioButton = {
  className?: string;
  register: any;
  errors: any;
  name: string;
  options: TOption[];
  labelName: string;
};

export interface IHambergerMobileMenu {
  isOpen: boolean;
  onOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface IEmptyRecentError {
  desc: string;
  icon: React.ReactNode;
}

export interface ICheckbox {
  label: string;
  slug: string;
  selected: boolean;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface IOptions {
  id?: number;
  slug: string;
  label: string;
  hoverClass?: string;
  className?: string;
}

export interface IFilterCheckbox {
  param: string;
  options: IOptions[];
}

export interface IColorBox {
  label: string;
  slug: string;
  onClick?: (slug: string) => void;
  selected?: boolean;
  id?: string | number;
}

export interface IMobileAction {
  isShow: boolean;
  onShow: React.Dispatch<React.SetStateAction<boolean>>;
  onStatus?: any;
  status?: any;
}
export interface IStatus {
  slug: string;
  label: string;
}
export interface IOrderItem {
  onShow: React.Dispatch<React.SetStateAction<boolean>>;
  onStatus: React.Dispatch<React.SetStateAction<IStatus>>;
  status: IStatus;
  label: string;
  slug: string;
}

export interface ITableOperation {
  pageTitle: string;
  options?: IOptions[];
}

export interface IOrderBox {
  className?: string;
}

export interface IModalDetail {
  isShow: boolean;
  onClose: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface ITrazoItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface IRegisterStep {
  isFirst?: boolean;
  id: number;
  title: string;
  icon: React.ReactNode;
}

export interface IRequiredDocument {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface ITaxCategory {
  id: number;
  title: string;
  image: string;
  link: string;
  min: number;
  max: number;
}

export interface ISellerQuestions {
  id: number;
  question: string;
  answer: string;
}

export interface ISellerStatus {
  id: number;
  title: string;
  image: string;
  description: string;
  buttonText: string;
  type: string;
}

export interface ISellerStepLink {
  title: string;
  icon: React.ReactNode;
  options: ISellerStepOption[];
  isActive: boolean;
}

interface ISellerStepOption {
  title: string;
  icon: React.ReactNode;
  id: number;
  isActive: boolean;
}

export interface IAdminPanelContext {
  isOpenMenu: boolean;
  setIsOpenMenu: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface IVerifyUser {
  id: string;
  username: string;
  phone: string;
  email: string;
  roles: UserRoleEnums[];
  iat: number;
  exp: number;
}

export enum UserRoleEnums {
  SUPER_ADMIN = "SUPER_ADMIN",
  ADMIN = "ADMIN",
  USER = "USER",
  SELLER = "SELLER",
}

export interface HasPermissionOptions {
  roles?: UserRoleEnums[];
  requireAll?: boolean;
}

export interface ICategory {
  _id: string;
  name: string;
  href: string;
  desc: string;
  parent: ICategory;
  tags: string[];
  image: string;
  createdAt: string;
  updatedAt: string;
  index?: number;
  onDelete: (id: string) => void;
}

export interface ICategoriesSlider {
  categories: ICategory[];
}

export interface IGetCategories {
  page?: number;
  limit?: number;
  search?: string | string[];
}

export interface IGetAllArticleComments {
  page?: number;
  limit?: number;
  status?: string;
  search?: string | string[];
}

export interface IGetQuestions {
  page?: number;
  limit?: number;
  search?: string | string[];
  status?: string;
}

export interface IGetSliders {
  page?: number;
  limit?: number;
  search?: string | string[];
  status?: string | string[];
}

export interface IGetAllArticles {
  page?: number;
  limit?: number;
  search?: string | string[];
  status?: string | string[];
}

export interface IGetAllArticlesByCategory {
  page?: number;
  limit?: number;
  href?: string;
}

export interface IPagination {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface IPaginationItems {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface IPaginatedResponse<T> {
  data: T[];
  pagination: IPagination;
}

export interface ICreatePagination {
  page: number;
  count: number;
  limit: number;
}

export interface ICategoryList {
  data: ICategory[];
  pagination: IPagination;
}

export interface ICreateCategory {
  categories: ICategory[];
}

export interface IUpdateCategory {
  category: ICategory;
  categories: ICategory[];
}

export interface ISlider {
  _id: string;
  title: string;
  href: string;
  priority: number;
  image: string;
  createdAt?: Date;
  updatedAt?: Date;
  status: "ACCEPT" | "PENDING" | "REJECT";
  index?: number;
  onDelete: (id: string) => void;
}

export interface IUpdateSlider {
  slider: ISlider;
}

export interface ISliderList {
  data: ISlider[];
  pagination: IPagination;
}

export interface IImagePreview {
  src: string;
  alt: string;
  onRemove?: () => void;
  showRemoveButton?: boolean;
  className?: string;
  imageClassName?: string;
  width?: number;
  height?: number;
  disabled?: boolean;
}

export interface ICreateNewProduct {
  categories: ICategory[];
  sellers: ISeller[];
}

export interface ICreateNewArticle {
  categories: ICategory[];
}

export interface ISelectOption {
  label: string;
  value: string;
}

export interface ISellerContactDetails {
  phone: string;
  email: string;
  address?: string;
  postalCode?: string;
}

export interface ISellerList {
  data: ISeller[];
  pagination: IPagination;
}

export interface ISeller {
  _id: string;
  name: string;
  user: {
    username: string;
    email: string;
    fullname: string;
    phone: string;
  };
  contactDetails: {
    phone: string;
    email: string;
    address?: string;
    postalCode?: string;
  };
  city: string;
  cover?: string;
  description?: string;
  status?: "active" | "inactive" | "pending";
  verified?: boolean;
  rating?: number;
  reviewCount?: number;
  commission?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IGetProducts {
  page?: number;
  limit?: number;
  search?: string | string[];
  status?: string | string[];
}

export interface IGetProductsByCategory {
  page?: number;
  limit?: number;
  search?: string | string[];
  categorySlug: string;
}

export interface IProductList {
  data: IProduct[];
  pagination: IPagination;
}

export interface IGoogleButton {
  text: string;
  redirectTo?: string;
}

export interface IEmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  actionText?: string;
  onAction?: () => void;
  actionLink?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export interface IProductSlider {
  images: string[];
}

export interface IFactorItem {
  name: string;
  value: string;
  slug: string;
}

export interface ISameProductSlider {
  products: IProduct[];
}

export interface IAvatarSkeletonProps {
  src?: string;
  alt?: string;
  size?: number;
  className?: string;
}

export interface IContactUs {
  _id: string;
  email: string;
  fullname: string;
  message: string;
  status: "ANSWERED" | "PENDING";
  createdAt?: Date;
  updatedAt?: Date;
  index?: number;
  onDelete?: (id: string) => void;
}

export interface IGetContacts {
  page?: number;
  limit?: number;
  search?: string | string[];
  status?: string | string[];
}

export interface IGetUsers {
  page?: number;
  limit?: number;
  search?: string | string[];
  status?: string | string[];
}

export interface IContactList {
  data: IContactUs[];
  pagination: IPagination;
}

export interface IAuthorizeCredentials {
  identifier: string;
  password: string;
}

export interface IAddToCartProps {
  productId: string;
  sellerId: string;
  initialInCart: boolean;
  initialQuantity: number;
  initialItemId?: string;
  slug?: string;
  isNormal?: boolean;
}

export type CartState = {
  success: boolean;
  message: string;
  cart?: any;
};

export type AddressState = {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
  address?: any;
};

export interface IDeliverySlot {
  _id: string;
  dayOfWeek: number;
  startHour: number;
  endHour: number;
  maxCapacity: number;
  usedCapacity: number;
  isActive: boolean;
}

export interface IChooseTimeProps {
  slotsByDay: Record<number, IDeliverySlot[]>;
  selectedSlot: IDeliverySlot | null;
  onSelect: React.Dispatch<SetStateAction<IDeliverySlot>>;
}

export interface ITimeProps {
  dayOfWeek: number;
  slots: IDeliverySlot[];
  selectedSlot: IDeliverySlot | null;
  onSelect: (slot: IDeliverySlot) => void;
}

export interface ICheckoutDetails {
  slot: string;
}

export interface ICartItem {
  _id?: string;
  product: {
    _id: string;
    name: string;
    slug: string;
    images: string[];
    category: {
      _id: string;
      name: string;
      href: string;
    };
  };
  seller: {
    _id: string;
    name: string;
    city?: string;
  };
  quantity: number;
  price: number;
  discount: number;
  finalPrice: number;
  addedAt: Date;
}

export interface ICart {
  _id: string;
  user: string;
  items: ICartItem[];
  totalItems: number;
  totalPrice: number;
  totalDiscount: number;
  finalPrice: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IAddress {
  _id?: string;
  name: string;
  mobile: string;
  postalCode: string;
  location: {
    lat: number;
    lan: number;
  };
  address: string;
  houseNumber: string;
  unit: string;
  province: string;
  city: string;
}

export interface IMainBox {
  cart: ICart;
  userAdresses: IAddress[];
  slots: IDeliverySlot[];
}

export interface ICheckout {
  totalItems: number;
  totalPrice: number;
  totalDiscount: number;
  finalPrice: number;
}

export interface IChooseAddress {
  userAdresses: IAddress[];
  activeAddress: string;
  onActive: React.Dispatch<SetStateAction<string>>;
}

export interface IOrders {
  cart: ICart;
}

export interface ICarts {
  carts: ICart;
}

export interface IChooseTime {
  slots: IDeliverySlot[];
  selectedSlot: IDeliverySlot;
  onSelect: React.Dispatch<SetStateAction<IDeliverySlot>>;
}

export interface IVerifyResult {
  success: boolean;
  message: string;
  orderId?: string;
  orderNumber?: string;
  failed?: boolean;
}
export interface IVerifyResultStatus {
  success: boolean;
  message: string;
  data?: {
    orderId?: string;
    orderNumber?: string;
    failed?: boolean;
    slotFull?: boolean;
    error?: boolean;
  };
}

export interface IGetUserOrders {
  status?: IOrderStatus;
  isLatest?: boolean;
  page?: number;
  limit?: number;
  search?: string;
  numQuery?: number;
}

export type IOrderStatus =
  | "pending"
  | "paid"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "all";

export interface IGetUserOrder {
  id: string;
}

export interface IOrdersList {
  order: IUserOrders;
}

type TOrderStatus = "pending" | "paid" | "shipped" | "delivered" | "cancelled";

export interface IUserOrders {
  index?: number;
  _id: string;
  roles?: string[];
  user: {
    email: string;
    fullname: string;
  };
  items: {
    _id?: string;
    product: {
      _id: string;
      slug: string;
      name: string;
      images: string[];
      category: string;
    };
    seller: {
      _id: string;
      city: string;
      name: string;
      description: string;
    };
    quantity: number;
    price: number;
    discount: number;
    finalPrice: number;
  }[];
  address: {
    name: string;
    mobile: string;
    postalCode: string;
    province: string;
    city: string;
    location: {
      lat: number;
      lan: number;
    };
    address: string;
    houseNumber: string;
    unit: string;
  };
  deliverySlot: {
    dayOfWeek: number;
    startHour: number;
    endHour: number;
    slot: string;
  };
  totalItems: number;
  totalPrice: number;
  totalDiscount: number;
  finalPrice: number;
  status: TOrderStatus;
  paymentMethod?: "online" | "cash";
  paymentStatus: "unpaid" | "paid" | "failed";
  orderNumber: string;
  trackingCode?: string;
  notes?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IOrderDeatils {
  order: IUserOrders;
}

export interface IProgressDeliverOrder {
  status: TOrderStatus;
}

export interface IFactorDetails {
  factor: IUserOrders;
}

export interface IGetUserPanelStats {
  paidCount: number;
  cancelledCount: number;
  pendingCount: number;
}

export interface IGetUserTicketsStats {
  totalCount: number;
  answeredCount: number;
  pendingCount: number;
  closedCount: number;
}

export interface IGetProductsWithFilter {
  page?: number;
  limit?: number;
  categorySlugs?: string;
  min?: string;
  max?: string;
  search?: string;
  brandSlugs?: string;
  sellerId?: string;
  status?: string;
}

export interface IProductListSeller {
  sellerId?: string;
  searchParams?: Promise<{
    [key: string]: string | string[] | undefined | any;
  }>;
}

export interface IGetSellers {
  page?: number;
  limit?: number;
  isVerified?: boolean;
}
export interface IFindAllSellers {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
}

export type StatusType = "accept" | "pending" | "reject";
export type TicketStatusType = "answered" | "closed" | "in_progress" | "open";

export interface StatusConfig {
  label: string;
  className: string;
}

export interface IGetSeller {
  id?: string;
}
export interface IProducts {
  searchParams: Promise<{
    [key: string]: string | string[] | undefined | any;
  }>;
  sellerId?: string;
}

export interface IStats {
  usersCount: number;
  ordersCount: number;
  productsCount: number;
  sumationOfOrder: number;
}

export interface IUser {
  index?: number;
  _id?: string;
  fullname: string;
  username: string;
  phone: string;
  email: string;
  password: string;
  roles: UserRoleEnums[];
  addresses: IAddress[];
  provider: "google" | "credentials";
  providerId?: string;
  image?: string;
  emailVerified?: boolean;
  status: "active" | "inactive" | "banned";
  lastLogin?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IUserList {
  data: IUser[];
  pagination: IPagination;
}

export interface IArticle {
  _id: string;
  index?: number;
  title: string;
  link: string;
  tags: string[];
  readingTime: string;
  shortDescription: string;
  content: string;
  category?: {
    _id: string;
    name: string;
    href: string;
  };
  image: string;
  status: "published" | "draft";
  author: {
    email: string;
    fullname: string;
    _id: string;
  };
  views: number;
  createdAt?: Date;
  updatedAt?: Date;
  onDelete?: (id: string) => void;
}

export interface IArticles {
  data: IArticle[];
}

export interface IRecentArticles {
  articleId: string;
}
export interface IArticleList {
  data: IArticle[];
  pagination: IPagination;
}

export interface IQuestion {
  _id: string;
  onDelete?: (id: string) => void;
  index?: number;
  question: string;
  answer: string;
  order: number;
  status: "pending" | "reject" | "accept";
  createdAt: Date;
}

export interface IQuestionList {
  data: IQuestion[];
  pagination: IPagination;
}

export interface IArticleCommentList {
  data: IArticleComment[];
  pagination: IPagination;
}

export interface IArticleSlider {
  articles: IArticle[];
}

export interface IArticleComment {
  _id?: string;
  onDelete?: (id: string) => void;
  index?: number;
  comment: string;
  article: any;
  user: any;
  status: "accept" | "pending" | "reject";
  createdAt?: Date;
  updatedAt?: Date;
  roles?: UserRoleEnums[];
}

export interface IArticleCommentsClient {
  link: string;
  initialComments: IArticleComment[];
  total: number;
  pageSize: number;
}

export interface IOtherSellersModal {
  isShow: boolean;
  onClose: React.Dispatch<React.SetStateAction<boolean>>;
  sellers: ISellerItem[];
  productId?: string;
  slug?: string;
}

export interface IComparisonDelete {
  productId: string;
}

export interface IAddToBasketBtn {
  productId: string;
  sellerId: string;
}

export interface ITicket {
  index?: number;
  _id: string;
  title: string;
  message: string;
  department: {
    title?: string;
    description?: string;
  };
  priority: number;
  creator: string;
  status: "open" | "in_progress" | "answered" | "closed";
  replyCount: number;
  lastReplyAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ITicketList {
  tickets: ITicket[];
}

export interface ISendAnswerToTicket {
  ticketId: string;
  isAdmin: boolean;
}

export interface ITicketDetails {
  _id: string;
  title: string;
  message: string;
  creator: {
    fullname: string;
    username: string;
    _id: string;
  };

  department: {
    title: string;
  };

  replies: IRepliesTicket[];
  status: TicketStatusType;
  createdAt?: Date;
  updatedAt?: Date;
}

interface IRepliesTicket {
  _id: string;
  ticket: string;
  message: string;
  answerBy: {
    fullname: string;
    username: string;
    _id: string;
  };
  isAdmin: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IAnswerList {
  messages: ITicketDetails;
}
