import { TestBed } from '@angular/core/testing';
import { CinemaService, movies_dummy } from './CinemaService';

describe('CinemaService', () => {
  let service: CinemaService;

  beforeEach(() => {
    service = TestBed.inject(CinemaService);
  });

  it('toggles bookmarked back and forth without mutating the data', () => {
    expect(service.getCinemaById(1)?.bookmarked).toBe(false);
    expect(service.toggleBookmark(1)?.bookmarked).toBe(true);
    expect(service.toggleBookmark(1)?.bookmarked).toBe(false);
    expect(movies_dummy.find(m => m.id === 1)?.bookmarked).toBe(false);
  });

  it('keeps favourites in sync with the bookmarks', () => {
    const before = service.favourites().map(m => m.id);
    service.toggleBookmark(1);
    expect(service.favourites().map(m => m.id)).toEqual([1, ...before].sort((a, b) => a - b));
    service.toggleBookmark(1);
    expect(service.favourites().map(m => m.id)).toEqual(before);
  });

  it('filters by media type', () => {
    expect(service.allMoviesByType('Series').map(m => m.title)).toEqual(['Breaking Bad']);
  });

  it('returns undefined for an unknown id', () => {
    expect(service.getCinemaById(999)).toBeUndefined();
    expect(service.toggleBookmark(999)).toBeUndefined();
  });
});
