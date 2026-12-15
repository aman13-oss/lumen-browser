import { describe, expect, test } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { EmptyState } from '../src/features/pages/EmptyState';

describe('browser library accessibility', () => {
  test('empty results expose an accessible status', () => {
    const markup = renderToStaticMarkup(
      <EmptyState
        icon={<span>Icon</span>}
        title="No matching downloads"
        description="Try another search."
      />
    );

    expect(markup).toContain('role="status"');
    expect(markup).toContain('No matching downloads');
    expect(markup).toContain('Try another search.');
  });

  test('decorative empty-state icon is hidden from assistive technology', () => {
    const markup = renderToStaticMarkup(
      <EmptyState
        icon={<span>Icon</span>}
        title="No bookmarks"
        description="Save a page to get started."
      />
    );

    expect(markup).toContain('aria-hidden="true"');
  });
});
