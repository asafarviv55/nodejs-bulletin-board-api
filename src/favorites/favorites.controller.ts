import { Controller, Get, Post, Delete, Body, Param, ParseIntPipe, Req } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { FavoritesService } from './favorites.service';
import { CreateFavoriteDto, CreateCollectionDto } from './dto/create-favorite.dto';
import { ApiResponse } from '../common/api-response';
import { Favorite, FavoriteCollection } from './favorite.entity';

@ApiTags('favorites')
@Controller('favorites')
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get user favorites' })
  getFavorites(@Param('userId', ParseIntPipe) userId: number): ApiResponse<Favorite[]> {
    return ApiResponse.success(this.favoritesService.getFavorites(userId));
  }

  @Get('collection/:collectionId')
  @ApiOperation({ summary: 'Get favorites by collection' })
  getFavoritesByCollection(@Param('collectionId', ParseIntPipe) collectionId: number): ApiResponse<Favorite[]> {
    return ApiResponse.success(this.favoritesService.getFavoritesByCollection(collectionId));
  }

  @Get('check/:userId/:adId')
  @ApiOperation({ summary: 'Check if ad is favorite' })
  isFavorite(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('adId', ParseIntPipe) adId: number,
  ): ApiResponse<boolean> {
    return ApiResponse.success(this.favoritesService.isFavorite(userId, adId));
  }

  @Post()
  @ApiOperation({ summary: 'Add to favorites' })
  addFavorite(@Body() dto: CreateFavoriteDto, @Req() req: any): ApiResponse<Favorite> {
    const userId = req.user?.id || 1;
    return ApiResponse.success(this.favoritesService.addFavorite(userId, dto));
  }

  @Delete(':favoriteId')
  @ApiOperation({ summary: 'Remove from favorites' })
  removeFavorite(@Param('favoriteId', ParseIntPipe) favoriteId: number): { success: boolean; message: string } {
    this.favoritesService.removeFavorite(favoriteId);
    return { success: true, message: 'Favorite removed successfully' };
  }

  @Get('collections/:userId')
  @ApiOperation({ summary: 'Get user collections' })
  getCollections(@Param('userId', ParseIntPipe) userId: number): ApiResponse<FavoriteCollection[]> {
    return ApiResponse.success(this.favoritesService.getCollections(userId));
  }

  @Post('collections')
  @ApiOperation({ summary: 'Create a collection' })
  createCollection(@Body() dto: CreateCollectionDto): ApiResponse<FavoriteCollection> {
    return ApiResponse.success(this.favoritesService.createCollection(dto.userId, dto.name, dto.description));
  }
}
