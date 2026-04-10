export interface Asset {
  id?: number;
  name: string;
  category: string;
  value: number;
  purchase_date: string;
  warranty:string;
  status:string;
  is_assigned: boolean;
}