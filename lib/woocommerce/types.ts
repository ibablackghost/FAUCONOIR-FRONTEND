export type WooProductImage = {
  id: number;
  src: string;
  thumbnail: string;
  name: string;
  alt: string;
};

export type WooProductPrices = {
  price: string;
  regular_price: string;
  sale_price: string;
  currency_code: string;
  currency_symbol: string;
  currency_minor_unit: number;
  currency_decimal_separator: string;
  currency_thousand_separator: string;
  currency_prefix: string;
  currency_suffix: string;
  total_price?: string;
};

export type WooProductAttribute = {
  id: number;
  name: string;
  taxonomy: string | null;
  has_variations: boolean;
  terms: { id: number; name: string; slug: string }[];
};

export type WooVariationRef = {
  id: number;
  attributes: { name: string; value: string }[];
};

export type WooProduct = {
  id: number;
  name: string;
  slug: string;
  permalink: string;
  type?: string;
  short_description: string;
  description: string;
  on_sale: boolean;
  prices: WooProductPrices;
  images: WooProductImage[];
  categories: { id: number; name: string; slug: string }[];
  is_in_stock: boolean;
  is_purchasable: boolean;
  has_options?: boolean;
  attributes?: WooProductAttribute[];
  variations?: WooVariationRef[];
  stock_availability?: { text: string; class: string };
};

export type WooCategory = {
  id: number;
  name: string;
  slug: string;
  description: string;
  parent: number;
  count: number;
  image: WooProductImage | null;
};

export type GetProductsParams = {
  page?: number;
  perPage?: number;
  search?: string;
  category?: string | number;
  orderby?: "date" | "price" | "popularity" | "rating" | "title";
  order?: "asc" | "desc";
};

export type WooCartTotals = WooProductPrices & {
  total_items: string;
  total_items_tax: string;
  total_fees: string;
  total_fees_tax: string;
  total_discount: string;
  total_discount_tax: string;
  total_shipping: string | null;
  total_shipping_tax: string | null;
  total_price: string;
  total_tax: string;
};

export type WooCartItem = {
  key: string;
  id: number;
  quantity: number;
  name: string;
  short_description: string;
  description: string;
  permalink: string;
  images: WooProductImage[];
  prices: WooProductPrices;
  totals: {
    line_subtotal: string;
    line_total: string;
    currency_code: string;
    currency_symbol: string;
    currency_minor_unit: number;
    currency_decimal_separator: string;
    currency_thousand_separator: string;
    currency_prefix: string;
    currency_suffix: string;
  };
  quantity_limits: {
    minimum: number;
    maximum: number;
    multiple_of: number;
    editable: boolean;
  };
  variation?: { attribute?: string; value?: string }[];
};

export type WooCart = {
  items: WooCartItem[];
  items_count: number;
  needs_payment: boolean;
  needs_shipping: boolean;
  totals: WooCartTotals;
  payment_methods: string[];
  errors: { code: string; message: string }[];
  billing_address: Record<string, string>;
  shipping_address: Record<string, string>;
};
