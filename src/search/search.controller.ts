import { Controller, Get, Post, Delete, Body, Param, Query, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { SearchService } from './search.service';
import { SaveSearchDto } from './dto/save-search.dto';
import { ApiResponse } from '../common/api-response';
import { SearchResponse, SavedSearch, SearchFilters, SortOption, SortOrder, ItemCondition, PostedWithin } from './search.entity';

@ApiTags('search')
@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Get()
  @ApiOperation({ summary: 'Search ads with filters' })
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'pageSize', required: false })
  @ApiQuery({ name: 'keyword', required: false })
  @ApiQuery({ name: 'categoryId', required: false })
  @ApiQuery({ name: 'minPrice', required: false })
  @ApiQuery({ name: 'maxPrice', required: false })
  @ApiQuery({ name: 'location', required: false })
  @ApiQuery({ name: 'sortBy', required: false, enum: SortOption })
  @ApiQuery({ name: 'sortOrder', required: false, enum: SortOrder })
  @ApiQuery({ name: 'condition', required: false, enum: ItemCondition })
  @ApiQuery({ name: 'postedWithin', required: false, enum: PostedWithin })
  search(
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
    @Query('keyword') keyword?: string,
    @Query('categoryId') categoryId?: string,
    @Query('minPrice') minPrice?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('location') location?: string,
    @Query('sortBy') sortBy?: SortOption,
    @Query('sortOrder') sortOrder?: SortOrder,
    @Query('condition') condition?: ItemCondition,
    @Query('postedWithin') postedWithin?: PostedWithin,
  ): ApiResponse<SearchResponse> {
    const filters: SearchFilters = {
      keyword,
      categoryId: categoryId ? parseInt(categoryId, 10) : undefined,
      minPrice: minPrice ? parseFloat(minPrice) : undefined,
      maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
      location,
      sortBy,
      sortOrder,
      condition,
      postedWithin,
    };

    const pageNum = page ? parseInt(page, 10) : 1;
    const pageSizeNum = pageSize ? parseInt(pageSize, 10) : 20;

    return ApiResponse.success(this.searchService.search(filters, pageNum, pageSizeNum));
  }

  @Get('saved/:userId')
  @ApiOperation({ summary: 'Get saved searches for a user' })
  getSavedSearches(@Param('userId', ParseIntPipe) userId: number): ApiResponse<SavedSearch[]> {
    return ApiResponse.success(this.searchService.getSavedSearches(userId));
  }

  @Post('saved')
  @ApiOperation({ summary: 'Save a search' })
  saveSearch(@Body() dto: SaveSearchDto): ApiResponse<SavedSearch> {
    return ApiResponse.success(
      this.searchService.saveSearch(dto.userId, dto.name, dto.filters, dto.emailNotifications || false),
    );
  }

  @Delete('saved/:searchId')
  @ApiOperation({ summary: 'Delete a saved search' })
  deleteSavedSearch(@Param('searchId', ParseIntPipe) searchId: number): { success: boolean; message: string } {
    this.searchService.deleteSavedSearch(searchId);
    return { success: true, message: 'Saved search deleted successfully' };
  }
}
