export interface WorkflowNode {
  id: string;
  label: string;
  type: 'trigger' | 'action' | 'filter' | 'integration';
  icon: string;
  status: 'idle' | 'running' | 'success' | 'error';
  config?: string;
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  active: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
  growth: string;
}

export interface MetricItem {
  id: string;
  label: string;
  value: string;
  trend: string;
  isPositive: boolean;
}

export interface FeatureCard {
  id: string;
  title: string;
  description: string;
  badge: string;
  icon: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  priceMonthly: number;
  priceAnnually: number;
  description: string;
  features: string[];
  ctaText: string;
  popular: boolean;
}
