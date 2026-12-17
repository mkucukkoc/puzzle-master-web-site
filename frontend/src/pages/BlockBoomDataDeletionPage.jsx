import React from 'react';
import { Link } from 'react-router-dom';
import SmashFestivalPage, { Linked, Section } from '@/components/SmashFestivalPage';
import { useLanguage } from '@/context/LanguageContext';

const EMAIL = 'iammustafakucukkoc@gmail.com';
// The game server's own page: the account is deleted at once with its username and password.
const DELETE_NOW_URL = 'https://smash-backend-3056.onrender.com/api/v1/smash-festival/account/delete';

const TEXT = {
  en: {
    title: 'Account and Data Deletion',
    lead: 'Delete your Smash Festival account and game data in one of the ways below.',
    game: '1. In the game',
    steps: ['Open Smash Festival.', 'Tap the gear at the top right of the home page (Settings).', 'Tap Remove Account and confirm.'],
    gameNote: 'Your account and everything saved with it on our server are deleted at once.',
    web: '2. On the web, without the game',
    webText: 'If you saved your progress with a username and password, your account is deleted at once here:',
    webButton: 'Delete my account now',
    mail: '3. By email',
    mailText: `Write to ${EMAIL} with the subject “Smash Festival - Data Deletion Request”, your player name and, if you have one, your username. We may ask a question to make sure the account is yours. We answer within 30 days.`,
    gone: 'What is deleted',
    goneItems: ['Your player name, picture and country', 'Your cloud save, levels passed and points', 'Your places on the leaderboards and in the Duck Race', 'Your username and password, if you made an account'],
    kept: 'What is kept, and for how long',
    keptItems: ['Purchase records: as long as tax and commercial law requires, for refunds and fraud checks', 'Technical server records: 30 days', 'Google Play or the App Store keeps its own payment records'],
    phone: 'On your phone',
    phoneText: 'Deleting the game from your phone removes the data stored on it. This alone does not delete your account on our server.',
    policy: 'Smash Festival Privacy Policy',
  },
  tr: {
    title: 'Hesap ve Veri Silme',
    lead: 'Smash Festival hesabınızı ve oyun verilerinizi aşağıdaki yollardan biriyle silebilirsiniz.',
    game: '1. Oyunun içinden',
    steps: ['Smash Festival\'i açın.', 'Ana sayfada sağ üstteki dişliye dokunun (Settings).', 'Remove Account\'a dokunun ve onaylayın.'],
    gameNote: 'Hesabınız ve sunucumuzda onunla kaydedilen her şey hemen silinir.',
    web: '2. Oyun olmadan, web üzerinden',
    webText: 'İlerlemenizi kullanıcı adı ve şifreyle kaydettiyseniz hesabınız buradan hemen silinir:',
    webButton: 'Hesabımı şimdi sil',
    mail: '3. E-posta ile',
    mailText: `${EMAIL} adresine “Smash Festival - Data Deletion Request” konusuyla, oyuncu adınızı ve varsa kullanıcı adınızı yazın. Hesabın size ait olduğundan emin olmak için soru sorabiliriz. 30 gün içinde yanıtlarız.`,
    gone: 'Silinenler',
    goneItems: ['Oyuncu adınız, resminiz ve ülkeniz', 'Bulut kaydınız, geçtiğiniz bölümler ve puanlarınız', 'Sıralamalardaki ve Ördek Yarışı\'ndaki yerleriniz', 'Hesap oluşturduysanız kullanıcı adınız ve şifreniz'],
    kept: 'Saklananlar ve süreleri',
    keptItems: ['Satın alma kayıtları: iade ve dolandırıcılık kontrolleri için, vergi ve ticaret hukukunun gerektirdiği süre boyunca', 'Teknik sunucu kayıtları: 30 gün', 'Google Play veya App Store kendi ödeme kayıtlarını ayrıca saklar'],
    phone: 'Telefonunuzda',
    phoneText: 'Oyunu telefonunuzdan silmek, telefonda saklanan verileri kaldırır. Bu tek başına sunucumuzdaki hesabınızı silmez.',
    policy: 'Smash Festival Gizlilik Politikası',
  },
};

const List = ({ items }) => (
  <ul className="list-disc pl-6 space-y-2">
    {items.map(item => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const BlockBoomDataDeletionPage = () => {
  const { language } = useLanguage();
  const t = language === 'tr' ? TEXT.tr : TEXT.en;

  return (
    <SmashFestivalPage active="dataDeletion" title={t.title} lead={[t.lead]}>
      <Section title={t.game}>
        <ol className="list-decimal pl-6 space-y-2">
          {t.steps.map(step => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p>{t.gameNote}</p>
      </Section>
      <Section title={t.web}>
        <p>{t.webText}</p>
        <a
          href={DELETE_NOW_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-block rounded-full bg-[#d9201a] px-6 py-3 text-sm font-black text-white transition-colors hover:bg-[#b01712]"
        >
          {t.webButton}
        </a>
      </Section>
      <Section title={t.mail}>
        <p><Linked text={t.mailText} /></p>
      </Section>
      <Section title={t.gone}><List items={t.goneItems} /></Section>
      <Section title={t.kept}><List items={t.keptItems} /></Section>
      <Section title={t.phone}>
        <p>{t.phoneText}</p>
        <Link to="/block-boom/privacy" className="font-bold text-[#0b5cff] hover:text-[#0a2a8f]">{t.policy}</Link>
      </Section>
    </SmashFestivalPage>
  );
};

export default BlockBoomDataDeletionPage;
