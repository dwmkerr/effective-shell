// Links to Effective Shell on Human Book, shared by the chapter lead and the
// navbar (docusaurus.config.js, which can't import TypeScript).
const BOOK_URL = 'https://humanbookproject.com/reader/effective-shell';

// Each link names what the reader asked for, in the Human Book reader's own
// parameters: listen=1 starts narration and chat=1 opens chat once the book loads.
const ACTION_PARAMS = {
  listen: { listen: '1' },
  chat: { chat: '1' },
  reader: {},
};

function humanBookUrl(action, campaign, chapter) {
  const params = new URLSearchParams({
    ...ACTION_PARAMS[action],
    utm_source: 'effective-shell',
    utm_medium: 'website',
    utm_campaign: campaign,
    utm_content: action,
  });
  if (chapter) params.set('utm_term', chapter);
  return `${BOOK_URL}?${params.toString()}`;
}

module.exports = { humanBookUrl };
