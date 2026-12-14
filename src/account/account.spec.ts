import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CinemaService } from '../services/CinemaService';
import { MessageService } from '../services/MessageService';
import { AccountComponent } from './account';

describe('AccountComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  function stat(element: HTMLElement, label: string) {
    const term = [...element.querySelectorAll('dt')].find(dt => dt.textContent?.trim() === label);
    return term?.nextElementSibling?.textContent?.trim();
  }

  it('shows the profile and the stats of the current favourites', async () => {
    const fixture = TestBed.createComponent(AccountComponent);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('h2')?.textContent).toContain('Guest User');
    expect(stat(element, 'Favourites')).toBe('2');

    TestBed.inject(CinemaService).toggleBookmark(6);
    await fixture.whenStable();
    expect(stat(element, 'Favourites')).toBe('3');
    expect(stat(element, 'Movies · Series · TV')).toBe('2 · 1 · 0');
  });

  it('edits the display name and ignores blank names', async () => {
    const fixture = TestBed.createComponent(AccountComponent);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    element.querySelector<HTMLButtonElement>('button[aria-label="Edit display name"]')!.click();
    await fixture.whenStable();
    const input = element.querySelector<HTMLInputElement>('#account-name')!;

    input.value = '   ';
    element.querySelector('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    expect(element.querySelector('#account-name')).not.toBeNull();

    input.value = 'Jane Doe';
    element.querySelector('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    expect(element.querySelector('h2')?.textContent).toContain('Jane Doe');
    expect(element.textContent).toContain('JD');
    expect(TestBed.inject(MessageService).message()).toBe('Profile updated');
  });
});
