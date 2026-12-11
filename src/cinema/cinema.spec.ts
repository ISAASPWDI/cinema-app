import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { CinemaComponent } from './cinema';

describe('CinemaComponent search', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CinemaComponent],
      providers: [provideRouter([{ path: 'movies', component: CinemaComponent }])],
    }).compileComponents();
    await TestBed.inject(Router).navigateByUrl('/movies');
  });

  function cardTitles(element: HTMLElement) {
    return [...element.querySelectorAll('article')].map(card => card.querySelector('h3')?.textContent?.trim());
  }

  async function type(fixture: ReturnType<typeof TestBed.createComponent<CinemaComponent>>, value: string) {
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input[type="search"]');
    input.value = value;
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  }

  it('filters the catalog of the current type as the user types', async () => {
    const fixture = TestBed.createComponent(CinemaComponent);
    await fixture.whenStable();
    expect(cardTitles(fixture.nativeElement)).toHaveLength(5);

    await type(fixture, 'nolan');
    expect(cardTitles(fixture.nativeElement)).toEqual(['Interstellar', 'Inception', 'The Dark Knight']);
    expect(fixture.nativeElement.textContent).toContain('3 titles');
  });

  it('shows a message when nothing matches', async () => {
    const fixture = TestBed.createComponent(CinemaComponent);
    await type(fixture, 'zzz');
    expect(fixture.nativeElement.textContent).toContain('No results for "zzz".');
  });
});
