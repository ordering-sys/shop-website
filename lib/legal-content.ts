// Bilingual copy for the Privacy Policy and Terms & Conditions pages.
// Plain data (no server-only imports), safe to use from client components.

export type Bilingual = { en: string; km: string }
export type LegalSection = { id: string; title: Bilingual; body: Bilingual[]; list?: Bilingual[] }
export type LegalDoc = { eyebrow: Bilingual; title: Bilingual; intro: Bilingual; updated: Bilingual; sections: LegalSection[] }

export const LEGAL_UPDATED = { en: 'Last updated: 29 November 2026', km: 'កែប្រែចុងក្រោយ៖ ២៩ វិច្ឆិកា ២០២៦' }

export const legalNav = {
  privacy: { en: 'Privacy Policy', km: 'គោលការណ៍ឯកជនភាព' },
  terms: { en: 'Terms & Conditions', km: 'លក្ខខណ្ឌប្រើប្រាស់' },
  onThisPage: { en: 'On this page', km: 'នៅលើទំព័រនេះ' },
  contactLead: { en: 'Questions about this page? Email us at', km: 'មានសំណួរអំពីទំព័រនេះ? សូមផ្ញើអ៊ីមែលមក' },
  contactFallback: { en: 'Questions about this page? Contact us through the form on our homepage.', km: 'មានសំណួរអំពីទំព័រនេះ? សូមទាក់ទងយើងតាមទម្រង់នៅទំព័រដើម។' },
  seeAlso: { en: 'See also', km: 'សូមមើលផងដែរ' },
}

export const privacyPolicy: LegalDoc = {
  eyebrow: { en: 'Your data, handled with care', km: 'ទិន្នន័យរបស់អ្នក ត្រូវបានថែរក្សាដោយយកចិត្តទុកដាក់' },
  title: { en: 'Privacy Policy', km: 'គោលការណ៍ឯកជនភាព' },
  intro: {
    en: 'This policy explains what information Bok Tou collects, why we collect it, and the choices you have. It covers this website, the QR ordering system we provide to shops, and the guests who order through it.',
    km: 'គោលការណ៍នេះពន្យល់អំពីព័ត៌មានដែល Bok Tou ប្រមូល មូលហេតុដែលយើងប្រមូល និងជម្រើសដែលអ្នកមាន។ វាគ្របដណ្តប់លើគេហទំព័រនេះ ប្រព័ន្ធកុម្ម៉ង់តាម QR ដែលយើងផ្តល់ជូនហាង និងភ្ញៀវដែលកុម្ម៉ង់តាមរយៈប្រព័ន្ធនេះ។',
  },
  updated: LEGAL_UPDATED,
  sections: [
    {
      id: 'information-we-collect',
      title: { en: 'Information we collect', km: 'ព័ត៌មានដែលយើងប្រមូល' },
      body: [{ en: 'We collect only what we need to run the service:', km: 'យើងប្រមូលតែព័ត៌មានដែលចាំបាច់សម្រាប់ដំណើរការសេវាប៉ុណ្ណោះ៖' }],
      list: [
        { en: 'Shop owners: your name, shop name, email address, phone number, and the details you send us in an enquiry.', km: 'ម្ចាស់ហាង៖ ឈ្មោះ ឈ្មោះហាង អាសយដ្ឋានអ៊ីមែល លេខទូរស័ព្ទ និងព័ត៌មានដែលអ្នកផ្ញើមកយើងក្នុងការសាកសួរ។' },
        { en: 'Shop content: menus, prices, photos, table setup, and settings you add to your shop.', km: 'មាតិកាហាង៖ ម៉ឺនុយ តម្លៃ រូបភាព ការរៀបចំតុ និងការកំណត់ដែលអ្នកបញ្ចូលក្នុងហាងរបស់អ្នក។' },
        { en: 'Subscription records: your plan, billing period, and payment status. We do not store full card or bank account numbers.', km: 'កំណត់ត្រាការជាវ៖ គម្រោង រយៈពេលបង់ប្រាក់ និងស្ថានភាពការបង់ប្រាក់។ យើងមិនរក្សាទុកលេខកាត ឬលេខគណនីធនាគារពេញលេញទេ។' },
        { en: 'Guest orders: the table, items, notes, and order time. A guest may also enter a name so staff know who the order is for.', km: 'ការកុម្ម៉ង់របស់ភ្ញៀវ៖ លេខតុ មុខម្ហូប កំណត់ចំណាំ និងពេលវេលាកុម្ម៉ង់។ ភ្ញៀវអាចបញ្ចូលឈ្មោះ ដើម្បីឱ្យបុគ្គលិកដឹងថាការកុម្ម៉ង់នោះសម្រាប់នរណា។' },
        { en: 'Location check: when a shop turns it on, the guest’s device location is checked once to confirm they are at the shop. We do not keep a location history.', km: 'ការពិនិត្យទីតាំង៖ នៅពេលហាងបើកមុខងារនេះ ទីតាំងឧបករណ៍ភ្ញៀវត្រូវបានពិនិត្យម្តង ដើម្បីបញ្ជាក់ថាពួកគេនៅហាង។ យើងមិនរក្សាប្រវត្តិទីតាំងទេ។' },
        { en: 'Technical data: basic logs such as IP address, browser type, and pages visited, used to keep the service secure and working.', km: 'ទិន្នន័យបច្ចេកទេស៖ កំណត់ហេតុមូលដ្ឋាន ដូចជាអាសយដ្ឋាន IP ប្រភេទកម្មវិធីរុករក និងទំព័រដែលបានចូលមើល ដើម្បីរក្សាសុវត្ថិភាព និងដំណើរការសេវា។' },
      ],
    },
    {
      id: 'how-we-use',
      title: { en: 'How we use it', km: 'របៀបដែលយើងប្រើប្រាស់' },
      body: [{ en: 'We use this information to:', km: 'យើងប្រើព័ត៌មាននេះដើម្បី៖' }],
      list: [
        { en: 'deliver orders from guests to the right shop and table;', km: 'បញ្ជូនការកុម្ម៉ង់ពីភ្ញៀវទៅហាង និងតុដែលត្រឹមត្រូវ។' },
        { en: 'set up, run, and support your shop’s account;', km: 'រៀបចំ ដំណើរការ និងគាំទ្រគណនីហាងរបស់អ្នក។' },
        { en: 'manage subscriptions and reply to enquiries;', km: 'គ្រប់គ្រងការជាវ និងឆ្លើយតបការសាកសួរ។' },
        { en: 'keep the service secure, prevent misuse, and fix problems.', km: 'រក្សាសុវត្ថិភាពសេវា ការពារការប្រើប្រាស់ខុស និងដោះស្រាយបញ្ហា។' },
      ],
    },
    {
      id: 'sharing',
      title: { en: 'Who we share it with', km: 'អ្នកដែលយើងចែករំលែកជាមួយ' },
      body: [
        { en: 'We do not sell personal information. A guest’s order is shared with the shop they order from. We also use trusted providers for hosting, databases, file storage, and order notifications (such as Telegram alerts a shop chooses to turn on). They process data only to provide those services to us.', km: 'យើងមិនលក់ព័ត៌មានផ្ទាល់ខ្លួនទេ។ ការកុម្ម៉ង់របស់ភ្ញៀវត្រូវបានចែករំលែកជាមួយហាងដែលពួកគេកុម្ម៉ង់។ យើងក៏ប្រើអ្នកផ្តល់សេវាដែលទុកចិត្តបាន សម្រាប់ការបង្ហោះ មូលដ្ឋានទិន្នន័យ ការផ្ទុកឯកសារ និងការជូនដំណឹងការកុម្ម៉ង់ (ដូចជាការជូនដំណឹង Telegram ដែលហាងជ្រើសរើសបើក)។ ពួកគេដំណើរការទិន្នន័យតែដើម្បីផ្តល់សេវាទាំងនោះដល់យើងប៉ុណ្ណោះ។' },
        { en: 'We may disclose information if the law requires it, or to protect the rights and safety of our users and the public.', km: 'យើងអាចបង្ហាញព័ត៌មាន ប្រសិនបើច្បាប់តម្រូវ ឬដើម្បីការពារសិទ្ធិ និងសុវត្ថិភាពរបស់អ្នកប្រើប្រាស់ និងសាធារណជន។' },
      ],
    },
    {
      id: 'shops-and-guests',
      title: { en: 'Shops and their guests', km: 'ហាង និងភ្ញៀវរបស់ពួកគេ' },
      body: [{ en: 'Each shop decides what it asks guests for and how it uses order details. For questions about a specific shop’s use of your order, contact that shop directly. We help shops respond to these requests where we can.', km: 'ហាងនីមួយៗសម្រេចថាតើត្រូវសួរភ្ញៀវអ្វីខ្លះ និងប្រើព័ត៌មានការកុម្ម៉ង់យ៉ាងដូចម្តេច។ សម្រាប់សំណួរអំពីការប្រើប្រាស់ការកុម្ម៉ង់របស់អ្នកដោយហាងណាមួយ សូមទាក់ទងហាងនោះដោយផ្ទាល់។ យើងជួយហាងឆ្លើយតបសំណើទាំងនេះតាមដែលអាចធ្វើបាន។' }],
    },
    {
      id: 'cookies',
      title: { en: 'Cookies and local storage', km: 'ខូគី និងការផ្ទុកក្នុងឧបករណ៍' },
      body: [{ en: 'This website stores your theme and language choice in your browser so the site remembers them. The ordering system may store a short-lived session so your cart and order status work. We do not use advertising cookies.', km: 'គេហទំព័រនេះរក្សាទុកការជ្រើសរើសរចនាបថ និងភាសារបស់អ្នកក្នុងកម្មវិធីរុករក ដើម្បីឱ្យគេហទំព័រចងចាំវា។ ប្រព័ន្ធកុម្ម៉ង់អាចរក្សាទុកវគ្គខ្លីៗ ដើម្បីឱ្យរទេះ និងស្ថានភាពការកុម្ម៉ង់ដំណើរការ។ យើងមិនប្រើខូគីផ្សាយពាណិជ្ជកម្មទេ។' }],
    },
    {
      id: 'retention-security',
      title: { en: 'Keeping and protecting data', km: 'ការរក្សាទុក និងការពារទិន្នន័យ' },
      body: [{ en: 'We keep information only as long as needed for the purposes above, or as the law requires. When a shop closes its account, we delete or anonymise its data within a reasonable time. We use access controls and encrypted connections to protect data, but no online service can be fully secure.', km: 'យើងរក្សាទុកព័ត៌មានតែក្នុងរយៈពេលចាំបាច់សម្រាប់គោលបំណងខាងលើ ឬតាមការតម្រូវរបស់ច្បាប់។ នៅពេលហាងបិទគណនី យើងលុប ឬធ្វើឱ្យទិន្នន័យអនាមិក ក្នុងរយៈពេលសមរម្យ។ យើងប្រើការគ្រប់គ្រងសិទ្ធិចូលប្រើ និងការតភ្ជាប់ដែលបានអ៊ិនគ្រីប ដើម្បីការពារទិន្នន័យ ប៉ុន្តែគ្មានសេវាអនឡាញណាមួយមានសុវត្ថិភាពពេញលេញនោះទេ។' }],
    },
    {
      id: 'your-choices',
      title: { en: 'Your choices', km: 'ជម្រើសរបស់អ្នក' },
      body: [{ en: 'You can ask us to see, correct, or delete the personal information we hold about you. Shop owners can update most details from their dashboard. You can also block location access in your browser; some shops may then ask you to order at the counter instead.', km: 'អ្នកអាចស្នើឱ្យយើងបង្ហាញ កែតម្រូវ ឬលុបព័ត៌មានផ្ទាល់ខ្លួនដែលយើងរក្សាទុកអំពីអ្នក។ ម្ចាស់ហាងអាចកែប្រែព័ត៌មានភាគច្រើនពីផ្ទាំងគ្រប់គ្រង។ អ្នកក៏អាចបិទការចូលប្រើទីតាំងក្នុងកម្មវិធីរុករក ហើយហាងខ្លះអាចស្នើឱ្យអ្នកកុម្ម៉ង់នៅតុគិតលុយជំនួសវិញ។' }],
    },
    {
      id: 'changes',
      title: { en: 'Changes to this policy', km: 'ការផ្លាស់ប្តូរគោលការណ៍នេះ' },
      body: [{ en: 'We may update this policy as the service changes. We will change the date at the top, and tell shop owners about important changes by email.', km: 'យើងអាចធ្វើបច្ចុប្បន្នភាពគោលការណ៍នេះ នៅពេលសេវាផ្លាស់ប្តូរ។ យើងនឹងប្តូរកាលបរិច្ឆេទនៅខាងលើ ហើយជូនដំណឹងម្ចាស់ហាងអំពីការផ្លាស់ប្តូរសំខាន់ៗតាមអ៊ីមែល។' }],
    },
  ],
}

export const termsConditions: LegalDoc = {
  eyebrow: { en: 'The fine print, kept simple', km: 'លក្ខខណ្ឌលម្អិត ក្នុងភាសាសាមញ្ញ' },
  title: { en: 'Terms & Conditions', km: 'លក្ខខណ្ឌប្រើប្រាស់' },
  intro: {
    en: 'These terms apply when you use the Bok Tou website or QR ordering service, as a shop owner or as a guest. By using the service, you agree to them.',
    km: 'លក្ខខណ្ឌទាំងនេះអនុវត្តនៅពេលអ្នកប្រើគេហទំព័រ ឬសេវាកុម្ម៉ង់តាម QR របស់ Bok Tou ទោះជាម្ចាស់ហាង ឬជាភ្ញៀវក៏ដោយ។ ដោយប្រើសេវានេះ អ្នកយល់ព្រមនឹងលក្ខខណ្ឌទាំងនេះ។',
  },
  updated: LEGAL_UPDATED,
  sections: [
    {
      id: 'the-service',
      title: { en: 'The service', km: 'សេវាកម្ម' },
      body: [{ en: 'Bok Tou provides a QR ordering system that lets a shop’s guests view the menu and place orders from their phone, and lets the shop manage those orders. Features depend on the plan the shop chooses.', km: 'Bok Tou ផ្តល់ប្រព័ន្ធកុម្ម៉ង់តាម QR ដែលអនុញ្ញាតឱ្យភ្ញៀវរបស់ហាងមើលម៉ឺនុយ និងកុម្ម៉ង់ពីទូរស័ព្ទ ហើយអនុញ្ញាតឱ្យហាងគ្រប់គ្រងការកុម្ម៉ង់ទាំងនោះ។ មុខងារអាស្រ័យលើគម្រោងដែលហាងជ្រើសរើស។' }],
    },
    {
      id: 'shop-accounts',
      title: { en: 'Shop accounts', km: 'គណនីហាង' },
      body: [{ en: 'As a shop owner you agree to:', km: 'ក្នុងនាមជាម្ចាស់ហាង អ្នកយល់ព្រម៖' }],
      list: [
        { en: 'give accurate details and keep your login secure;', km: 'ផ្តល់ព័ត៌មានត្រឹមត្រូវ និងរក្សាសុវត្ថិភាពការចូលគណនីរបស់អ្នក។' },
        { en: 'be responsible for your menu, prices, photos, and anything else you publish;', km: 'ទទួលខុសត្រូវចំពោះម៉ឺនុយ តម្លៃ រូបភាព និងអ្វីៗផ្សេងទៀតដែលអ្នកផ្សព្វផ្សាយ។' },
        { en: 'have the rights to the content you upload;', km: 'មានសិទ្ធិលើមាតិកាដែលអ្នកបញ្ចូល។' },
        { en: 'fulfil guest orders and follow the food safety, consumer, and tax laws that apply to your shop.', km: 'បំពេញការកុម្ម៉ង់របស់ភ្ញៀវ និងគោរពច្បាប់សុវត្ថិភាពចំណីអាហារ អ្នកប្រើប្រាស់ និងពន្ធដារ ដែលអនុវត្តចំពោះហាងរបស់អ្នក។' },
      ],
    },
    {
      id: 'plans-payment',
      title: { en: 'Plans and payment', km: 'គម្រោង និងការបង់ប្រាក់' },
      body: [
        { en: 'Plans and optional services are listed on our pricing page, in USD. Fees are paid in advance for each billing period. If a payment is late, we may pause the shop’s ordering until it is paid.', km: 'គម្រោង និងសេវាបន្ថែមត្រូវបានរាយនៅលើទំព័រតម្លៃ ជាប្រាក់ USD។ ថ្លៃសេវាត្រូវបង់ជាមុនសម្រាប់រយៈពេលនីមួយៗ។ ប្រសិនបើការបង់ប្រាក់យឺត យើងអាចផ្អាកការកុម្ម៉ង់របស់ហាង រហូតដល់បង់រួច។' },
        { en: 'Unless we agree otherwise in writing, fees already paid are not refundable. We will give at least 30 days’ notice before changing the price of an active plan.', km: 'លើកលែងតែយើងយល់ព្រមផ្សេងពីនេះជាលាយលក្ខណ៍អក្សរ ថ្លៃដែលបានបង់រួច មិនអាចប្រគល់វិញបានទេ។ យើងនឹងជូនដំណឹងយ៉ាងហោចណាស់ ៣០ ថ្ងៃ មុនពេលប្តូរតម្លៃគម្រោងដែលកំពុងប្រើ។' },
      ],
    },
    {
      id: 'guests',
      title: { en: 'Guests ordering', km: 'ភ្ញៀវដែលកុម្ម៉ង់' },
      body: [{ en: 'When you order as a guest, your order is with the shop, not with Bok Tou. The shop is responsible for the food, drinks, prices, payment, and service. Please order only for the table you are at.', km: 'នៅពេលអ្នកកុម្ម៉ង់ជាភ្ញៀវ ការកុម្ម៉ង់របស់អ្នកគឺជាមួយហាង មិនមែនជាមួយ Bok Tou ទេ។ ហាងទទួលខុសត្រូវចំពោះអាហារ ភេសជ្ជៈ តម្លៃ ការបង់ប្រាក់ និងសេវា។ សូមកុម្ម៉ង់សម្រាប់តែតុដែលអ្នកកំពុងអង្គុយប៉ុណ្ណោះ។' }],
    },
    {
      id: 'acceptable-use',
      title: { en: 'Acceptable use', km: 'ការប្រើប្រាស់ដែលអាចទទួលយកបាន' },
      body: [{ en: 'Do not misuse the service. This includes placing fake orders, trying to access other shops’ data, interfering with the system, or using it for anything unlawful. We may suspend accounts that break these rules.', km: 'សូមកុំប្រើសេវាខុសគោលបំណង។ នេះរួមមានការកុម្ម៉ង់ក្លែងក្លាយ ការព្យាយាមចូលប្រើទិន្នន័យហាងផ្សេង ការរំខានប្រព័ន្ធ ឬការប្រើវាសម្រាប់អ្វីដែលខុសច្បាប់។ យើងអាចផ្អាកគណនីដែលបំពានច្បាប់ទាំងនេះ។' }],
    },
    {
      id: 'ownership',
      title: { en: 'Ownership', km: 'កម្មសិទ្ធិ' },
      body: [{ en: 'You keep ownership of your shop’s content and give us permission to host and display it to run the service. Bok Tou owns the software, design, and brand.', km: 'អ្នករក្សាកម្មសិទ្ធិលើមាតិកាហាងរបស់អ្នក ហើយអនុញ្ញាតឱ្យយើងបង្ហោះ និងបង្ហាញវា ដើម្បីដំណើរការសេវា។ Bok Tou ជាម្ចាស់កម្មវិធី ការរចនា និងម៉ាកយីហោ។' }],
    },
    {
      id: 'availability-liability',
      title: { en: 'Availability and liability', km: 'ភាពអាចប្រើបាន និងការទទួលខុសត្រូវ' },
      body: [{ en: 'We work to keep the service running, but it may sometimes be unavailable for maintenance or reasons outside our control. The service is provided “as is”. As far as the law allows, we are not liable for indirect losses, such as lost sales, and our total liability is limited to the fees the shop paid us in the three months before the claim.', km: 'យើងខិតខំរក្សាឱ្យសេវាដំណើរការ ប៉ុន្តែពេលខ្លះវាអាចមិនដំណើរការ ដោយសារការថែទាំ ឬមូលហេតុក្រៅការគ្រប់គ្រងរបស់យើង។ សេវាត្រូវបានផ្តល់ “តាមស្ថានភាពជាក់ស្តែង”។ ក្នុងកម្រិតដែលច្បាប់អនុញ្ញាត យើងមិនទទួលខុសត្រូវចំពោះការខាតបង់ប្រយោល ដូចជាការបាត់បង់ការលក់ទេ ហើយការទទួលខុសត្រូវសរុបរបស់យើង កំណត់ត្រឹមថ្លៃដែលហាងបានបង់ឱ្យយើងក្នុងរយៈពេលបីខែមុនការទាមទារ។' }],
    },
    {
      id: 'ending',
      title: { en: 'Ending the service', km: 'ការបញ្ចប់សេវា' },
      body: [{ en: 'A shop can stop its subscription at the end of any billing period. We may end or suspend an account that breaks these terms. After an account ends, we may delete its data as described in our Privacy Policy.', km: 'ហាងអាចបញ្ឈប់ការជាវនៅចុងរយៈពេលបង់ប្រាក់ណាមួយ។ យើងអាចបញ្ចប់ ឬផ្អាកគណនីដែលបំពានលក្ខខណ្ឌទាំងនេះ។ បន្ទាប់ពីគណនីបញ្ចប់ យើងអាចលុបទិន្នន័យរបស់វា ដូចដែលបានពិពណ៌នាក្នុងគោលការណ៍ឯកជនភាព។' }],
    },
    {
      id: 'law-changes',
      title: { en: 'Governing law and changes', km: 'ច្បាប់គ្រប់គ្រង និងការផ្លាស់ប្តូរ' },
      body: [{ en: 'These terms are governed by the laws of the Kingdom of Cambodia. We may update them from time to time; the date at the top shows the latest version, and continuing to use the service means you accept the updated terms.', km: 'លក្ខខណ្ឌទាំងនេះស្ថិតក្រោមច្បាប់នៃព្រះរាជាណាចក្រកម្ពុជា។ យើងអាចធ្វើបច្ចុប្បន្នភាពពួកវាម្តងម្កាល កាលបរិច្ឆេទនៅខាងលើបង្ហាញកំណែចុងក្រោយ ហើយការបន្តប្រើសេវា មានន័យថាអ្នកទទួលយកលក្ខខណ្ឌដែលបានធ្វើបច្ចុប្បន្នភាព។' }],
    },
  ],
}
