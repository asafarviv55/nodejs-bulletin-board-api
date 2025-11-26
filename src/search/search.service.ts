import { Injectable, NotFoundException } from '@nestjs/common';
import { SearchResult, SearchResponse, SavedSearch, SearchFilters, ItemCondition, SortOption, SortOrder, PostedWithin } from './search.entity';

@Injectable()
export class SearchService {
  private searchResults: SearchResult[] = [
    new SearchResult({
      id: 1,
      title: 'iPhone 14 Pro Max - Like New',
      description: 'Excellent condition iPhone 14 Pro Max, 256GB, Space Black',
      price: 899.99,
      currency: 'USD',
      imageUrl: '/images/iphone14.jpg',
      categoryId: 1,
      categoryName: 'Electronics',
      location: 'New York, NY',
      condition: ItemCondition.LIKE_NEW,
      sellerName: 'John D.',
      sellerId: 1,
      sellerRating: 4.8,
      postedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      viewCount: 245,
      favoriteCount: 32,
      isFeatured: true,
    }),
    new SearchResult({
      id: 2,
      title: 'MacBook Pro 16" M3 Max',
      description: 'Brand new MacBook Pro with M3 Max chip, 36GB RAM, 1TB SSD',
      price: 3499.00,
      currency: 'USD',
      imageUrl: '/images/macbook.jpg',
      categoryId: 1,
      categoryName: 'Electronics',
      location: 'San Francisco, CA',
      condition: ItemCondition.NEW,
      sellerName: 'Tech Store',
      sellerId: 2,
      sellerRating: 4.9,
      postedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      viewCount: 567,
      favoriteCount: 89,
      isFeatured: true,
    }),
    new SearchResult({
      id: 3,
      title: '2021 Toyota Camry SE',
      description: 'Low mileage Toyota Camry, one owner, excellent condition',
      price: 24500.00,
      currency: 'USD',
      imageUrl: '/images/camry.jpg',
      categoryId: 2,
      categoryName: 'Vehicles',
      location: 'Los Angeles, CA',
      condition: ItemCondition.GOOD,
      sellerName: 'Mike Auto',
      sellerId: 3,
      sellerRating: 4.7,
      postedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      viewCount: 423,
      favoriteCount: 56,
      isFeatured: false,
    }),
    new SearchResult({
      id: 4,
      title: 'Modern 2BR Apartment - Downtown',
      description: 'Beautiful 2 bedroom apartment in downtown, hardwood floors',
      price: 2500.00,
      currency: 'USD',
      imageUrl: '/images/apartment.jpg',
      categoryId: 3,
      categoryName: 'Real Estate',
      location: 'Chicago, IL',
      condition: ItemCondition.GOOD,
      sellerName: 'Property Group',
      sellerId: 4,
      sellerRating: 4.5,
      postedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      viewCount: 890,
      favoriteCount: 124,
      isFeatured: true,
    }),
    new SearchResult({
      id: 5,
      title: 'IKEA Sectional Sofa',
      description: 'Gray sectional sofa in great condition, very comfortable',
      price: 450.00,
      currency: 'USD',
      imageUrl: '/images/sofa.jpg',
      categoryId: 4,
      categoryName: 'Furniture',
      location: 'Seattle, WA',
      condition: ItemCondition.GOOD,
      sellerName: 'Sarah M.',
      sellerId: 5,
      sellerRating: 4.6,
      postedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      viewCount: 156,
      favoriteCount: 23,
      isFeatured: false,
    }),
  ];

  private savedSearches: SavedSearch[] = [];
  private savedSearchIdCounter = 1;

  search(filters: SearchFilters, page: number, pageSize: number): SearchResponse {
    let results = [...this.searchResults];

    if (filters.keyword) {
      const keyword = filters.keyword.toLowerCase();
      results = results.filter(
        (r) =>
          r.title.toLowerCase().includes(keyword) ||
          r.description.toLowerCase().includes(keyword),
      );
    }

    if (filters.categoryId) {
      results = results.filter((r) => r.categoryId === filters.categoryId);
    }

    if (filters.minPrice !== undefined) {
      const minPrice = filters.minPrice;
      results = results.filter((r) => r.price >= minPrice);
    }

    if (filters.maxPrice !== undefined) {
      const maxPrice = filters.maxPrice;
      results = results.filter((r) => r.price <= maxPrice);
    }

    if (filters.location) {
      const location = filters.location.toLowerCase();
      results = results.filter((r) => r.location.toLowerCase().includes(location));
    }

    if (filters.condition) {
      results = results.filter((r) => r.condition === filters.condition);
    }

    if (filters.postedWithin) {
      const now = new Date();
      let cutoff: Date;
      switch (filters.postedWithin) {
        case PostedWithin.LAST_24_HOURS:
          cutoff = new Date(now.getTime() - 24 * 60 * 60 * 1000);
          break;
        case PostedWithin.LAST_7_DAYS:
          cutoff = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          break;
        case PostedWithin.LAST_30_DAYS:
          cutoff = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
          break;
        case PostedWithin.LAST_90_DAYS:
          cutoff = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
          break;
      }
      results = results.filter((r) => new Date(r.postedAt) >= cutoff);
    }

    if (filters.sortBy) {
      const order = filters.sortOrder === SortOrder.ASC ? 1 : -1;
      switch (filters.sortBy) {
        case SortOption.PRICE:
          results.sort((a, b) => (a.price - b.price) * order);
          break;
        case SortOption.DATE:
          results.sort((a, b) => (new Date(a.postedAt).getTime() - new Date(b.postedAt).getTime()) * order);
          break;
        case SortOption.POPULARITY:
          results.sort((a, b) => (a.viewCount - b.viewCount) * order);
          break;
      }
    }

    const total = results.length;
    const totalPages = Math.ceil(total / pageSize);
    const start = (page - 1) * pageSize;
    const paginatedResults = results.slice(start, start + pageSize);

    return {
      results: paginatedResults,
      total,
      page,
      pageSize,
      totalPages,
    };
  }

  getSavedSearches(userId: number): SavedSearch[] {
    return this.savedSearches.filter((s) => s.userId === userId);
  }

  saveSearch(userId: number, name: string, filters: SearchFilters, emailNotifications: boolean): SavedSearch {
    const savedSearch = new SavedSearch({
      id: this.savedSearchIdCounter++,
      userId,
      name,
      filters,
      emailNotifications,
      createdAt: new Date().toISOString(),
    });
    this.savedSearches.push(savedSearch);
    return savedSearch;
  }

  deleteSavedSearch(searchId: number): void {
    const index = this.savedSearches.findIndex((s) => s.id === searchId);
    if (index === -1) throw new NotFoundException(`Saved search ${searchId} not found`);
    this.savedSearches.splice(index, 1);
  }
}
