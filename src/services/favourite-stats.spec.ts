import { movies_dummy } from './CinemaService';
import { favouriteStats } from './favourite-stats';

describe('favouriteStats', () => {
  it('summarises the favourites by type, genre and rating', () => {
    const favourites = movies_dummy.filter(movie => [1, 2, 6].includes(movie.id));
    expect(favouriteStats(favourites)).toEqual({
      total: 3,
      byType: { Movies: 2, Series: 1, Tv: 0 },
      topGenre: 'Sci-Fi',
      averageRating: 9,
    });
  });

  it('returns empty values without favourites', () => {
    expect(favouriteStats([])).toEqual({
      total: 0,
      byType: { Movies: 0, Series: 0, Tv: 0 },
      topGenre: null,
      averageRating: null,
    });
  });
});
