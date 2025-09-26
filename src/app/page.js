'use client';
import { useState, useEffect } from 'react';
import styles from './page.module.css';

export default function HomePage() {
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(prev => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting
          }));
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: '💻',
      title: '最新技術カリキュラム',
      description: 'AI、機械学習、Web開発、モバイルアプリ開発など、現在の業界で求められる最新技術を幅広く学習できます。'
    },
    {
      icon: '🏝️',
      title: '沖縄ならではの環境',
      description: '美しい自然環境の中で、リラックスしながら集中して学習できる理想的な教育環境を提供しています。'
    },
    {
      icon: '🤝',
      title: '実践的プロジェクト',
      description: '地元企業との連携により、実際のビジネス課題を解決する実践的なプロジェクトに参加できます。'
    },
    {
      icon: '🌐',
      title: '国際的な視野',
      description: '沖縄の地理的特性を活かし、アジア太平洋地域とのIT分野での国際交流を積極的に行います。'
    },
    {
      icon: '💼',
      title: '就職サポート',
      description: '業界経験豊富な講師陣による就職指導と、県内外の優良企業との強いパイプラインを提供します。'
    },
    {
      icon: '🚀',
      title: '起業支援',
      description: '沖縄発のIT企業創出を目指し、起業を志す学生への事業計画策定から資金調達まで包括的に支援します。'
    }
  ];

  const stats = [
    { number: '95%', label: '就職率' },
    { number: '200+', label: '卒業生数' },
    { number: '15', label: '連携企業数' },
    { number: '8', label: '専門コース' }
  ];

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section id="home" className={styles.hero}>
        <div className={styles.heroBackground}></div>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroEffects}>
          <div className={styles.heroEffect1}></div>
          <div className={styles.heroEffect2}></div>
        </div>
        
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            ITカレッジ沖縄
          </h1>
          <p className={styles.heroSubtitle}>
            美しい沖縄の地で、最先端のIT技術を学び、
            <br />
            未来を創造するエンジニアを育成します
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className={`${styles.section} ${styles.featuresSection}`}>
        <div className={styles.sectionContainer}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>学びの特徴</h2>
            <div className={styles.sectionUnderline}></div>
          </div>
          
          <div className={styles.featuresGrid}>
            {features.map((feature, index) => (
              <div
                key={index}
                className={`${styles.featureCard} ${isVisible.features ? styles.visible : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={styles.featureIcon}>{feature.icon}</div>
                <h3 className={styles.featureTitle}>{feature.title}</h3>
                <p className={styles.featureDescription}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={`${styles.section} ${styles.statsSection}`}>
        <div className={styles.sectionContainer}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>実績</h2>
            <div className={styles.sectionUnderline}></div>
          </div>
          
          <div className={styles.statsGrid}>
            {stats.map((stat, index) => (
              <div key={index} className={styles.statItem}>
                <div className={styles.statNumber}>{stat.number}</div>
                <div className={styles.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`${styles.section} ${styles.aboutSection}`}>
        <div className={styles.sectionContainer}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>学校概要</h2>
            <div className={styles.sectionUnderline}></div>
          </div>
          
          <div className={`${styles.aboutText} ${isVisible.about ? styles.visible : ''}`}>
            <p className={styles.aboutParagraph}>
              ITカレッジ沖縄は、美しい自然環境に恵まれた沖縄県に設立された、IT分野に特化した専門教育機関です。
            </p>
            <p className={styles.aboutParagraph}>
              私たちは、急速に発展するIT業界において、実践的なスキルと創造性を兼ね備えた人材の育成を使命としています。沖縄の温暖な気候と豊かな文化的背景の中で、学生一人ひとりが自分の可能性を最大限に発揮できる教育環境を提供しています。
            </p>
            <p className={styles.aboutParagraph}>
              地域との連携を重視し、沖縄県内の企業や自治体との実践的なプロジェクトを通じて、理論と実務の両面から学習を深めています。また、アジア太平洋地域の架け橋として、国際的な視野を持ったグローバル人材の育成にも力を入れています。
            </p>
          </div>
          
          <div className={`${styles.okinawaHighlight} ${isVisible.about ? styles.visible : ''}`}>
            <h3 className={styles.okinawaTitle}>🏝️ 沖縄で学ぶメリット</h3>
            <p className={styles.okinawaText}>
              温暖な気候、豊かな自然、独特の文化、そして本土より低い生活コストなど、
              <br />
              沖縄ならではの魅力的な学習環境で、充実したカレッジライフを送ることができます。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
