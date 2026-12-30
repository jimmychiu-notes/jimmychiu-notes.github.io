/* The list of posts. The tag is only a label. To add a post: copy why-would-i-help-you.html, then add one entry at the TOP of this list. */
window.POSTS = [
  {
    title: "I Used to Pretend I Understood",
    date: "2027-01-07",
    tag: "Manager",
    summary: "When I first became a manager, I sometimes pretended to understand things I didn&rsquo;t. The considerate-sounding reason I gave myself, and what it was really hiding.",
    url: "i-used-to-pretend-i-understood.html"
  },
  {
    title: "Hiring Was Never a Gut Feeling. It Was Understanding.",
    date: "2027-01-05",
    tag: "Manager",
    summary: "Someone who works in recruiting asked me about my hiring strategy, and I could not answer. What I found when I took my gut feeling apart, and what it still could not measure.",
    url: "hiring-was-never-a-gut-feeling.html"
  },
  {
    title: "I Want You to Succeed, No Matter Which Side You Are On",
    date: "2026-12-31",
    tag: "Manager",
    summary: "The conversations that went further were the ones where I could help the person in front of me. How my first question changed, and why the same habit works with my team and my kids.",
    url: "i-want-you-to-succeed.html"
  },
  {
    title: "I Got the Equipment, but I Decided to Put It Outside My Lab",
    date: "2026-12-29",
    tag: "Manager",
    summary: "My team got new equipment and had no space for it. How I looked for a win for three teams, and what happened when nobody was left to keep an eye on it.",
    url: "i-had-nowhere-to-put-it.html"
  },
  {
    title: "Do You Accept &ldquo;We&rsquo;ve Always Done It This Way&rdquo;?",
    date: "2026-12-24",
    tag: "Manager",
    summary: "My books were always a step behind, and the answer was that this site had always worked this way. What happened when I kept asking.",
    url: "weve-always-done-it-this-way.html"
  },
  {
    title: "The Kid in the Middle",
    date: "2026-12-22",
    tag: "Father",
    summary: "I grew up as the quiet middle kid, watching from the side. Years later, a tense family dinner showed me what that habit is for, and what it means for anyone stepping into the middle as a manager.",
    url: "the-kid-in-the-middle.html"
  },
  {
    title: "Following Where Resources Flow",
    date: "2026-12-17",
    tag: "Manager",
    summary: "I could not get headcount. What helped my team instead was a favor I never counted as a plan.",
    url: "following-where-resources-flow.html"
  },
  {
    title: "Do You Want Me to Step In, or Try It Yourself?",
    date: "2026-12-15",
    tag: "Manager",
    summary: "I was about to solve a problem myself. What I did instead, and the two layers of safety net that helped someone on my team jump in.",
    url: "step-in-or-try-it-yourself.html"
  },
  {
    title: "The Interview Question I Couldn&rsquo;t Answer",
    date: "2026-12-10",
    tag: "Manager",
    summary: "I could not answer one question in my manager interview. What I learned about turning scattered contributions into something others can see.",
    url: "the-interview-question-i-couldnt-answer.html"
  },
  {
    title: "Don&rsquo;t Take Your Hardest Workers for Granted",
    date: "2026-12-08",
    tag: "Father",
    summary: "My son said he was tired. My first answer was wrong, and the question I asked the next day taught me something about the people on my team who always take on more.",
    url: "dont-take-hardest-workers-for-granted.html"
  },
  {
    title: "Why would I help you?",
    date: "2026-12-03",
    tag: "Army",
    summary: "My first leadership lesson came from a fellow platoon leader who refused to help me, and it started with watching before asking.",
    url: "why-would-i-help-you.html"
  },
  {
    title: "Working Notes: seven notes on resources, information and getting work to move",
    date: "2026-11-30",
    tag: "Notes",
    summary: "Written from experience in material development, for anyone building something with other people. Includes the team flywheel.",
    url: "notes.html"
  }
];

window.renderPosts = function (el, opts) {
  opts = opts || {};
  var posts = window.POSTS.slice();
  if (opts.tag && opts.tag !== "All") { posts = posts.filter(function (p) { return p.tag === opts.tag; }); }
  if (opts.limit) { posts = posts.slice(0, opts.limit); }
  if (!posts.length) { el.innerHTML = '<li class="empty">Nothing here yet.</li>'; return; }
  el.innerHTML = posts.map(function (p) {
    var d = new Date(p.date + "T12:00:00");
    var ds = d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
    return '<li><a class="card" href="' + p.url + '"><p class="meta"><b>' + p.tag + '</b> &middot; ' + ds + '</p>' +
      '<h3>' + p.title + '</h3><p>' + p.summary + '</p></a></li>';
  }).join("");
};
