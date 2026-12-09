# Jimmy Chiu: Working Notes

Static site, no build step. Hosted with GitHub Pages. All files sit in one folder.

- `index.html`: home page (About, Blog, Talks, Contact)
- `blog.html`: all posts
- `why-would-i-help-you.html`: a post (one HTML file per post)
- `notes.html`: the seven working notes (long page)
- `style.css`: shared styles
- `posts.js`: the list of posts

## Add a new post
1. Copy `why-would-i-help-you.html` to `your-new-title.html`, then change the title, date, text.
2. Add one entry at the TOP of the list in `posts.js` (title, date, tag, summary, url).
3. Commit. GitHub Pages updates in about a minute.
