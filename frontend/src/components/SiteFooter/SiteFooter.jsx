import { useT } from '@/languages/useT';

import styles from './SiteFooterStyle.module.css';
import translations from './SiteFooterTranslation.json';

// The bottom of every page, a dark band: what the library lends and how, and where it is
export default function SiteFooter() {
  const t = useT(translations);

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.about}>
          <p className={styles.name}>{t('name')}</p>
          <p className={styles.rules}>{t('rules')}</p>
        </div>
        <div className={styles.place}>
          <p className={styles.label}>{t('where')}</p>
          <p>Institut F. Vidal i Barraquer</p>
          <p>Av. Lluís Companys · Tarragona</p>
        </div>
      </div>
    </footer>
  );
}
