// ─────────────────────────────────────────────────────────────
//  Your details: name, GitHub account, contact list and light-bulb ideas.
// ─────────────────────────────────────────────────────────────
export const PROFILE = {
  name: 'Idea Desk',              // shown top-left
  tagline: 'A maker full of ideas',
  githubUser: 'lhy4290',          // used for the GitHub links and the repo cards
  homeLink: 'https://lhy4290.github.io/', // where the top-right "GitHub" button goes

  // Shown in the envelope. k = label, v = text shown, href = link, c = card color.
  // copy: true adds a "Copy" button instead of a link arrow.
  contacts: [
    { k: 'Email', v: 'iris.liu4290@gmail.com', href: 'mailto:iris.liu4290@gmail.com', c: '#ffd3e6', copy: true },
    { k: 'LinkedIn', v: 'linkedin.com/in/heng-yu-liu', href: 'https://www.linkedin.com/in/heng-yu-liu', c: '#d8ecff' },
    { k: 'GitHub', v: 'github.com/lhy4290', href: 'https://github.com/lhy4290', c: '#e6dcff' },
    { k: 'Website', v: 'lhy4290.github.io', href: 'https://lhy4290.github.io/', c: '#c9f7ea' },
    { k: 'Online CV', v: 'lhy4290.github.io/Portfolio', href: 'https://lhy4290.github.io/Portfolio/LIUHENGYU.html', c: '#fff2a8' },
  ],

  // The light bulb on the desk shows one of these each time it is clicked.
  ideas: [
    'A calendar that records the color of your mood',
    'Turn my daily coffee into a data poster',
    'A 3D virtual exhibition you can walk around',
    'A tiny tool that names your houseplants',
    'Auto-arrange travel photos into a collage zine',
    'A web page where sound paints pictures',
    'A sticker set of cat expressions',
    'Turn the books I read each week into a bookshelf wall'
  ]
};
