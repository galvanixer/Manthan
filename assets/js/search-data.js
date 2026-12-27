// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/Manthan/";
    },
  },{id: "nav-blog",
          title: "Blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/Manthan/blog/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "Papers and preprints, newest first.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/Manthan/publications/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Curriculum vitae and research profile of Tanul Gupta.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/Manthan/cv/";
          },
        },{id: "post-equations-code-and-figures-in-an-article",
        
          title: "Equations, code and figures in an article",
        
        description: "A look at how the parts of a technical article appear on the page.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/Manthan/blog/2026/what-an-article-can-hold/";
          
        },
      },{id: "post-how-to-add-an-article-to-this-site",
        
          title: "How to add an article to this site",
        
        description: "One text file per article. The page, the card and the listing are made for you.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/Manthan/blog/2026/how-to-add-an-article/";
          
        },
      },{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/Manthan/assets/pdf/GuptaTanul_CV.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%74%61%6E%75%6C%67%75%70%74%61%31%32%33@%6F%75%74%6C%6F%6F%6B.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/galvanixer", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/tanulgupta123", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/TanulGupta", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/Manthan/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
