const CONTENT = {
  meta: {
    title: 'Build with AI 2026 — GDG Manila Resources',
    description: 'Essential links, codelabs, and resources for Build with AI 2026: Break the Pattern — GDG Manila',
  },
  hero: {
    badge: 'GDG Manila',
    heading: 'Build with AI 2026',
    intro: 'Break the Pattern — DAY 1',
    details: [
      { type: 'p', text: "Join us for an exhilarating kickoff to our Build with AI Manila 2026 Series! Dive into 'Build with AI 2026: Break the Pattern' where developers and builders from various domains converge to innovate and break new ground." },
      { type: 'p', text: "In special partnership with WTM International Women's Day, this session focuses on challenging the status quo and harnessing AI and Cloud technologies to create inclusive, scalable solutions. Whether you're a seasoned developer ready to tackle complex AI implementations or a builder with a creative, real-world problem to solve, this event is your stage." },
      { type: 'p', text: 'Experience a blend of:' },
      { type: 'ul', items: [
        'Enlightening Talks: Re-imagining the role of AI in our daily workflows.',
        'Hands-on Workshops: Bridging the gap between design thinking and AI logic.',
        'Inspiring Discussions: Pushing the boundaries of what\'s possible in the Manila tech ecosystem.',
      ]},
      { type: 'p', text: "Connect with like-minded individuals, explore live demos, and get inspired to bring your greatest ideas to life. Don't miss out on this opportunity to be a part of the Next-Gen Builder community." },
      { type: 'p', text: "Reserve your spot now and let's break the pattern together! #NextGenBuilders #BuildwithAIManila2026 #GDGManila" },
    ],
  },

  gcloudSetup: {
    label: '01 — Google Cloud CLI Setup',
    title: 'Set up the Google Cloud CLI',
    desc: 'Install and configure the Google Cloud CLI so you can interact with Google Cloud services from your terminal.',
    steps: [
      {
        title: 'Download & install the Google Cloud CLI',
        sub: 'Follow the instructions for your operating system.',
        linkText: 'Install guide',
        linkUrl: 'https://cloud.google.com/sdk/docs/install',
      },
      {
        title: 'Run gcloud init',
        sub: 'Initialize the CLI and configure your account settings.',
        linkText: 'Initializing the CLI',
        linkUrl: 'https://cloud.google.com/sdk/docs/initializing',
      },
      {
        title: 'Authenticate with your Google account',
        sub: "Log in so gcloud can access your project's resources.",
        linkText: 'gcloud auth login',
        linkUrl: 'https://cloud.google.com/sdk/gcloud/reference/auth/login',
      },
      {
        title: 'Set your default project',
        sub: 'Configure the project that gcloud commands will use by default.',
        linkText: 'gcloud config set',
        linkUrl: 'https://cloud.google.com/sdk/gcloud/reference/config/set',
      },
    ],
    badge: {
      text: 'CLI configured!',
      sub: 'Google Cloud CLI is ready to use.',
    },
  },

  antigravity: {
    label: '02 — Google Antigravity',
    title: 'Google Antigravity',
    desc: 'Set up Google Antigravity — the next-generation agentic AI coding assistant powered by Gemini.',
    steps: [
      {
        title: 'Download & install Antigravity',
        sub: 'Get the latest version of Antigravity for your system.',
        linkText: 'Download Antigravity',
        linkUrl: 'https://antigravity.google/download',
      },
      {
        title: 'Complete the Antigravity quickstart codelab',
        sub: 'Follow the guided codelab to set up and explore Antigravity.',
        linkText: 'Start codelab',
        linkUrl: 'https://codelabs.developers.google.com/getting-started-google-antigravity?hl=en#0',
      },
    ],
    badge: {
      text: 'Antigravity ready!',
      sub: "You're set to build with AI.",
    },
  },

  community: {
    label: '03 — Community',
    title: 'GDG Manila',
    desc: 'Stay connected with the community.',
    links: [
      { name: 'Page', url: 'https://gdg.community.dev/gdg-manila/', icon: 'globe' },
      { name: 'LinkedIn', url: 'https://www.linkedin.com/company/gdg-manila', icon: 'linkedin' },
      { name: 'Facebook', url: 'https://www.facebook.com/gdgmanilaph', icon: 'facebook' },
      { name: 'Instagram', url: 'https://www.instagram.com/gdgmanila/', icon: 'instagram' },
    ],
  },

  footer: {
    line1: 'Build with AI 2026: Break the Pattern',
    line2: 'Google Developer Groups Manila',
  },
}
