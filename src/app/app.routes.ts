import { Routes } from '@angular/router';
import { CinemaComponent } from '../cinema/cinema';
import { CinemaDetailsComponent } from '../cinema-detail/cinema-detail';
import { FavouritesComponent } from '../favourites/cinema-favourites';
import { AccountComponent } from '../account/account';

export const routes: Routes = [
  { path: '', redirectTo: 'movies', pathMatch: 'full' },
  { path:'movies', component: CinemaComponent },
  { path: 'movies/:id', component: CinemaDetailsComponent },
  { path: 'series', component: CinemaComponent },
  { path: 'series/:id', component: CinemaDetailsComponent },
  { path: 'tv', component: CinemaComponent },
  { path: 'tv/:id', component: CinemaDetailsComponent },
  { path: 'favourites', component: FavouritesComponent },
  { path: 'account', component: AccountComponent },
  // { path: '**', component: NotFoundComponent }
];
