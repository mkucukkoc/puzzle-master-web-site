import React from 'react';
import { Link } from 'react-router-dom';
import KingdomSmashNav from '@/components/KingdomSmashNav';
import { useLanguage } from '@/context/LanguageContext';

const SUPPORT_EMAIL = 'iammustafakucukkoc@gmail.com';

const Section = ({ title, children }) => (
  <section className="rounded-[1.5rem] bg-[#22091a] border border-[#f5b52c]/15 p-6 shadow-sm">
    <h3 className="text-xl font-black mb-3 text-white">{title}</h3>
    <div className="text-white/80 leading-7 space-y-3">{children}</div>
  </section>
);

const SubTitle = ({ children }) => <h4 className="pt-2 text-base font-black text-[#f5b52c]">{children}</h4>;

const List = ({ items }) => (
  <ul className="list-disc list-inside space-y-2">
    {items.map(item => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const KingdomSmashPrivacyPage = () => {
  const { language } = useLanguage();
  const isTR = language === 'tr';
  const t = (tr, en) => (isTR ? tr : en);

  const onDevice = t(
    [
      'Oyun ilerlemesi: ulaştığınız bölüm, kazanılan yıldızlar ve Krallık Yolu’ndaki yeriniz',
      'Altın, can, güçlendirici (Sihirli Değnek, Dev Top, Kara Bomba, Sınırsız Top) ve Büyücü güçleri sayıları',
      'Kraliyet Mühürleri görevleri, Günlük Hediye, Krallık Partisi, Kumbara ve etkinlik ilerlemeleri',
      'Profil adınız, seçtiğiniz avatar ve çerçeve',
      'Ses, müzik ve titreşim tercihleri; reklamsız süre bilgisi',
      'Kraliyet Balonu, İzle ve Kazan (Watch & Win), Turnuvalar, Haftalık Yarış ilerlemeleri ve profil istatistikleri (ilk denemede kazanma, en iyi seri, etkinlik galibiyetleri)',
      'Sohbet kapatma (Chat Off) tercihi ve engellenen oyuncu listesi önbelleği',
    ],
    [
      'Game progress: the level you have reached, stars earned and your place on the Kingdom Road',
      'Coin, life, booster (Magic Wand, Giant Ball, Black Bomb, Unlimited Balls) and Wizard power counts',
      'Royal Seals tasks, Daily Gift, Kingdom Party, Piggy Bank and event progress',
      'Your profile name and the avatar and frame you chose',
      'Sound, music and vibration preferences; any ad-free time you own',
      'Royal Balloon, Watch & Win, Tournaments, Weekly Race progress and profile stats (first-try wins, best streak, event wins)',
      'Chat Off preference and local cache of blocked players',
    ]
  );

  const cloud = t(
    [
      'Oyunu ilk açtığınızda oluşturulan rastgele bir oyuncu kimliği ve cihaz anahtarı (adınız veya e-postanız değildir)',
      'Yukarıdaki oyun verilerinin bir yedeği (bulut kayıt), böylece ilerlemeniz kaybolmaz',
      'Dünya sıralamasında gösterilen profil adınız, avatarınız, çerçeveniz ve bölümünüz',
      'İsteğe bağlı hesap: seçtiğiniz kullanıcı adı ve şifreniz. Şifreniz yalnızca geri döndürülemez biçimde tuzlanmış özet (scrypt hash) olarak saklanır; hiçbir zaman düz metin olarak tutulmaz',
      'Arkadaş davetleri: davet kodunuz, kodunuzla katılan oyuncu sayısı ve kazanılan ödüller. Android’de davet bağlantısıyla yüklenen oyun, Google Play Yükleme Yönlendiricisi (Install Referrer) üzerinden yalnızca davet kodunu okur',
      'Teknik kayıtlar: IP adresi, istek zamanı, uygulama sürümü, platform ve hata kayıtları (güvenlik, kötüye kullanımı önleme ve hata ayıklama için)',
      'Profil istatistikleri, ülke kodu (cihaz dil/bölge ayarından ülke ve takım sıralamaları için), Haftalık Yarış ve Turnuva puanları',
    ],
    [
      'A random player ID and device key created the first time you open the game (not your name or email)',
      'A backup of the game data above (cloud save), so your progress is not lost',
      'The profile name, avatar, frame and level shown on the world leaderboard',
      'Optional account: the username you choose and your password. Your password is stored only as an irreversible salted hash (scrypt) and never in plain text',
      'Friend invites: your invite code, how many players joined with it and the rewards earned. On Android, a game installed from an invite link reads only the invite code through the Google Play Install Referrer',
      'Technical logs: IP address, request time, app version, platform and error reports (for security, abuse prevention and debugging)',
      'Profile stats, country code (derived from your device locale for country and team leaderboards), and Weekly Race and Tournament scores',
    ]
  );

  const purposes = t(
    [
      'Oyunu çalıştırmak, ilerlemenizi saklamak ve yeni bir cihazda geri yüklemek',
      'Dünya sıralamasını ve arkadaş davetlerini sunmak',
      'Satın aldığınız ürünleri doğrulamak ve teslim etmek, her satın almanın bir kez verilmesini sağlamak',
      'Ödüllü reklamlarla kazanılan altın, can, güçlendirici ve parti turlarını vermek',
      'Reklam göstermek ve (izninizle) kişiselleştirmek',
      'Çökmeleri ve hataları bulup düzeltmek, oyunun performansını iyileştirmek',
      'Hile, dolandırıcılık ve kötüye kullanımı önlemek; hizmetin güvenliğini sağlamak',
      'Destek taleplerini yanıtlamak ve yasal yükümlülükleri yerine getirmek',
      'Takımlar, arkadaşlıklar, takım sohbeti, arkadaşlar arası direkt mesajlar, can/altın yardımlaşması ve güvenlik (filtreleme, şikâyet, engelleme) özelliklerini çalıştırmak',
      'Turnuvalar, Haftalık Yarış, Kraliyet Balonu, İzle ve Kazan (Watch & Win) ile ülke ve takım sıralamalarını yürütmek',
      'Anonim oynanış analitiği ve reklam kampanyası kurulum ölçümü yapmak',
    ],
    [
      'Run the game, keep your progress and restore it on a new device',
      'Provide the world leaderboard and friend invites',
      'Verify and deliver your purchases, making sure each one is granted only once',
      'Grant the coins, lives, boosters and party spins earned through rewarded ads',
      'Show ads and, with your consent, personalise them',
      'Find and fix crashes and bugs and improve the game’s performance',
      'Prevent cheating, fraud and abuse and keep the service secure',
      'Answer support requests and meet our legal obligations',
      'Run teams, friendships, team chat, direct messages between friends, life/coin helps and chat safety features (filtering, reporting and blocking)',
      'Operate Tournaments, Weekly Race, Royal Balloon, Watch & Win, and country and team leaderboards',
      'Perform anonymous gameplay analytics and ad campaign install measurement',
    ]
  );

  const bases = t(
    [
      'Sözleşmenin ifası: oyunu, bulut kaydı, sıralamayı ve satın aldıklarınızı sunmak',
      'Meşru menfaat: güvenlik, hile ve dolandırıcılığın önlenmesi, çökme raporlarıyla oyunun düzeltilmesi',
      'Açık rıza: kişiselleştirilmiş reklamlar (AB, AEA, İngiltere ve İsviçre’de izin formu ile alınır; istediğiniz zaman geri çekebilirsiniz)',
      'Hukuki yükümlülük: satın alma ve muhasebe kayıtlarının saklanması',
    ],
    [
      'Performance of a contract: providing the game, cloud save, leaderboard and what you buy',
      'Legitimate interests: security, preventing cheating and fraud, fixing the game through crash reports',
      'Consent: personalised ads (asked through the consent form in the EU, EEA, UK and Switzerland; you can withdraw it at any time)',
      'Legal obligation: keeping purchase and accounting records',
    ]
  );

  const providers = t(
    [
      'Google AdMob (reklamlar) ve Google Kullanıcı Mesajlaşma Platformu (izin formu)',
      'Google Firebase Crashlytics (çökme raporları)',
      'Google Firebase / Google Cloud Firestore (oyuncu hesabı, bulut kayıt ve sıralama verisinin saklanması)',
      'Render (oyun sunucumuzun barındırılması, Frankfurt, Avrupa Birliği)',
      'Google Play Faturalandırma ve Apple App Store (ödemeler)',
      'Unity LevelPlay (ironSource) ve Unity Ads (reklam aracılığı ve reklam sunumu)',
      'Google Analytics for Firebase (anonim oynanış ve performans analitiği)',
      'Meta (Facebook) SDK (Meta Ads kampanyaları için uygulama kurulumu ve açılış ölçümü; iOS’ta izleme iznine tabidir)',
    ],
    [
      'Google AdMob (ads) and Google User Messaging Platform (consent form)',
      'Google Firebase Crashlytics (crash reports)',
      'Google Firebase / Google Cloud Firestore (storage of player accounts, cloud saves and leaderboard data)',
      'Render (hosting of our game server, Frankfurt, European Union)',
      'Google Play Billing and the Apple App Store (payments)',
      'Unity LevelPlay (ironSource) and Unity Ads (ad mediation and ad serving)',
      'Google Analytics for Firebase (anonymous gameplay and performance analytics)',
      'Meta (Facebook) SDK (app install and app-open measurement for Meta Ads campaigns; subject to tracking permission on iOS)',
    ]
  );

  const rights = t(
    [
      'Verilerinize erişme ve bir kopyasını alma',
      'Yanlış verilerin düzeltilmesini isteme',
      'Verilerinizin silinmesini isteme (hesap ve bulut kayıt dahil)',
      'İşlemenin kısıtlanmasını isteme ve işlemeye itiraz etme',
      'Veri taşınabilirliği',
      'Verdiğiniz rızayı istediğiniz zaman geri çekme',
      'Bir veri koruma otoritesine şikâyette bulunma (Türkiye’de Kişisel Verileri Koruma Kurumu)',
    ],
    [
      'Access your data and get a copy of it',
      'Ask for inaccurate data to be corrected',
      'Ask for your data to be deleted (including your account and cloud save)',
      'Ask for processing to be restricted and object to processing',
      'Data portability',
      'Withdraw any consent you have given at any time',
      'Lodge a complaint with a data protection authority (in Turkey, the Personal Data Protection Authority, KVKK)',
    ]
  );

  return (
    <div className="min-h-screen bg-[#14050c] text-white">
      <KingdomSmashNav active="privacy" />

      <main className="pt-28 sm:pt-32 pb-12 px-4 sm:px-6 break-words">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8 overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#4e0418] via-[#a50e2e] to-[#f5b52c] p-8 sm:p-10 shadow-[0_24px_60px_rgba(245,181,44,0.25)]">
            <div className="flex items-center gap-4">
              <img
                src="/games/kingdom-smash/icon.png"
                alt="Kingdom Smash"
                className="h-12 w-12 rounded-2xl border border-white/20 object-cover"
              />
              <p className="text-[11px] font-black tracking-[0.28em] text-[#fff1cc]">KINGDOM SMASH</p>
            </div>
            <h1 className="mt-6 text-3xl sm:text-4xl font-black text-white">{t('Gizlilik Politikası', 'Privacy Policy')}</h1>
            <p className="mt-3 text-white/80">{t('Yürürlük tarihi: 4 Kasım 2026', 'Effective date: November 4, 2026')}</p>
            <p className="mt-1 text-white/70 text-sm">{t('Son güncelleme: 27 Kasım 2026', 'Last updated: November 27, 2026')}</p>
          </div>

          <div className="space-y-5">
            <Section title={t('1. Amaç', '1. Purpose')}>
              <p>
                {t(
                  'Bu Gizlilik Politikası, Kingdom Smash Kullanım Koşulları’nın bir parçasıdır. “Kingdom Smash”, “biz” ve “bizim” ifadeleri oyunun geliştiricisini ifade eder. Bu politika, hangi bilgileri topladığımızı, nasıl kullandığımızı, sakladığımızı, koruduğumuzu ve paylaştığımızı ve bu konudaki seçeneklerinizi ve haklarınızı açıklar.',
                  'This Privacy Policy forms part of the Kingdom Smash Terms of Use. “Kingdom Smash”, “we” and “us” refer to the developer of the game. It explains what information we collect, how we use, store, protect and share it, and the choices and rights you have.'
                )}
              </p>
            </Section>

            <Section title={t('2. Kapsam', '2. Scope')}>
              <p>
                {t(
                  'Bu politika, Kingdom Smash mobil oyununu (Google Play ve App Store sürümleri), oyunun sunucularını, bu web sayfalarını ve destek iletişimlerimizi (birlikte “Hizmetler”) kapsar. Hizmetler’i yükleyerek veya kullanarak bu politikayı okuduğunuzu kabul edersiniz. Kabul etmiyorsanız lütfen Hizmetler’i kullanmayın. Avrupa Birliği Genel Veri Koruma Tüzüğü (GDPR), Türkiye’deki 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK), Kaliforniya Tüketici Gizliliği Yasası (CCPA/CPRA) ve diğer geçerli mevzuatın gereklerini karşılamayı amaçlar.',
                  'This policy covers the Kingdom Smash mobile game (its Google Play and App Store versions), the game’s servers, these web pages and our support communications (together, the “Services”). By installing or using the Services you acknowledge that you have read this policy. If you do not agree, please do not use the Services. It is intended to meet the requirements of the EU General Data Protection Regulation (GDPR), Turkey’s Law No. 6698 on the Protection of Personal Data (KVKK), the California Consumer Privacy Act (CCPA/CPRA) and other applicable laws.'
                )}
              </p>
            </Section>

            <Section title={t('3. Topladığımız Bilgiler', '3. Information We Collect')}>
              <SubTitle>{t('3.1 Cihazınızda saklananlar', '3.1 Stored on your device')}</SubTitle>
              <List items={onDevice} />

              <SubTitle>{t('3.2 Oyun hizmeti (bulut kayıt, sıralama ve hesap)', '3.2 Game service (cloud save, leaderboard and account)')}</SubTitle>
              <p>
                {t(
                  'Oyun, ilerlemenizi korumak ve dünya sıralamasını sunmak için kendi sunucumuzla konuşur. Bunun için şunları işleriz:',
                  'The game talks to our own server to protect your progress and run the world leaderboard. For this we process:'
                )}
              </p>
              <List items={cloud} />

              <SubTitle>{t('3.3 Satın almalar', '3.3 Purchases')}</SubTitle>
              <p>
                {t(
                  'Uygulama içi satın almalar Google Play veya Apple App Store üzerinden yapılır. Biz yalnızca satın alınan ürünü, sipariş ve satın alma belirtecini (token) alır, satın almanın gerçek olduğunu Google ile doğrularız. Kart numaranızı, banka bilgilerinizi, adresinizi veya fatura bilgilerinizi hiçbir zaman görmeyiz; bunlar mağaza tarafından işlenir.',
                  'In-app purchases are made through Google Play or the Apple App Store. We receive only the product bought and its order and purchase token, and we verify with Google that the purchase is genuine. We never see your card number, bank details, address or billing information; these are handled by the store.'
                )}
              </p>

              <SubTitle>{t('3.4 Reklamlar (Google AdMob)', '3.4 Advertising (Google AdMob)')}</SubTitle>
              <p>
                {t(
                  'Kingdom Smash, bölümler arasında geçiş reklamları ve isteğe bağlı ödüllü reklamlar gösterir. Reklam ortağımız Google AdMob; reklam sunmak, ölçmek, sıklığı sınırlamak ve dolandırıcılığı önlemek için Android Reklam Kimliği (veya iOS’ta IDFA), IP adresi, cihaz modeli, işletim sistemi, dil ve reklamlarla etkileşimleriniz gibi bilgileri işleyebilir. Kişiselleştirilmiş reklamlar yalnızca izin verdiğinizde veya yasanın izin verdiği yerlerde gösterilir. “Reklamları Kaldır” veya reklamsız süre içeren bir paket satın aldığınızda geçiş reklamları gösterilmez; ödüllü reklamlar her zaman isteğe bağlıdır.',
                  'Kingdom Smash shows interstitial ads between levels and optional rewarded ads. Our advertising partner Google AdMob may process information such as the Android Advertising ID (or the IDFA on iOS), IP address, device model, operating system, language and your interactions with ads in order to serve and measure ads, cap their frequency and prevent fraud. Personalised ads are shown only with your consent or where the law allows it. When you buy “Remove Ads” or a pack with ad-free time, interstitial ads are not shown; rewarded ads are always optional.'
                )}
              </p>

              <SubTitle>{t('3.5 Çökme raporları (Firebase Crashlytics)', '3.5 Crash reports (Firebase Crashlytics)')}</SubTitle>
              <p>
                {t(
                  'Oyun çöktüğünde veya bir hata oluştuğunda Firebase Crashlytics şunları gönderir: hatanın teknik ayrıntıları ve kod konumu, cihaz modeli, işletim sistemi ve uygulama sürümü, bellek ve disk durumu, bir yükleme kimliği, oyuncu kimliğiniz ve o anda bulunduğunuz bölüm ve ekran. Bu bilgiler yalnızca hataları bulup düzeltmek için kullanılır; reklam veya pazarlama için kullanılmaz.',
                  'When the game crashes or an error occurs, Firebase Crashlytics sends: technical details of the error and where it happened in the code, device model, operating system and app version, memory and disk state, an installation identifier, your player ID and the level and screen you were on. This is used only to find and fix bugs, never for advertising or marketing.'
                )}
              </p>

              <SubTitle>{t('3.6 Bizimle iletişim', '3.6 Contacting us')}</SubTitle>
              <p>
                {t(
                  'Destek için bize yazdığınızda e-posta adresinizi, mesajınızı ve paylaştığınız bilgileri (örneğin oyuncu adınız) yalnızca talebinizi yanıtlamak için işleriz.',
                  'When you write to support, we process your email address, your message and anything you share (such as your player name) only to answer your request.'
                )}
              </p>

              <SubTitle>{t('3.7 Toplamadıklarımız', '3.7 What we do not collect')}</SubTitle>
              <p>
                {t(
                  'Oynamak için gerçek adınızı veya e-postanızı istemeyiz. Konumunuza, kişilerinize, kameranıza, mikrofonunuza, fotoğraflarınıza veya dosyalarınıza erişmeyiz. Oyun sosyal ağ ile giriş kullanmaz. Hatırlatma bildirimleri (bkz. 3.8) cihazınızın kendisinde kurulur: hiçbir anlık bildirim (push) servisi veya bildirim kimliği kullanılmaz ve bunlarla ilgili hiçbir bilgi bize ya da başkasına gönderilmez. Yukarıda sayılanlar dışında analiz veya pazarlama aracı bulunmaz.',
                  'We do not ask for your real name or email to play. We do not access your location, contacts, camera, microphone, photos or files. The game uses no social network login. Reminder notifications (see 3.8) are scheduled on your device itself: no push service or notification token is used and nothing about them is sent to us or anyone else. There are no analytics or marketing tools other than those listed above.'
                )}
              </p>

              <SubTitle>{t('3.8 Hatırlatma bildirimleri', '3.8 Reminder notifications')}</SubTitle>
              <p>
                {t(
                  'Bildirimlere izin verirseniz oyun, siz uzaktayken telefonunuzda birkaç hatırlatma kurar (örneğin canlarınız dolduğunda, Kral’ın günlük hediyesi hazır olduğunda veya yeni bir bölüm sizi beklerken). Günde en fazla dört tane ve son ziyaretinizden sonra bir hafta boyunca gelirler. Yalnızca cihazınız tarafından oluşturulup gösterilirler ve metinlerinde bölüm numaranız yer alır. Bunları telefonunuzun ayarlarından (Ayarlar → Bildirimler → Kingdom Smash) istediğiniz zaman kapatabilirsiniz.',
                  'If you allow notifications, the game schedules a few reminders on your phone while you are away (for example when your lives are full again, when the King’s daily gift is ready, or when a new level is waiting). They come at most four times a day and for one week after your last visit. They are created and shown by your device only, and their text includes your level number. You can turn them off at any time in your phone’s settings (Settings → Notifications → Kingdom Smash).'
                )}
              </p>

              <SubTitle>{t('3.9 Takımlar, arkadaşlar, takım sohbeti ve direkt mesajlar', '3.9 Teams, friends, team chat and direct messages')}</SubTitle>
              <p>
                {t(
                  'Bir takıma katıldığınızda veya arkadaş eklediğinizde; takım üyeliğinizi ve rolünüzü, katılım isteklerinizi, arkadaş listenizi ve arkadaşlık isteklerinizi, can veya altın yardımlaşma kayıtlarınızı, takım sohbetine yazdığınız mesajları ve arkadaşlarınızla yaptığınız bire bir direkt mesajları (gönderilme zamanlarıyla birlikte) işleriz. Takım sohbeti takım üyelerinize, direkt mesajlar ise yalnızca karşılıklı arkadaş olduğunuz ilgili oyuncuya görünür. Mesajlar otomatik olarak filtrelenir: küfür, bağlantı (link), telefon numarası, e-posta adresi ve sosyal medya kullanıcı adları gizlenir ve art arda tekrar eden mesajlar sınırlandırılır. Bir mesajı şikâyet edebilir veya bir oyuncuyu engelleyebilirsiniz; şikâyetler ve engellemeler, kötüye kullanımı inceleyebilmemiz ve engellediğiniz oyuncuların tüm cihazlarınızda gizli kalması için sunucumuzda saklanır. Ayarlar bölümünden sohbeti istediğiniz zaman kapatabilirsiniz. Takım mesajları takım var olduğu sürece tutulur ve her sohbetin yalnızca son mesajları gösterilir; hesabınızı sildiğinizde arkadaşlıklarınız, takım üyeliğiniz, mesajlarınız, engellemeleriniz ve yaptığınız şikâyetler de silinir. Sohbette kesinlikle kişisel bilgilerinizi (gerçek adınız, adresiniz, telefon numaranız, okulunuz veya fotoğraflarınız) paylaşmayın.',
                  'If you join a team or add friends, we process your team membership and role, join requests, your friend list and friend requests, life and coin help records, the messages you write in your team’s chat, and direct one-to-one messages exchanged with your friends (along with the time they were sent). Team chat is visible to the members of your team, and direct messages are visible only to the friend you message. Messages are automatically filtered: rude words, links, phone numbers, email addresses and social media handles are hidden, and repeated messages are limited. You can report a message or block a player; reports and blocks are stored on our server so that we can review abuse and so that blocked players stay hidden on every device. You can turn chat off in Settings at any time. Team messages are kept while the team exists and at most the last messages of each chat are shown; when you delete your account, your friendships, team membership, messages, blocks and reports you made are deleted too. Do not share personal information (your real name, address, phone number, school or photos) in chat.'
                )}
              </p>

              <SubTitle>{t('3.10 Turnuvalar, Haftalık Yarış ve etkinlikler', '3.10 Tournaments, Weekly Race and live events')}</SubTitle>
              <p>
                {t(
                  'Turnuvalara, Haftalık Yarış’a, Kraliyet Balonu’na veya İzle ve Kazan (Watch & Win) gibi canlı etkinliklere katıldığınızda etkinlik puanlarınızı, katılım zamanınızı, sıralama derecenizi ve hak ettiğiniz ödülleri işleriz. Ülke ve takım sıralamaları için cihazınızın dil/bölge ayarından türetilen ülke kodu kullanılır (hassas konum verisi toplanmaz). Sıralamalarda adil oyunu korumak amacıyla olağan dışı bölüm atlamaları veya kayıt tutarsızlıkları sunucu tarafında otomatik olarak denetlenir.',
                  'When you participate in Tournaments, Weekly Race, Royal Balloon or Watch & Win live events, we process your event points, join time, ranking place and rewards claimed. For country and team leaderboards we use the country code derived from your device locale (no precise location data is collected). To keep leaderboards fair, unusual level jumps or save anomalies are checked automatically on our server.'
                )}
              </p>

              <SubTitle>{t('3.11 Reklam aracılığı, oynanış analitiği ve kurulum ölçümü', '3.11 Ad mediation, gameplay analytics and install attribution')}</SubTitle>
              <p>
                {t(
                  'Reklam gösterimi ve ödüllü reklamlar (İzle ve Kazan dahil) için Google AdMob ve Google Kullanıcı Mesajlaşma Platformu’na (UMP) ek olarak Unity LevelPlay (ironSource) reklam aracılığı ve Unity Ads kullanılabilir. Oyunun dengesini, bölüm zorluğunu ve performansını ölçmek amacıyla Google Analytics for Firebase üzerinden anonim oynanış olayları (örneğin bölüm başlangıç/bitişi, temel ekran ve özellik kullanımı) işlenir. Ayrıca Meta Ads uygulama kampanyalarından gelen yüklemeleri ve uygulama açılışlarını ölçmek amacıyla Meta (Facebook) SDK kullanılır; bu ölçüm iOS’ta Apple Uygulama İzleme Şeffaflığı (ATT) iznine ve ilgili bölgelerde reklam onay tercihlerinize tabidir.',
                  'In addition to Google AdMob and Google User Messaging Platform (UMP), we may use Unity LevelPlay (ironSource) ad mediation and Unity Ads to serve interstitial and optional rewarded ads (including Watch & Win). To understand game balance, level difficulty and performance, we use Google Analytics for Firebase to process anonymous gameplay events (such as level start/end and core feature usage). We also use the Meta (Facebook) SDK to measure installs and app opens resulting from Meta Ads app campaigns; on iOS this respects Apple’s App Tracking Transparency (ATT) prompt and, where applicable, your consent choices.'
                )}
              </p>
            </Section>

            <Section title={t('4. Bilgileri Nasıl Kullanırız', '4. How We Use Information')}>
              <List items={purposes} />
              <SubTitle>{t('Hukuki dayanaklar', 'Legal bases')}</SubTitle>
              <List items={bases} />
            </Section>

            <Section title={t('5. Bilgileri Kimlerle Paylaşırız', '5. How We Share Information')}>
              <p>
                {t(
                  'Kişisel verilerinizi satmayız. Bilgilerinizi yalnızca aşağıdaki durumlarda paylaşırız:',
                  'We do not sell your personal information. We share it only as follows:'
                )}
              </p>
              <SubTitle>{t('Diğer oyuncular', 'Other players')}</SubTitle>
              <p>
                {t(
                  'Dünya sıralamasında profil adınız, avatarınız, çerçeveniz ve bölümünüz diğer oyunculara görünür. Lütfen profil adı olarak gerçek adınızı veya kişisel bilgi içeren bir ad kullanmayın.',
                  'Your profile name, avatar, frame and level are visible to other players on the world leaderboard. Please do not use your real name or anything personal as your profile name.'
                )}
              </p>
              <p>
                {t(
                  'Ülke sıralamaları, Haftalık Yarış, Turnuvalar ve takım kartlarında ayrıca takım adınız, takım rolünüz ve profil istatistikleriniz (ilk denemede kazanma, en iyi seri, etkinlik galibiyetleri) diğer oyunculara görünebilir; takım sohbeti mesajlarınız takım üyelerinize, direkt mesajlarınız ise mesajlaştığınız arkadaşınıza görünür.',
                  'On country leaderboards, Weekly Race, Tournaments and team/player cards, your team name, team role and profile stats (first-try wins, best streak, event wins) may also be visible to other players; your team chat messages are visible to your teammates, and direct messages are visible to the friend you message.'
                )}
              </p>
              <SubTitle>{t('Hizmet sağlayıcılar', 'Service providers')}</SubTitle>
              <p>
                {t(
                  'Hizmetler’i sunmak için bizim adımıza çalışan ve verileri yalnızca bu amaçla işleyen sağlayıcılarla:',
                  'With providers who work on our behalf and process data only for that purpose:'
                )}
              </p>
              <List items={providers} />
              <p>
                {t(
                  'Bu sağlayıcıların kendi gizlilik politikaları da geçerlidir; örneğin Google: policies.google.com/privacy ve Google’ın iş ortaklarının verileri nasıl kullandığı: policies.google.com/technologies/partner-sites.',
                  'Their own privacy policies also apply; for example Google: policies.google.com/privacy, and how Google uses data from partner apps: policies.google.com/technologies/partner-sites.'
                )}
              </p>
              <SubTitle>{t('Yasal zorunluluklar ve korunma', 'Legal requirements and protection')}</SubTitle>
              <p>
                {t(
                  'Yasa, mahkeme kararı veya yetkili makam talebi gerektirdiğinde; haklarımızı, oyuncularımızı veya başkalarını korumak, hile ve dolandırıcılığı önlemek ve koşullarımızı uygulamak için gerektiğinde bilgileri açıklayabiliriz.',
                  'We may disclose information when required by law, a court order or a competent authority, and where necessary to protect our rights, our players or others, to prevent cheating and fraud, and to enforce our terms.'
                )}
              </p>
              <SubTitle>{t('İşletme devri', 'Business transfers')}</SubTitle>
              <p>
                {t(
                  'Oyunun birleşme, satın alma veya varlık devri yoluyla el değiştirmesi halinde bilgiler, bu politikaya uygun kullanılmak şartıyla yeni sahibe devredilebilir.',
                  'If the game changes hands through a merger, acquisition or transfer of assets, information may be transferred to the new owner on the condition that it is used in line with this policy.'
                )}
              </p>
            </Section>

            <Section title={t('6. Uluslararası Aktarım', '6. International Transfers')}>
              <p>
                {t(
                  'Oyun sunucumuz Avrupa Birliği’nde (Frankfurt) çalışır. Verileriniz ayrıca Google’ın Avrupa Birliği, Amerika Birleşik Devletleri ve diğer ülkelerdeki altyapısında işlenebilir. Bu aktarımlarda sağlayıcılarımızın Standart Sözleşme Maddeleri gibi uygun güvenceleri uygulanır. Hizmetler’i kullanarak bilgilerinizin Türkiye dışına aktarılabileceğini kabul edersiniz.',
                  'Our game server runs in the European Union (Frankfurt). Your data may also be processed on Google’s infrastructure in the European Union, the United States and other countries. Appropriate safeguards, such as our providers’ Standard Contractual Clauses, apply to these transfers. By using the Services you acknowledge that your information may be transferred outside Turkey.'
                )}
              </p>
            </Section>

            <Section title={t('7. Seçenekleriniz', '7. Your Choices')}>
              <List
                items={t(
                  [
                    'Reklam izni: AB, AEA, İngiltere ve İsviçre’de oyun ilk açılışta izninizi sorar; gizlilik yasası olan ABD eyaletlerinde bilgilerinizin hedefli reklam için satılmasından veya paylaşılmasından çıkabilirsiniz. Her iki seçimi de Ayarlar → Terms & Privacy → Privacy Choices bölümünden istediğiniz zaman değiştirebilirsiniz.',
                    'Reklam Kimliği: Android’de Ayarlar → Gizlilik → Reklamlar bölümünden Reklam Kimliğinizi sıfırlayabilir veya silebilirsiniz; iOS’ta İzleme ayarlarını kapatabilirsiniz.',
                    'Reklamsız oyun: “Reklamları Kaldır” satın alındığında geçiş reklamları kapanır.',
                    'Ses, müzik ve titreşim oyunun Ayarlar ekranından kapatılabilir.',
                    'Bildirimler: hatırlatmaları telefonunuzun ayarlarından açıp kapatabilirsiniz.',
                    'Hesabınızı ve bulut kaydınızı istediğiniz zaman oyunda (Ayarlar → Delete Account) veya Veri Silme sayfamızdan anında silebilirsiniz. Uygulamayı silmek cihazınızdaki tüm oyun verilerini siler.',
                    'Sohbet ve engelleme: Ayarlar’dan takım sohbetini istediğiniz zaman kapatabilir, herhangi bir oyuncuyu engelleyebilir ve uygunsuz mesajları şikâyet edebilirsiniz.',
                  ],
                  [
                    'Ad consent: in the EU, EEA, UK and Switzerland the game asks for your consent on first launch; in US states with privacy laws you can opt out of the sale or sharing of your information for targeted advertising. You can change either choice at any time in Settings → Terms & Privacy → Privacy Choices.',
                    'Advertising ID: on Android you can reset or delete it in Settings → Privacy → Ads; on iOS you can turn off tracking in Settings.',
                    'Ad-free play: buying “Remove Ads” turns off interstitial ads.',
                    'Sound, music and vibration can be turned off in the game’s Settings.',
                    'Notifications: turn reminders on or off in your phone’s settings.',
                    'Delete your account and cloud save at once, at any time, in the game (Settings → Delete Account) or on our Data Deletion page. Deleting the app deletes all game data on your device.',
                    'Chat and blocking: you can turn team chat off in Settings at any time, block any player and report inappropriate messages.',
                  ]
                )}
              />
            </Section>

            <Section title={t('8. Haklarınız', '8. Your Rights')}>
              <p>{t('Bulunduğunuz yerin mevzuatına bağlı olarak şu haklara sahip olabilirsiniz:', 'Depending on where you live, you may have the right to:')}</p>
              <List items={rights} />
              <p>
                {t(
                  `Kaliforniya sakinleri ayrıca hangi kişisel bilgilerin toplandığını bilme, silinmesini ve düzeltilmesini isteme ve kişisel bilgilerin satışından veya hedefli reklam için paylaşımından çıkma haklarına sahiptir. Kişisel bilgilerinizi satmayız; hedefli reklam için paylaşımdan oyunda Privacy Choices ile çıkabilir, reklam kişiselleştirmesini yukarıdaki cihaz ayarlarıyla da sınırlayabilirsiniz. Haklarınızı kullandığınız için size farklı davranılmaz.`,
                  `California residents also have the right to know what personal information is collected, to request its deletion and correction, and to opt out of the sale or sharing of personal information for targeted advertising. We do not sell personal information; you can opt out of sharing for targeted advertising with Privacy Choices in the game, and limit ad personalisation with the device settings above. You will not be treated differently for using your rights.`
                )}
              </p>
              <p>
                {t(
                  `Haklarınızı kullanmak için ${SUPPORT_EMAIL} adresine oyundaki profil adınızla (ve varsa hesap kullanıcı adınızla) yazın. Kimliğinizi doğrulamak için makul adımlar atar ve talebinizi yasal süreler içinde (en geç 30 gün) yanıtlarız.`,
                  `To use your rights, write to ${SUPPORT_EMAIL} with your in-game profile name (and your account username, if you have one). We take reasonable steps to verify your identity and answer within the legal time limits (at most 30 days).`
                )}
              </p>
            </Section>

            <Section title={t('9. Saklama Süresi', '9. Data Retention')}>
              <List
                items={t(
                  [
                    'Cihazınızdaki veriler: uygulamayı silene kadar.',
                    'Hesap, bulut kayıt ve sıralama kaydı: oynadığınız sürece; hesabınızı oyunda veya Veri Silme sayfasında sildiğinizde anında, e-postayla gelen bir talepte 30 gün içinde silinir.',
                    'Satın alma kayıtları: vergi ve ticaret mevzuatının gerektirdiği süre boyunca (Türkiye’de 10 yıla kadar).',
                    'Sunucu ve hata kayıtları: güvenlik ve hata ayıklama için 30 gün, ardından silinir.',
                    'Çökme raporları: Firebase Crashlytics tarafından en fazla 90 gün.',
                    'Takım sohbeti, direkt mesajlar, arkadaşlıklar, engellemeler ve şikâyetler: takım veya hesabınız var olduğu sürece (sohbetlerde yalnızca son mesajlar tutulur); hesabınızı sildiğinizde silinir.',
                  ],
                  [
                    'Data on your device: until you delete the app.',
                    'Account, cloud save and leaderboard entry: for as long as you play; deleted at once when you delete your account in the game or on the Data Deletion page, or within 30 days of a request by email.',
                    'Purchase records: for as long as tax and commercial law requires (up to 10 years in Turkey).',
                    'Server and error logs: 30 days for security and debugging, then deleted.',
                    'Crash reports: up to 90 days by Firebase Crashlytics.',
                    'Team chat, direct messages, friendships, blocks and reports: kept while the team or your account exists (only the latest messages are kept per chat); deleted when you delete your account.',
                  ]
                )}
              />
            </Section>

            <Section title={t('10. Güvenlik', '10. Security')}>
              <p>
                {t(
                  'Oyun ile sunucu arasındaki tüm iletişim şifrelidir (HTTPS). Şifreler yalnızca tuzlanmış özet olarak saklanır, erişim yetkili kişilerle sınırlıdır ve satın almalar sunucuda doğrulanır. Yine de internet üzerinden hiçbir aktarım veya sistem %100 güvenli değildir; bir güvenlik ihlalini öğrenirsek mevzuatın gerektirdiği şekilde bildirimde bulunuruz.',
                  'All communication between the game and our server is encrypted (HTTPS). Passwords are stored only as salted hashes, access is limited to authorised people, and purchases are verified on the server. Still, no transmission over the internet or system is 100% secure; if we learn of a security breach, we will give notice as the law requires.'
                )}
              </p>
            </Section>

            <Section title={t('11. Çocukların Gizliliği', "11. Children's Privacy")}>
              <p>
                {t(
                  `Kingdom Smash genel kitleye yöneliktir ve 13 yaş altındaki çocuklara yönelik değildir; 13 yaş altındaki (AB’nin bazı ülkelerinde 16 yaş altındaki) çocuklardan bilerek kişisel veri toplamayız. Çocuğunuzun bize veri verdiğini düşünüyorsanız ${SUPPORT_EMAIL} adresine yazın; verileri sileriz.`,
                  `Kingdom Smash is intended for a general audience and is not directed at children under 13; we do not knowingly collect personal data from children under 13 (under 16 in some EU countries). If you believe your child has given us data, write to ${SUPPORT_EMAIL} and we will delete it.`
                )}
              </p>
              <p>
                {t(
                  'Oyuncular Ayarlar’dan takım sohbetini kapatabilir; sohbet kişisel bilgilere karşı otomatik olarak filtrelenir ve oyuncular diğer kişileri şikâyet edebilir veya engelleyebilir.',
                  'Players can turn team chat off in Settings; chat is filtered for personal information and players can report and block others.'
                )}
              </p>
            </Section>

            <Section title={t('12. Bu Politikadaki Değişiklikler', '12. Changes to This Policy')}>
              <p>
                {t(
                  'Bu politikayı zaman zaman güncelleyebiliriz. Güncel sürüm her zaman bu sayfada yürürlük tarihiyle yayımlanır. Önemli değişiklikleri oyun içinde veya mevzuatın gerektirdiği başka bir yolla duyururuz. Bilgilerinizi daha önce bildirmediğimiz yeni bir amaçla kullanmadan önce sizi bilgilendirir ve gerektiğinde izninizi alırız.',
                  'We may update this policy from time to time. The current version is always published on this page with its effective date. We will announce important changes in the game or in another way the law requires. Before using your information for a new purpose we have not told you about, we will inform you and ask for your consent where needed.'
                )}
              </p>
            </Section>

            <Section title={t('13. İletişim ve Veri Sorumlusu', '13. Contact and Data Controller')}>
              <p>
                {t(
                  `Gizlilikle ilgili tüm sorularınız, talepleriniz ve şikâyetleriniz için veri sorumlusu olarak bize ${SUPPORT_EMAIL} adresinden ulaşabilirsiniz.`,
                  `For any question, request or complaint about privacy, contact us as the data controller at ${SUPPORT_EMAIL}.`
                )}
              </p>
              <div className="mt-3 flex flex-wrap gap-4">
                <Link to="/kingdom-smash/data-deletion" className="text-[#f5b52c] font-bold hover:text-white transition-colors">
                  {t('Kingdom Smash Veri Silme Talebi', 'Kingdom Smash Data Deletion Request')}
                </Link>
                <Link to="/kingdom-smash/terms" className="text-[#f5b52c] font-bold hover:text-white transition-colors">
                  {t('Kullanım Koşulları', 'Terms of Use')}
                </Link>
              </div>
            </Section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default KingdomSmashPrivacyPage;
