import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MessageService } from '../services/MessageService';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders the primary navigation', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const links = [...fixture.nativeElement.querySelectorAll('nav a')].map((a: Element) => a.getAttribute('aria-label'));
    expect(links).toEqual(['Home', 'Movies', 'Series', 'TV', 'Favourites', 'Account']);
  });

  it('shows the toast while there is a message', async () => {
    const fixture = TestBed.createComponent(App);
    TestBed.inject(MessageService).showMessage('Saved');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('[role="status"]')?.textContent).toContain('Saved');
  });
});
