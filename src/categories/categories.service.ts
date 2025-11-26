import { Injectable, NotFoundException } from '@nestjs/common';
import { Category } from './category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoriesService {
  private categories: Category[] = [
    new Category({
      id: 1,
      name: 'Electronics',
      slug: 'electronics',
      description: 'Phones, computers, tablets, and more',
      icon: 'computer',
      orderIndex: 1,
      adCount: 156,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
    new Category({
      id: 2,
      name: 'Vehicles',
      slug: 'vehicles',
      description: 'Cars, motorcycles, and parts',
      icon: 'directions_car',
      orderIndex: 2,
      adCount: 89,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
    new Category({
      id: 3,
      name: 'Real Estate',
      slug: 'real-estate',
      description: 'Houses, apartments, and land for sale or rent',
      icon: 'home',
      orderIndex: 3,
      adCount: 234,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
    new Category({
      id: 4,
      name: 'Furniture',
      slug: 'furniture',
      description: 'Home and office furniture',
      icon: 'chair',
      orderIndex: 4,
      adCount: 67,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
    new Category({
      id: 5,
      name: 'Jobs',
      slug: 'jobs',
      description: 'Job listings and opportunities',
      icon: 'work',
      orderIndex: 5,
      adCount: 312,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
    new Category({
      id: 6,
      name: 'Services',
      slug: 'services',
      description: 'Professional services and help',
      icon: 'handyman',
      orderIndex: 6,
      adCount: 145,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
  ];
  private idCounter = 7;

  private generateSlug(name: string): string {
    return name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  }

  findAll(): Category[] {
    return this.categories;
  }

  findActive(): Category[] {
    return this.categories.filter((c) => c.isActive);
  }

  findOne(id: number): Category {
    const category = this.categories.find((c) => c.id === id);
    if (!category) throw new NotFoundException(`Category ${id} not found`);
    return category;
  }

  findBySlug(slug: string): Category {
    const category = this.categories.find((c) => c.slug === slug);
    if (!category) throw new NotFoundException(`Category with slug ${slug} not found`);
    return category;
  }

  create(dto: CreateCategoryDto): Category {
    const category = new Category({
      ...dto,
      id: this.idCounter++,
      slug: this.generateSlug(dto.name),
      orderIndex: this.categories.length + 1,
      adCount: 0,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    this.categories.push(category);
    return category;
  }

  update(id: number, dto: CreateCategoryDto): Category {
    const category = this.findOne(id);
    Object.assign(category, dto, {
      slug: this.generateSlug(dto.name),
      updatedAt: new Date().toISOString(),
    });
    return category;
  }

  remove(id: number): void {
    const index = this.categories.findIndex((c) => c.id === id);
    if (index === -1) throw new NotFoundException(`Category ${id} not found`);
    this.categories.splice(index, 1);
  }
}
