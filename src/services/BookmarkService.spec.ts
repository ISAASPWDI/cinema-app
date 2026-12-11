import { TestBed } from '@angular/core/testing';
import { BookmarkService } from './BookmarkService';
import { MessageService } from './MessageService';

describe('BookmarkService', () => {
  afterEach(() => vi.useRealTimers());

  it('announces when a title is added and removed', () => {
    const bookmarks = TestBed.inject(BookmarkService);
    const messages = TestBed.inject(MessageService);

    bookmarks.toggle(1);
    expect(messages.message()).toBe('"Interstellar" added to favourites');

    bookmarks.toggle(1);
    expect(messages.message()).toBe('"Interstellar" removed from favourites');
  });

  it('clears the message after the duration', () => {
    vi.useFakeTimers();
    const messages = TestBed.inject(MessageService);
    messages.showMessage('Hi', 1000);
    vi.advanceTimersByTime(999);
    expect(messages.message()).toBe('Hi');
    vi.advanceTimersByTime(1);
    expect(messages.message()).toBe('');
  });
});
