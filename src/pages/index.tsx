import React from 'react';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import TerminalPreview from '../components/TerminalPreview';
import CommandLine from '../components/TerminalPreview/command-line.svg';
import ShellExpansion from '../components/TerminalPreview/shell-expansion.svg';
import Pipelines from '../components/TerminalPreview/pipelines.svg';
import styles from './index.module.css';

function HeroSection() {
  return (
    <header className={styles.heroBanner}>
      <div className={styles.heroContent}>
        <div className={styles.heroText}>
          <h2 className={styles.heroTitle}>Effective Shell</h2>
          <p className={styles.heroSubtitle}>
            The hands-on guide for developers who want to master the command
            line and build a fast, flexible, and portable development environment.
          </p>
          <p className={styles.heroSubtitle}>
            This isn't a tour of shell commands. It's a blueprint for creating
            workflows that scale across machines, teams, and projects. By the
            end, your shell won't just be a tool; it'll be an extension of your
            thinking.
          </p>
          <div className={styles.buttons}>
            <Link
              className={styles.buttonPrimary}
              to="/introduction/">
              Read for Free
            </Link>
            <Link
              className={styles.buttonSecondary}
              data-book-cta="home-hero-button"
              href="https://amzn.to/4ho0F91">
              Amazon
            </Link>
            <Link
              className={styles.buttonSecondary}
              data-book-cta="home-hero-button"
              href="https://nostarch.com/effective-shell">
              No Starch
            </Link>
          </div>
        </div>
        <div className={styles.heroImage}>
          <a href="https://amzn.to/4ho0F91" data-book-cta="home-hero-cover">
            <img
              className={styles.bookCover}
              src="/images/es-cover-3d.png"
              alt="Effective Shell Book Cover"
            />
          </a>
        </div>
      </div>
    </header>
  );
}

function FeatureSection() {
  const features = [
    {
      id: 'command-line',
      title: 'Fly on the command line',
      description:
        'Use keyboard shortcuts to move through long commands, fix mistakes and search your history.',
      href: '/part-1-core-skills/fly-on-the-command-line/',
      link: 'Learn the shortcuts',
      Preview: CommandLine,
      demoDescription:
        'In Bash, Ctrl+A moves the cursor to the start of a command and Ctrl+E moves it to the end.',
    },
    {
      id: 'understand-your-ai',
      title: 'Understand your AI',
      description:
        'See how quotes, wildcards and pipes affect what the shell runs.',
      href: '/part-6-advanced-techniques/understanding-shell-expansion/',
      link: 'Understand shell expansion',
      Preview: ShellExpansion,
      demoDescription:
        'In a directory containing app.log and build.log, printf with an unquoted *.log prints both filenames. Quoting "*.log" prints the literal pattern instead.',
    },
    {
      id: 'pipelines',
      title: 'Think in pipelines',
      description:
        'Combine small tools to sort, filter and count text.',
      href: '/part-2-core-skills/thinking-in-pipelines/',
      link: 'Build your first pipeline',
      Preview: Pipelines,
      demoDescription:
        'A file contains Ada three times, Linus twice and Grace once. sort names.txt | uniq -c | sort -nr counts the names and puts the most frequent first.',
    },
  ];

  return (
    <section className={styles.features} aria-label="Explore the book">
      <div className={styles.featuresContainer}>
        <div className={styles.featureGrid}>
          {features.map(({ id, title, description, href, link, Preview, demoDescription }) => (
            <article key={id} className={styles.featureCard} aria-labelledby={`${id}-title`}>
              <div className={styles.featureText}>
                <h3 id={`${id}-title`} className={styles.featureTitle}>{title}</h3>
                <p className={styles.featureDescription}>{description}</p>
                <Link className={styles.featureLink} to={href}>
                  {link}
                </Link>
              </div>
              <div className={styles.featurePreview}>
                <TerminalPreview title={title} description={demoDescription} Preview={Preview} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navbarContent}>
        <div className={styles.navbarLeft}>
          <Link to="/" className={styles.navbarLinkActive}>Home</Link>
          <Link to="/introduction" className={styles.navbarLink}>Read Now</Link>
        </div>
        <div className={styles.navbarRight}>
          <Link href="https://amzn.to/4ho0F91" data-book-cta="home-nav" className={styles.navbarLink}>
            Amazon
          </Link>
          <Link href="https://nostarch.com/effective-shell" data-book-cta="home-nav" className={styles.navbarLink}>
            No Starch
          </Link>
          <Link href="https://github.com/dwmkerr/effective-shell" className={styles.navbarLink}>
            GitHub
          </Link>
        </div>
      </div>
    </nav>
  );
}

function BookCtaSection() {
  return (
    <section className={styles.bookCta} aria-labelledby="explore-book-title">
      <h2 id="explore-book-title" className={styles.bookCtaTitle}>
        Explore the full book
      </h2>
      <p className={styles.bookCtaDescription}>
        Learn shell scripting, Git, Vim and how to build your development
        environment.
      </p>
      <Link
        className={`${styles.buttonPrimary} ${styles.bookCtaButton}`}
        to="/introduction/">
        Read for free
      </Link>
      <div className={styles.bookCtaRetailers}>
        <Link href="https://amzn.to/4ho0F91" data-book-cta="home-finale">
          Amazon
        </Link>
        <span aria-hidden="true">&middot;</span>
        <Link href="https://nostarch.com/effective-shell" data-book-cta="home-finale">
          No Starch
        </Link>
      </div>
    </section>
  );
}

export default function Home(): JSX.Element {
  const { siteConfig } = useDocusaurusContext();

  return (
    <>
      <Head>
        <title>{siteConfig.title}</title>
        <meta name="description" content="Master the command line with Effective Shell - a free online book for developers and power users" />
      </Head>
      <div className={styles.landingPage}>
        <Navbar />
        <div className={styles.topSpacer} />
        <main>
          <HeroSection />
        </main>
        <div className={styles.bottomSpacer} />
        <FeatureSection />
        <BookCtaSection />
      </div>
    </>
  );
}
