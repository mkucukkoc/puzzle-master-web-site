import React from 'react';
import SmashFestivalPage, { LegalText, openingOf } from '@/components/SmashFestivalPage';
import { useLanguage } from '@/context/LanguageContext';
import { terms } from '@/data/smashFestivalLegal';

const BlockBoomTermsPage = () => {
  const { language } = useLanguage();
  const isTR = language === 'tr';
  const text = isTR ? terms.tr : terms.en;

  return (
    <SmashFestivalPage active="terms" title={isTR ? 'Kullanım Koşulları' : 'Terms of Use'} lead={openingOf(text)}>
      <LegalText text={text} />
    </SmashFestivalPage>
  );
};

export default BlockBoomTermsPage;
