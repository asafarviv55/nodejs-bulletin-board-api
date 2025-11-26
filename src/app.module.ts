import { Module } from '@nestjs/common';
import { CategoriesModule } from './categories/categories.module';
import { SearchModule } from './search/search.module';
import { FavoritesModule } from './favorites/favorites.module';
import { MessagesModule } from './messages/messages.module';
import { ProfilesModule } from './profiles/profiles.module';

@Module({
  imports: [
    CategoriesModule,
    SearchModule,
    FavoritesModule,
    MessagesModule,
    ProfilesModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
