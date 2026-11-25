import Select from '@/components/Select/Select';
import { LANGUAGES } from '@/languages/languages';
import { useLanguage } from '@/languages/useLanguage';
import { useT } from '@/languages/useT';

import styles from './LanguageSwitchStyle.module.css';
import translations from './LanguageSwitchTranslation.json';

// Each language written in itself: whoever doesn't understand the page still finds theirs
const NAMES = { ca: 'Català', es: 'Castellano', en: 'English' };

// The language of the page in a small dropdown of the header: changing it repaints the page and the API answers in it
export default function LanguageSwitch() {
  const t = useT(translations);
  const { language, setLanguage } = useLanguage();

  return (
    <Select
      label={t('label')}
      hideLabel
      className={styles.switch}
      value={language}
      onChange={(event) => setLanguage(event.target.value)}
      options={LANGUAGES.map((option) => ({ value: option, label: NAMES[option], lang: option }))}
    />
  );
}
