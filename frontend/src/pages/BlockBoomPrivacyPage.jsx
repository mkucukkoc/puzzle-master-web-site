import React from 'react';
import SmashFestivalPage, { LegalText, openingOf } from '@/components/SmashFestivalPage';
import { useLanguage } from '@/context/LanguageContext';
import { privacy } from '@/data/smashFestivalLegal';

const BlockBoomPrivacyPage = () => {
  const { language } = useLanguage();
  const isTR = language === 'tr';
  const text = isTR ? privacy.tr : privacy.en;

  return (
    <SmashFestivalPage active="privacy" title={isTR ? 'Gizlilik Politikası' : 'Privacy Policy'} lead={openingOf(text)}>
      <LegalText text={text} />
    </SmashFestivalPage>
  );
};

export default BlockBoomPrivacyPage;
