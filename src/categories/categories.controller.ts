import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { ApiResponse } from '../common/api-response';
import { Category } from './category.entity';

@ApiTags('categories')
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Get('list')
  @ApiOperation({ summary: 'Get all categories' })
  findAll(): ApiResponse<Category[]> {
    return ApiResponse.success(this.categoriesService.findAll());
  }

  @Get('active')
  @ApiOperation({ summary: 'Get active categories' })
  findActive(): ApiResponse<Category[]> {
    return ApiResponse.success(this.categoriesService.findActive());
  }

  @Get('slug/:slug')
  @ApiOperation({ summary: 'Get category by slug' })
  findBySlug(@Param('slug') slug: string): ApiResponse<Category> {
    return ApiResponse.success(this.categoriesService.findBySlug(slug));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get category by ID' })
  findOne(@Param('id', ParseIntPipe) id: number): ApiResponse<Category> {
    return ApiResponse.success(this.categoriesService.findOne(id));
  }

  @Post()
  @ApiOperation({ summary: 'Create a new category' })
  create(@Body() dto: CreateCategoryDto): ApiResponse<Category> {
    return ApiResponse.success(this.categoriesService.create(dto));
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a category' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateCategoryDto): ApiResponse<Category> {
    return ApiResponse.success(this.categoriesService.update(id, dto));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a category' })
  remove(@Param('id', ParseIntPipe) id: number): { success: boolean; message: string } {
    this.categoriesService.remove(id);
    return { success: true, message: 'Category deleted successfully' };
  }
}
