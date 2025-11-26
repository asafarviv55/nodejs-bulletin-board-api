export class Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  icon: string;
  parentId?: number;
  orderIndex: number;
  adCount: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;

  constructor(partial: Partial<Category>) {
    Object.assign(this, partial);
  }
}
