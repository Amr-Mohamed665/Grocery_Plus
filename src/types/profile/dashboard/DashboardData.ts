export interface RecentOrder {
  id: string | number;
  status: string;
  created_at: string;
  items_count: number;
  total: string | number;
}

export interface TopPurchase {
  meal_id: string | number;
  image_url: string;
  title: string;
  total_quantity_purchased: number;
}

export interface ShoppingInsights {
  monthly_spend: number;
  orders_this_month: {
    count: number;
    average_days_between_orders: number;
  };
  total_savings: number;
  average_order_value: number;
}

export interface CategoryDistribution {
  name: string;
  pct: number;
}

export interface DashboardData {
  overview: {
    loyalty_points: number;
    store_credits: number;
  };
  recent_orders: RecentOrder[];
  shopping_insights: ShoppingInsights;
  category_distribution: CategoryDistribution[];
  top_purchases: TopPurchase[];
}
