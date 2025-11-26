export class FavoriteAd {
  id: number;
  title: string;
  description: string;
  price: number;
  currency: string;
  imageUrl: string;
  categoryId: number;
  categoryName: string;
  location: string;
  postedAt: string;
  status: string;

  constructor(partial: Partial<FavoriteAd>) {
    Object.assign(this, partial);
  }
}

export class Favorite {
  id: number;
  userId: number;
  adId: number;
  ad: FavoriteAd;
  notes?: string;
  createdAt: string;

  constructor(partial: Partial<Favorite>) {
    Object.assign(this, partial);
  }
}

export class FavoriteCollection {
  id: number;
  userId: number;
  name: string;
  description?: string;
  isPublic: boolean;
  favoriteCount: number;
  createdAt: string;
  updatedAt: string;

  constructor(partial: Partial<FavoriteCollection>) {
    Object.assign(this, partial);
  }
}
