import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CinemaService } from '../services/CinemaService';
import { FavouritesComponent } from './cinema-favourites';

describe('FavouritesComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FavouritesComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  function titles(element: HTMLElement) {
    return [...element.querySelectorAll('h2')].map(h => h.textContent?.trim());
  }

  it('lists the bookmarked titles and removes one on click', async () => {
    const fixture = TestBed.createComponent(FavouritesComponent);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    expect(titles(element)).toEqual(['Inception', 'Spirited Away']);

    element.querySelector<HTMLButtonElement>('button[aria-label="Remove Inception from favourites"]')!.click();
    await fixture.whenStable();
    expect(titles(element)).toEqual(['Spirited Away']);
  });

  it('shows an empty state', async () => {
    const service = TestBed.inject(CinemaService);
    service.movies.update(movies => movies.map(m => ({ ...m, bookmarked: false })));
    const fixture = TestBed.createComponent(FavouritesComponent);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('You have no favourites yet.');
  });
});
