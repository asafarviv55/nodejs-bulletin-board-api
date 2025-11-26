import { Injectable, NotFoundException } from '@nestjs/common';
import { Favorite, FavoriteAd, FavoriteCollection } from './favorite.entity';
import { CreateFavoriteDto } from './dto/create-favorite.dto';

@Injectable()
export class FavoritesService {
  private sampleAds: FavoriteAd[] = [
    new FavoriteAd({
      id: 1,
      title: 'iPhone 14 Pro Max - Like New',
      description: 'Excellent condition iPhone 14 Pro Max',
      price: 899.99,
      currency: 'USD',
      imageUrl: '/images/iphone14.jpg',
      categoryId: 1,
      categoryName: 'Electronics',
      location: 'New York, NY',
      postedAt: new Date().toISOString(),
      status: 'active',
    }),
    new FavoriteAd({
      id: 2,
      title: 'MacBook Pro 16"',
      description: 'Brand new MacBook Pro',
      price: 3499.00,
      currency: 'USD',
      imageUrl: '/images/macbook.jpg',
      categoryId: 1,
      categoryName: 'Electronics',
      location: 'San Francisco, CA',
      postedAt: new Date().toISOString(),
      status: 'active',
    }),
  ];

  private favorites: Favorite[] = [
    new Favorite({
      id: 1,
      userId: 1,
      adId: 1,
      ad: this.sampleAds[0],
      notes: 'Great deal!',
      createdAt: new Date().toISOString(),
    }),
    new Favorite({
      id: 2,
      userId: 1,
      adId: 2,
      ad: this.sampleAds[1],
      createdAt: new Date().toISOString(),
    }),
  ];

  private collections: FavoriteCollection[] = [
    new FavoriteCollection({
      id: 1,
      userId: 1,
      name: 'Wishlist',
      description: 'Items I want to buy',
      isPublic: false,
      favoriteCount: 2,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
  ];

  private favoriteIdCounter = 3;
  private collectionIdCounter = 2;

  getFavorites(userId: number): Favorite[] {
    return this.favorites.filter((f) => f.userId === userId);
  }

  getFavoritesByCollection(collectionId: number): Favorite[] {
    return this.favorites.filter((f) => f.userId === collectionId);
  }

  addFavorite(userId: number, dto: CreateFavoriteDto): Favorite {
    const ad = this.sampleAds.find((a) => a.id === dto.adId);
    if (!ad) throw new NotFoundException(`Ad ${dto.adId} not found`);

    const favorite = new Favorite({
      id: this.favoriteIdCounter++,
      userId,
      adId: dto.adId,
      ad,
      notes: dto.notes,
      createdAt: new Date().toISOString(),
    });
    this.favorites.push(favorite);
    return favorite;
  }

  removeFavorite(favoriteId: number): void {
    const index = this.favorites.findIndex((f) => f.id === favoriteId);
    if (index === -1) throw new NotFoundException(`Favorite ${favoriteId} not found`);
    this.favorites.splice(index, 1);
  }

  isFavorite(userId: number, adId: number): boolean {
    return this.favorites.some((f) => f.userId === userId && f.adId === adId);
  }

  getCollections(userId: number): FavoriteCollection[] {
    return this.collections.filter((c) => c.userId === userId);
  }

  createCollection(userId: number, name: string, description?: string): FavoriteCollection {
    const collection = new FavoriteCollection({
      id: this.collectionIdCounter++,
      userId,
      name,
      description,
      isPublic: false,
      favoriteCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    this.collections.push(collection);
    return collection;
  }
}
