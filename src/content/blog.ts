/**
 * Blog content, extracted out of BlogPage.tsx so server components
 * (`app/blog/[slug]/page.tsx`, `app/sitemap.ts`) can import it without pulling
 * in the `'use client'` boundary.
 *
 * `id` doubles as the URL slug - keep it kebab-case, lowercase, and STABLE.
 * Changing an id changes the article's URL and drops whatever ranking it holds;
 * if one must change, add a 301 in next.config.ts.
 */

import { APP_STORE_URL, PLAY_STORE_URL, SOCIAL_LINKS } from '@/constants';

export type ArticleCategory = 'Fairness' | 'City & Culture' | 'Restaurants';

/**
 * Body copy may contain inline links written as [text](href). Root-relative
 * hrefs ("/blog/...", "/#stats") render as internal links; absolute ones open
 * in a new tab. See components/RichText.tsx.
 */
export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'ol' | 'ul'; items: string[] }
  | { type: 'table'; caption?: string; head: string[]; rows: string[][] };

export interface ArticleSection {
  heading: string;
  blocks: ArticleBlock[];
}

export interface ArticleLinkGroup {
  label: string;
  links: Array<{ label: string; href: string }>;
}

export interface Article {
  /** URL slug. Stable - see file header. */
  id: string;
  title: string;
  /** <title> override when the H1 is too long for search results. '| USTART' is appended by the layout. */
  metaTitle?: string;
  /** Named writer, credited at the end of the post. Omit for team-written posts - the top byline then reads "The USTART team". */
  author?: { name: string };
  tag: string;
  category: ArticleCategory;
  /** Meta description + og:description. Keep under ~155 chars. */
  description: string;
  /** Primary query this article targets. Drives internal linking, not a meta tag. */
  targetKeyword: string;
  directAnswer: string;
  introduction: string[];
  keyTakeaways: string[];
  /** Long-form sections rendered after the takeaways, each with its own H2. */
  sections?: ArticleSection[];
  /** "Find USTART online" - social profiles, posts and app links, after the FAQ. */
  elsewhere?: ArticleLinkGroup[];
  faq?: Array<{ q: string; a: string }>;
  /**
   * First publication date (W3C, YYYY-MM-DD). Shown on cards and the article
   * page, and emitted as datePublished. Nothing should predate 2026-08-18 -
   * that is when the /blog/[slug] routes went live and posts first had URLs.
   */
  publishedAt: string;
  /**
   * Last significant content change. Bump this by hand when you materially edit
   * an article; it feeds <lastmod> in the sitemap. Do NOT bump it for typo or
   * styling changes - Google stops trusting lastmod when it can't be verified
   * against real content changes.
   */
  updatedAt: string;
}

export const articles: Article[] = [
  {
    id: 'how-delivery-fees-work',
    title: 'How Delivery Fees Work in Online Food Ordering Platforms',
    tag: '🛵 Fairness',
    category: 'Fairness',
    description:
      'How food delivery fees are actually calculated (distance, demand, weather and rider availability) and why your charge changes between orders.',
    targetKeyword: 'how delivery fees work',
    directAnswer:
      'Delivery fees are usually calculated based on factors such as distance, demand, traffic conditions, weather, and delivery partner availability.',
    introduction: [
      'Delivery fees help food delivery platforms cover the costs of transporting meals from restaurants to customers. However, these fees are not always fixed and can change depending on several factors.',
      'A nearby restaurant may have lower delivery charges than one located farther away. During busy periods or poor weather conditions, fees may increase due to higher demand.',
      'Understanding how delivery charges are calculated helps customers better evaluate the true cost of ordering food online and choose options that provide better value.',
    ],
    keyTakeaways: [
      'Distance often affects delivery charges.',
      'High demand can increase delivery fees.',
      'Understanding delivery costs improves budgeting.',
    ],
    faq: [
      {
        q: 'Why do delivery charges change frequently?',
        a: 'Delivery charges often fluctuate based on demand, distance, and rider availability.',
      },
    ],
    publishedAt: '2026-08-18',
    updatedAt: '2026-08-18',
  },
  {
    id: 'what-is-menu-price-parity',
    title: 'What Is Menu Price Parity and Why Does It Matter?',
    tag: '⚖️ Fairness',
    category: 'Fairness',
    description:
      'Menu price parity means paying the same price online as in-store. Here is what it is, why online prices drift higher, and why it matters for customers.',
    targetKeyword: 'menu price parity',
    directAnswer:
      'Menu price parity means that a restaurant charges the same price for a dish online as it does in-store, helping ensure pricing transparency for customers.',
    introduction: [
      'Many customers notice that food prices can differ between delivery apps and restaurant menus. This often happens because restaurants adjust online prices to manage additional operational costs. Menu price parity aims to eliminate this difference by maintaining consistent pricing across ordering channels.',
      'For customers, it creates greater transparency and trust. For restaurants, it can strengthen customer relationships by providing clarity around pricing. As transparency becomes more important in the food delivery industry, menu price parity is receiving increased attention from both consumers and businesses.',
    ],
    keyTakeaways: [
      'Menu price parity promotes pricing transparency.',
      'Customers can compare prices more confidently.',
      'Consistent pricing improves trust.',
    ],
    faq: [
      {
        q: 'Why are online food prices sometimes higher?',
        a: 'Restaurants may increase prices online to offset platform-related costs and commissions.',
      },
    ],
    publishedAt: '2026-08-21',
    updatedAt: '2026-08-21',
  },
  {
    id: 'real-cost-of-convenience',
    title: 'The Real Cost of Convenience in Food Delivery',
    tag: '💸 Fairness',
    category: 'Fairness',
    description:
      'Delivery fees, packaging charges, service fees and platform costs all sit on top of your meal. A breakdown of what convenience actually costs per order.',
    targetKeyword: 'real cost of food delivery',
    directAnswer:
      'The convenience of food delivery often includes additional costs such as delivery fees, packaging charges, service fees, and platform-related expenses.',
    introduction: [
      'Food delivery has transformed the way people order meals, making it possible to enjoy restaurant food without leaving home or the office. However, convenience comes at a cost. Beyond the price of the meal itself, customers may pay several additional charges that contribute to the final bill.',
      'While many people are willing to pay for convenience, understanding these costs helps them make informed decisions. This article explores the expenses involved in food delivery and explains how convenience impacts overall spending.',
    ],
    keyTakeaways: [
      'Convenience often involves multiple extra charges.',
      'Delivery costs vary across platforms.',
      'Understanding expenses helps customers manage spending.',
    ],
    publishedAt: '2026-09-09',
    updatedAt: '2026-09-09',
  },
  {
    id: 'rain-fees-surge-pricing-peak-charges',
    title: 'Rain Fees, Surge Pricing, and Peak Charges Explained',
    tag: '🌧️ Fairness',
    category: 'Fairness',
    description:
      'Why food delivery costs more when it rains or at peak meal times: what rain fees and surge pricing are, when they apply, and how to order around them.',
    targetKeyword: 'surge pricing food delivery',
    directAnswer:
      'Rain fees and surge pricing are temporary charges applied when delivery demand is high or operating conditions become more challenging.',
    introduction: [
      'Many customers notice higher delivery costs during rainy weather, weekends, or busy meal times. These additional fees are commonly known as surge pricing or peak charges. Delivery platforms use these fees to manage demand and encourage more delivery partners to become available.',
      'While they help maintain service levels, they can also increase the final cost of ordering food. Understanding why these charges exist allows customers to make more informed decisions about when and how they place orders.',
    ],
    keyTakeaways: [
      'Surge pricing usually occurs during high demand.',
      'Weather conditions can affect delivery costs.',
      'Timing can influence the final order price.',
    ],
    publishedAt: '2026-09-16',
    updatedAt: '2026-09-16',
  },
  {
    id: 'are-food-delivery-memberships-worth-it',
    title: 'Are Food Delivery Memberships Really Worth It?',
    tag: '🎟️ Fairness',
    category: 'Fairness',
    description:
      'Free delivery, discounts, priority service. But do food delivery memberships pay for themselves? How to work out the break-even for your ordering habits.',
    targetKeyword: 'food delivery membership worth it',
    directAnswer:
      'Food delivery memberships can provide value for frequent users by offering benefits such as free delivery, discounts, and exclusive offers.',
    introduction: [
      'Many food delivery platforms offer subscription plans designed to help customers save money. These memberships often include benefits such as reduced delivery fees, special discounts, and priority service.',
      'However, whether a membership is worthwhile depends on how often a customer orders food. Frequent users may recover the subscription cost through savings, while occasional users may see limited benefits. This article examines the advantages and limitations of food delivery memberships to help customers make informed decisions.',
    ],
    keyTakeaways: [
      'Membership value depends on ordering frequency.',
      'Frequent users often benefit the most.',
      'Comparing savings against subscription costs is important.',
    ],
    publishedAt: '2026-10-14',
    updatedAt: '2026-10-14',
  },
  {
    id: 'how-to-save-money-ordering-food',
    title: 'How to Save Money While Ordering Food Online',
    tag: '💰 Fairness',
    category: 'Fairness',
    description:
      'Practical ways to cut your food delivery bill: comparing prices, avoiding peak hours, using offers well, and understanding how platform fees stack up.',
    targetKeyword: 'save money ordering food online',
    directAnswer:
      'Customers can save money on food delivery by comparing prices, avoiding peak hours, using offers strategically, and understanding fee structures.',
    introduction: [
      'Food delivery is convenient, but regular ordering can become expensive if customers are not aware of the costs involved. Small charges added across multiple orders can significantly increase monthly spending. Fortunately, there are several ways to reduce costs without sacrificing convenience. From choosing the right ordering time to understanding platform fees and comparing offers, simple habits can lead to meaningful savings. This guide shares practical strategies to help customers get better value from every order.',
    ],
    keyTakeaways: [
      'Small savings add up over time.',
      'Understanding fees helps reduce unnecessary spending.',
      'Strategic ordering can lower costs.',
    ],
    publishedAt: '2026-11-26',
    updatedAt: '2026-11-26',
  },
  {
    id: 'best-lunch-delivery-cyber-city-gurgaon',
    title: 'Best Lunch Delivery Options for Working Professionals in Cyber City Gurgaon',
    tag: '🏢 City & Culture',
    category: 'City & Culture',
    description:
      'What Cyber City professionals actually want from lunch delivery (speed, fair pricing and reliability) and how to order well on a packed workday.',
    targetKeyword: 'lunch delivery cyber city gurgaon',
    directAnswer:
      'Working professionals in Cyber City Gurgaon often prioritize fast delivery, affordable meals, reliable service, and healthy food options during busy workdays.',
    introduction: [
      "Cyber City is one of Gurgaon's busiest business hubs, home to thousands of professionals who depend on food delivery services every day. Whether ordering lunch during a hectic work schedule or arranging meals for team meetings, convenience and reliability are essential.",
      'Customers increasingly seek platforms that offer transparent pricing, timely deliveries, and a wide variety of food choices. Understanding these preferences helps businesses create better dining experiences for working professionals.',
    ],
    keyTakeaways: [
      'Convenience is a major factor for office workers.',
      'Fast delivery is highly valued during lunch hours.',
      'Affordable meal options remain important.',
    ],
    publishedAt: '2026-09-24',
    updatedAt: '2026-09-24',
  },
  {
    id: 'food-delivery-trends-gurgaon-2026',
    title: 'Food Delivery Trends Shaping Gurgaon in 2026',
    tag: '📈 City & Culture',
    category: 'City & Culture',
    description:
      "The trends reshaping Gurgaon's food delivery market in 2026: cloud kitchens, transparent pricing, and customers who have stopped accepting hidden fees.",
    targetKeyword: 'food delivery trends gurgaon',
    directAnswer:
      'Food delivery trends in Gurgaon are being driven by changing consumer expectations, technology adoption, cloud kitchens, and demand for transparent pricing.',
    introduction: [
      "Gurgaon's food delivery market continues to evolve as customers become more selective about where and how they order food. Convenience remains important, but consumers are increasingly looking for affordability, transparency, and reliability.",
      'At the same time, restaurants are exploring new business models such as cloud kitchens and digital-first operations. These changes are shaping the future of food delivery across the city. Understanding emerging trends helps both consumers and businesses adapt to a rapidly changing market.',
    ],
    keyTakeaways: [
      'Consumer expectations are evolving rapidly.',
      'Cloud kitchens continue to grow.',
      'Transparency is becoming a competitive advantage.',
    ],
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
  },
  {
    id: 'rise-of-cloud-kitchens-delhi-ncr',
    title: 'The Rise of Cloud Kitchens in Delhi NCR',
    tag: '☁️ City & Culture',
    category: 'City & Culture',
    description:
      'Cloud kitchens are delivery-only restaurants with no dine-in space. How the model works, why it is growing across Delhi NCR, and what it means for customers.',
    targetKeyword: 'cloud kitchens delhi ncr',
    directAnswer:
      'Cloud kitchens are delivery-only food businesses that prepare meals without a dine-in facility. They help reduce operational costs while serving customers through online food delivery platforms.',
    introduction: [
      "Cloud kitchens have become one of the fastest-growing segments of India's food delivery industry. By eliminating the need for expensive dining spaces, these businesses can focus entirely on food preparation and delivery. This model allows restaurant owners to operate more efficiently while expanding their reach through online ordering platforms. In Delhi NCR, the growing demand for convenience and digital ordering has accelerated the rise of cloud kitchens. Understanding how they work helps customers and restaurant owners better understand the future of food delivery.",
    ],
    keyTakeaways: [
      'Cloud kitchens operate without dine-in facilities.',
      'They reduce operating costs for businesses.',
      'They are driving innovation in food delivery.',
    ],
    faq: [
      {
        q: 'What is a cloud kitchen?',
        a: 'A cloud kitchen is a delivery-only restaurant that serves customers through online ordering platforms.',
      },
    ],
    publishedAt: '2026-10-06',
    updatedAt: '2026-10-06',
  },
  {
    id: 'why-gurgaon-professionals-look-for-alternatives',
    title: 'Why Gurgaon Professionals Are Looking for Better Food Delivery Alternatives',
    tag: '🔎 City & Culture',
    category: 'City & Culture',
    description:
      'Rising fees, inconsistent service and opaque pricing are pushing Gurgaon professionals to switch food delivery apps. What they expect from an alternative.',
    targetKeyword: 'best food delivery alternative gurgaon',
    directAnswer:
      'Many Gurgaon professionals are looking for better food delivery options because they want transparent pricing, reliable service, faster deliveries, and greater value for money.',
    introduction: [
      'Food delivery has become an essential part of daily life for working professionals. However, rising costs, hidden fees, inconsistent delivery experiences, and changing customer expectations are encouraging many users to explore alternative platforms.',
      "Today's consumers are more informed than ever and expect clear pricing, dependable service, and quality food. As Gurgaon continues to grow as a major business hub, food delivery platforms must adapt to these evolving needs. This article explores the key factors influencing consumer preferences and what professionals now expect from food delivery services.",
    ],
    keyTakeaways: [
      'Professionals value transparency and affordability.',
      'Reliable delivery remains a top priority.',
      'Consumer expectations are evolving rapidly.',
    ],
    faq: [
      {
        q: 'What do working professionals want from food delivery apps?',
        a: 'Most professionals want fair pricing, convenience, reliability, and a smooth ordering experience.',
      },
    ],
    publishedAt: '2026-11-04',
    updatedAt: '2026-11-04',
  },
  {
    id: 'top-food-ordering-habits-delhi-ncr',
    title: 'Top Food Ordering Habits of Delhi NCR Consumers',
    tag: '🍽️ City & Culture',
    category: 'City & Culture',
    description:
      'How Delhi NCR orders food (office lunches, family dinners, late-night cravings) and the factors that decide which app people actually open.',
    targetKeyword: 'food ordering habits delhi ncr',
    directAnswer:
      'Consumers in Delhi NCR primarily prioritize convenience, affordability, delivery speed, food quality, and discounts when ordering food online.',
    introduction: [
      "Online food ordering has become deeply integrated into everyday life across Delhi NCR. Whether it's office lunches, family dinners, weekend treats, or late-night cravings, customers have developed unique ordering patterns based on their lifestyles and preferences. Factors such as convenience, pricing, delivery speed, and restaurant variety strongly influence purchasing decisions. Understanding these habits helps businesses improve customer experiences while adapting to changing market trends. This article examines the most common food ordering behaviors shaping the region's rapidly growing delivery ecosystem.",
    ],
    keyTakeaways: [
      'Convenience drives food ordering decisions.',
      'Price and discounts remain important.',
      'Consumer habits continue to evolve.',
    ],
    faq: [
      {
        q: 'What influences food ordering decisions the most?',
        a: 'Convenience, price, food quality, and delivery speed are among the biggest factors.',
      },
    ],
    publishedAt: '2026-11-18',
    updatedAt: '2026-11-18',
  },
  {
    id: 'how-hyperlocal-delivery-is-changing-food-ordering',
    title: 'How Hyperlocal Delivery Is Changing Food Ordering in Gurgaon',
    tag: '📍 City & Culture',
    category: 'City & Culture',
    description:
      'Hyperlocal delivery pairs you with nearby restaurants to cut wait times and keep food hot. Why the model is reshaping food ordering across Gurgaon.',
    targetKeyword: 'hyperlocal food delivery gurgaon',
    directAnswer:
      'Hyperlocal delivery connects customers with nearby restaurants, reducing delivery times and improving overall food quality and customer satisfaction.',
    introduction: [
      'Hyperlocal delivery has emerged as an effective solution for improving food delivery experiences in growing cities like Gurgaon. By focusing on restaurants within a specific geographic area, businesses can provide faster deliveries while ensuring food arrives fresher.',
      'Customers benefit from shorter waiting times, while local restaurants gain greater visibility within their communities. As demand for speed and convenience continues to increase, hyperlocal delivery models are becoming an important part of the modern food delivery ecosystem.',
    ],
    keyTakeaways: [
      'Hyperlocal delivery improves speed and efficiency.',
      'Customers receive fresher meals.',
      'Local restaurants gain greater visibility.',
    ],
    faq: [
      {
        q: 'What is hyperlocal food delivery?',
        a: 'Hyperlocal delivery focuses on delivering products from businesses located near the customer.',
      },
    ],
    publishedAt: '2026-10-22',
    updatedAt: '2026-10-22',
  },
  {
    id: 'why-restaurants-raise-prices',
    title: 'Why Restaurants Raise Prices on Food Delivery Platforms',
    tag: '📊 Restaurants',
    category: 'Restaurants',
    description:
      'The same dish often costs more online than in the restaurant. Commissions, packaging and marketing costs explain the gap: here is how the economics work.',
    targetKeyword: 'why food costs more online than restaurant',
    directAnswer:
      'Restaurants often increase online menu prices to offset commissions, packaging expenses, promotional costs, and other operational fees associated with food delivery platforms.',
    introduction: [
      'Many customers notice that the same meal can cost more online than it does in a restaurant. This pricing difference is often a result of additional expenses that restaurants face when operating through delivery platforms.',
      'From commission fees and packaging costs to marketing expenses and platform-related charges, businesses must account for several costs that do not exist with dine-in orders. Understanding these factors helps customers gain a clearer picture of restaurant pricing and the economics behind online food delivery.',
    ],
    keyTakeaways: [
      'Online operations involve additional costs.',
      'Restaurants adjust prices to maintain profitability.',
      'Pricing differences are common across delivery platforms.',
    ],
    faq: [
      {
        q: 'Why does food cost more online than in restaurants?',
        a: 'Restaurants often adjust prices online to cover platform commissions and operational expenses.',
      },
    ],
    publishedAt: '2026-09-02',
    updatedAt: '2026-09-02',
  },
  {
    id: 'food-delivery-delhi-ncr-guide',
    title: 'Food Delivery in Delhi NCR: A Simple Guide by USTART',
    tag: '🏙️ City & Culture',
    category: 'City & Culture',
    description:
      'A simple guide to food delivery in Delhi NCR, covering restaurant choice, clear pricing, local ordering patterns and USTART\'s delivery experience.',
    targetKeyword: 'food delivery delhi ncr',
    directAnswer:
      'Food delivery in Delhi NCR lets customers order meals from local restaurants without travelling, while USTART connects customers with independent restaurants and delivery riders with upfront fee visibility and free delivery on eligible orders above ₹199.',
    introduction: [
      'If you are looking for food delivery in Delhi NCR, this guide explains how ordering works and what to check before placing an order. You can choose from restaurants and cuisines near your location, whether you need lunch at work, dinner at home or food for a group.',
      'USTART is a food delivery marketplace that connects customers with independent restaurants and delivery riders. Customers can discover restaurants, browse menus, review applicable charges and place an order from their home, workplace or another eligible location without travelling to the restaurant.',
      'Delhi NCR has very different food-ordering patterns across neighbourhoods. A customer working around Cyber City may be ordering during a short weekday lunch window, while someone in Dwarka may be ordering dinner for a family at home. In Hauz Khas and Saket, late-evening ordering can be influenced by cafes, restaurants, entertainment and residential demand.',
      'East of Delhi the pattern changes again. In Noida, the Sector 18 market and the Sector 62 office belt drive daytime orders while the Expressway societies order late in the evening. Ghaziabad localities such as Indirapuram and Vaishali are largely residential and order after the commute home, and in Greater Noida the high-rise towers of Noida Extension and the students of Knowledge Park keep demand running late.',
      'That local difference is why choosing a delivery platform is not only about finding food. Customers also need to know which restaurants are available, understand the final order value and consider conditions such as weather, traffic and restaurant operating hours before ordering.',
    ],
    keyTakeaways: [
      'Food delivery connects Delhi NCR customers with nearby restaurants.',
      'Restaurant availability can change by location and time of day.',
      'Customers should review the final order value before payment.',
    ],
    faq: [
      {
        q: 'What is food delivery in Delhi NCR?',
        a: 'Food delivery allows customers to order meals from restaurants and have them delivered to their home, workplace or another eligible location within the delivery area.',
      },
      {
        q: 'Can I order food online in Gurugram through USTART?',
        a: 'Yes. USTART serves customers across Gurugram, Delhi, Noida, Ghaziabad and Greater Noida, subject to restaurant and delivery availability at the customer\'s location.',
      },
      {
        q: 'Does USTART offer free food delivery?',
        a: 'USTART offers free delivery on eligible orders above ₹199, subject to applicable terms and availability.',
      },
      {
        q: 'Can weather affect food delivery?',
        a: 'Yes. Heavy rain and difficult road conditions can affect traffic and delivery conditions. Actual conditions depend on the location, weather and traffic at the time of the order.',
      },
    ],
    publishedAt: '2026-08-24',
    updatedAt: '2026-11-05',
  },
  {
    id: 'why-food-delivery-bills-increase-at-checkout',
    title: 'Why Food Delivery Bills Increase at Checkout (and How to Avoid It)',
    metaTitle: 'Why Food Delivery Bills Increase at Checkout',
    author: { name: 'Garima Singh' },
    tag: '🧾 Fairness',
    category: 'Fairness',
    description:
      'Delivery fees, platform fees, packaging, taxes, and surge pricing push your bill up at checkout. Here is what each charge means and how to avoid paying more.',
    // Secondary: hidden charges food delivery, platform fee, surge pricing Gurugram.
    targetKeyword: 'food delivery charges at checkout',
    directAnswer:
      'Food delivery bills rise at checkout because extra charges get added on top of the menu price: delivery fees, platform fees, packaging charges, taxes and, at busy times, surge pricing. Each one looks small, but together they can turn a ₹199 meal into a ₹280 to ₹300 order.',
    introduction: [
      'Most of us have seen it happen. You add a burger to your cart, feel good about the price, and then the final screen shows a number you did not plan for. Pricing works differently on every platform, so the only real fix is knowing what each line on your bill means. This guide walks through every common charge, why it exists, and a few simple ways to stop overpaying.',
    ],
    keyTakeaways: [
      'Your final bill is the menu price plus several stacked charges, not one big fee.',
      'Surge and rain charges can raise the same order by a lot at peak times.',
      'Checking the full bill breakdown before paying is the easiest way to save.',
    ],
    sections: [
      {
        heading: 'What charges get added to a food delivery order?',
        blocks: [
          { type: 'p', text: 'A typical checkout can include up to six extra lines on top of what you ordered:' },
          {
            type: 'table',
            caption: 'Common charges added at checkout',
            head: ['Charge', 'What it pays for', 'When it shows up'],
            rows: [
              ['Delivery fee', "The rider's trip to your door", 'Most orders, often higher for longer distances'],
              ['Platform fee', 'Running the app itself', 'A flat amount added to every order on many apps'],
              ['Packaging charge', 'Containers and bags', 'Set by the restaurant, per item or per order'],
              ['Taxes (GST)', 'Government tax on food and services', 'Every order'],
              ['Surge or peak fee', 'Extra riders at busy times', 'Lunch and dinner rush, late nights'],
              ['Rain or weather fee', 'Riders working in bad weather', 'Rainy days and extreme heat'],
            ],
          },
        ],
      },
      {
        heading: 'Why does the menu price look higher online than in the restaurant?',
        blocks: [
          {
            type: 'p',
            text: 'Sometimes the bill grows before you even reach checkout. Delivery apps charge restaurants a commission on every order, and many restaurants [raise their online menu prices](/blog/why-restaurants-raise-prices) to cover it. That means the same dish can cost more in the app than at the counter, even before fees are added.',
          },
          {
            type: 'p',
            text: 'This is called a lack of [menu price parity](/blog/what-is-menu-price-parity). Menu price parity simply means a dish costs the same online and offline.',
          },
        ],
      },
      {
        heading: 'How does surge pricing change your bill?',
        blocks: [
          {
            type: 'p',
            text: '[Surge pricing](/blog/rain-fees-surge-pricing-peak-charges) adds a fee when lots of people order at once, or when fewer riders are available. If you order dinner at 8:30 pm on a rainy Friday, you may pay noticeably more for the exact same meal you would get at 4 pm on a Tuesday. The food did not change. Only the timing did.',
          },
        ],
      },
      {
        heading: 'How can you avoid paying more at checkout?',
        blocks: [
          {
            type: 'ol',
            items: [
              'Open the full bill breakdown before you pay, and read every line.',
              "Compare the menu price with the restaurant's dine-in price when you can.",
              'Order outside peak hours if your plan is flexible.',
              'Do the maths on [memberships](/blog/are-food-delivery-memberships-worth-it). They only pay off if you order often.',
              'Choose platforms with transparent pricing, where the price you see is the price you pay.',
            ],
          },
        ],
      },
      {
        heading: 'How USTART handles checkout pricing',
        blocks: [
          {
            type: 'p',
            text: 'USTART is a food delivery app built in Gurugram around one idea: no checkout plot twists. Menu prices match what restaurants charge offline, there are no hidden fees, and there is no surge pricing, even in rain or at midnight. Because USTART charges restaurants lower commissions, they do not need to inflate menu prices to survive.',
          },
          {
            type: 'p',
            // Draft said 4.8★; the homepage stats strip this links to says 4.6★
            // (changed in c08185a). Keep the two in sync.
            text: 'Customers have rated the app [4.6★](/#stats). If you want the details on how pricing works, the [USTART FAQ](/#faq) covers it, and you can read more about [the team behind USTART](/about).',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Why does my food delivery bill increase at checkout?',
        a: 'Because delivery fees, platform fees, packaging, taxes and sometimes surge charges are added after the menu price.',
      },
      {
        q: 'What is a platform fee?',
        a: 'A flat charge some apps add to every order to cover the cost of running the app. It is separate from the delivery fee.',
      },
      {
        q: 'Why is food more expensive on delivery apps than in the restaurant?',
        a: 'Many restaurants raise online prices to cover the commission delivery apps charge them on each order.',
      },
      {
        q: 'Does USTART charge surge or rain fees?',
        a: 'No. The price stays the same in rain, rush hour or late at night.',
      },
      {
        q: 'How can I save money on food delivery?',
        a: 'Check the full bill breakdown, order outside peak hours, and pick apps where menu prices match offline prices.',
      },
    ],
    elsewhere: [
      {
        label: 'Follow us',
        links: [
          { label: 'Instagram: @ustart.in', href: SOCIAL_LINKS.instagram },
          { label: 'LinkedIn: USTART', href: SOCIAL_LINKS.linkedin },
        ],
      },
      {
        label: 'What the team is saying about USTART',
        links: [
          { label: 'LinkedIn post 1', href: 'https://lnkd.in/p/g4QFn5C9' },
          { label: 'LinkedIn post 2', href: 'https://lnkd.in/p/dqX89QvG' },
          { label: 'LinkedIn post 3', href: 'https://lnkd.in/p/dsVzqAJG' },
        ],
      },
      {
        label: 'Watch creators try USTART',
        links: [
          { label: 'Creator reel', href: 'https://www.instagram.com/reel/Dg1xaebNUes/' },
          { label: 'Creator post 1', href: 'https://www.instagram.com/p/DfCfOEfSdvy/' },
          { label: 'Creator post 2', href: 'https://www.instagram.com/p/Df9sf05s48P/' },
        ],
      },
      {
        label: 'Order now',
        links: [
          { label: 'Download on Google Play', href: PLAY_STORE_URL },
          { label: 'Download on the App Store', href: APP_STORE_URL },
          { label: 'More from the USTART blog', href: '/blog' },
        ],
      },
    ],
    publishedAt: '2026-12-14',
    updatedAt: '2026-12-14',
  },
  {
    id: 'how-food-delivery-time-works',
    title: 'Why Does My Food Delivery Take Longer Than Expected? How Delivery Time Really Works',
    metaTitle: 'Why Food Delivery Takes Longer Than Expected',
    author: { name: 'Garima Singh' },
    tag: '⏱️ City & Culture',
    category: 'City & Culture',
    description:
      'Your app said 25 minutes, your food took 45. Here is how food delivery time is calculated, what causes delays, and how to get your order faster.',
    // Secondary: food delivery time, how delivery ETA works, fast food delivery Gurugram.
    targetKeyword: 'why is my food delivery late',
    directAnswer:
      'Food delivery time is the sum of three parts: how long the restaurant takes to prepare your order, how long it takes to assign a rider, and how long the ride takes. The time shown in the app is an estimate. Delays usually come from a busy kitchen, few riders nearby, traffic, rain or a long distance between you and the restaurant.',
    introduction: [
      '"Arriving in 25 minutes" sounds simple. But behind that number are several moving parts, and any one of them can slip. Once you know how it works, it is much easier to pick orders that arrive on time.',
    ],
    keyTakeaways: [
      'Delivery time = preparation time + rider assignment + travel time.',
      'Peak hours, rain and long distances cause most delays.',
      'Ordering from nearby kitchens is the simplest way to get food faster.',
    ],
    sections: [
      {
        heading: 'The three parts of every delivery',
        blocks: [
          {
            type: 'table',
            caption: 'The three stages of a food delivery and what slows each one down',
            head: ['Stage', 'What happens', 'What slows it down'],
            rows: [
              ['1. Preparation', 'The kitchen accepts and cooks your order', 'Rush hour, large orders, dishes that take long to cook'],
              ['2. Rider assignment', 'The app finds a rider near the restaurant', 'Few riders available, bad weather, late night'],
              ['3. Travel', 'The rider picks up and rides to you', 'Distance, traffic, hard-to-find addresses, gated societies'],
            ],
          },
        ],
      },
      {
        heading: 'Why the time in the app changes',
        blocks: [
          {
            type: 'p',
            text: 'The first estimate is based on typical conditions. As your order moves, the app updates it with real information: the kitchen marking food ready, a rider being assigned, and live traffic. That is why "25 minutes" can quietly become "40 minutes" after you have paid.',
          },
        ],
      },
      {
        heading: 'The most common reasons food arrives late',
        blocks: [
          {
            type: 'ul',
            items: [
              'The kitchen is overloaded. At 1 pm and 9 pm, popular restaurants may be cooking dozens of orders at once.',
              'No rider is free nearby. Your food may be ready and waiting for pickup.',
              'The restaurant is far away. A kitchen 8 km away will almost always take longer than one 2 km away.',
              'Rain and traffic. Gurugram roads during monsoon or office rush slow every ride.',
              'Address problems. Missing tower numbers or gate instructions cost riders minutes.',
            ],
          },
        ],
      },
      {
        heading: 'How to get your food faster',
        blocks: [
          {
            type: 'ol',
            items: [
              'Order from [restaurants close to you](/blog/how-hyperlocal-delivery-is-changing-food-ordering).',
              'Order a little before peak lunch and dinner times.',
              'Choose dishes that are quick to make, like rolls, rice bowls or sandwiches.',
              'Add clear address details: tower, floor, gate number and a landmark.',
              'Keep your phone reachable so the rider can call if needed.',
            ],
          },
        ],
      },
      {
        heading: 'How USTART approaches delivery speed',
        blocks: [
          {
            type: 'p',
            text: 'USTART is a [Gurugram food delivery](/food-delivery/gurgaon) app that uses optimized routes for faster deliveries, with a focus on local, nearby kitchens. And if your order does take a little longer on a rainy day, you will not pay extra for it: USTART has no surge pricing and no rain fees.',
          },
          {
            type: 'p',
            // Draft said 4.8★; kept in sync with the homepage stats strip it links to.
            text: 'Customers rate USTART [4.6★](/#stats). See the [USTART FAQ](/#faq), or read our guide on [rain fees, surge pricing and peak charges](/blog/rain-fees-surge-pricing-peak-charges).',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'How is food delivery time calculated?',
        a: "It adds up the restaurant's preparation time, the time to assign a rider and the travel time to you.",
      },
      {
        q: 'Why does the delivery time change after I order?',
        a: 'The app updates the estimate with live information about the kitchen, rider and traffic.',
      },
      {
        q: 'Why is my food late when the restaurant is close?',
        a: 'The kitchen may be busy or no rider may be free at that moment.',
      },
      {
        q: 'How can I get food delivered faster?',
        a: 'Order from nearby kitchens, avoid peak times and give clear address details.',
      },
      {
        q: 'Does USTART charge extra for delays in rain?',
        a: 'No. USTART has no rain fees or surge pricing.',
      },
    ],
    elsewhere: [
      {
        label: 'Follow us',
        links: [
          { label: 'Instagram: @ustart.in', href: SOCIAL_LINKS.instagram },
          { label: 'LinkedIn: USTART', href: SOCIAL_LINKS.linkedin },
        ],
      },
      {
        label: 'What the team is saying about USTART',
        links: [
          { label: 'LinkedIn post 1', href: 'https://lnkd.in/p/diES2UDc' },
          { label: 'LinkedIn post 2', href: 'https://lnkd.in/p/dqX89QvG' },
          { label: 'LinkedIn post 3', href: 'https://lnkd.in/p/dsVzqAJG' },
        ],
      },
      {
        label: 'Watch creators try USTART',
        links: [
          { label: 'Creator reel', href: 'https://www.instagram.com/reel/Dg1xaebNUes/' },
          { label: 'Creator post 1', href: 'https://www.instagram.com/p/DfCfOEfSdvy/' },
          { label: 'Creator post 2', href: 'https://www.instagram.com/p/Df9sf05s48P/' },
        ],
      },
      {
        label: 'Order now',
        links: [
          { label: 'Download on Google Play', href: PLAY_STORE_URL },
          { label: 'Download on the App Store', href: APP_STORE_URL },
          { label: 'More from the USTART blog', href: '/blog' },
        ],
      },
    ],
    publishedAt: '2026-12-24',
    updatedAt: '2026-12-24',
  },
  {
    id: 'order-team-lunch-office-gurugram',
    title: 'How to Order Team Lunch for Your Office in Gurugram (Without the Chaos)',
    metaTitle: 'How to Order Team Lunch for Your Office in Gurugram',
    author: { name: 'Garima Singh' },
    tag: '🍱 City & Culture',
    category: 'City & Culture',
    description:
      'Ordering lunch for your whole team? A simple step-by-step guide to office food orders in Gurugram, from headcount and budget to dietary needs and timing.',
    // Secondary: team lunch delivery Gurgaon, bulk food order for office, corporate food delivery Gurugram.
    targetKeyword: 'office lunch order gurugram',
    directAnswer:
      'To order team lunch for your office, confirm the headcount and budget per person a day ahead, collect dietary needs (veg, Jain, non-veg, allergies), pick one or two restaurants that can handle a large order, and place the order 60 to 90 minutes before lunch. Choose dishes that travel well and come in shareable portions.',
    introduction: [
      'Team lunches are great for morale. Planning them is not. Someone is vegetarian, someone is Jain, two people are on a diet, the food arrives at 2:30 pm, and the bill is higher than expected. Here is a simple process that takes the stress out of it.',
    ],
    keyTakeaways: [
      'Lock headcount, budget and dietary needs before choosing food.',
      'Order early: large orders take longer to cook.',
      'Shareable, sturdy dishes work best for offices.',
    ],
    sections: [
      {
        heading: 'Step-by-step: planning an office lunch order',
        blocks: [
          {
            type: 'ol',
            items: [
              'Confirm the headcount the day before, and add one or two extra portions.',
              'Set a budget per person, including delivery and other fees.',
              'Collect dietary needs with a quick form or chat poll: veg, non-veg, Jain, vegan, allergies.',
              'Pick one or two restaurants that can handle a large order. Call ahead for orders over 15 to 20 people.',
              'Choose the menu: a mix of veg and non-veg, one rice dish, breads and a dessert.',
              'Order 60 to 90 minutes before lunch, and earlier on busy days.',
              'Share delivery details clearly: building, tower, floor, reception instructions and a contact number.',
            ],
          },
        ],
      },
      {
        heading: 'What to order for a team',
        blocks: [
          {
            type: 'table',
            caption: 'Foods that work well for office lunches and foods to avoid',
            head: ['Works well', 'Avoid'],
            rows: [
              ['Biryani and rice bowls', 'Dishes that get soggy, like fries or dosas'],
              ['Dal, paneer and chicken curries with rotis', 'Very spicy dishes only some people enjoy'],
              ['Combo meals and thalis', 'Lots of separate small orders'],
              ['Wraps and sandwiches for quick lunches', 'Food that needs reheating'],
            ],
          },
        ],
      },
      {
        heading: 'Handling dietary needs properly',
        blocks: [
          {
            type: 'ul',
            items: [
              'Label veg and non-veg clearly, or ask the restaurant to pack them separately.',
              'Order Jain and vegan meals as separate items, not as "special instructions" only.',
              'Ask about allergens like nuts and dairy if anyone has allergies.',
              'Keep at least one light option for people who prefer simple food.',
            ],
          },
        ],
      },
      {
        heading: 'Keeping the budget in check',
        blocks: [
          {
            type: 'ul',
            items: [
              'Combos and thalis give the best value per person.',
              'One large order usually costs less in fees than many individual orders.',
              'Check the full bill for [platform fees, packaging and surge](/blog/why-food-delivery-bills-increase-at-checkout) before you pay.',
              'Avoid ordering at exactly 1 pm on apps that charge [peak fees](/blog/rain-fees-surge-pricing-peak-charges).',
            ],
          },
          {
            type: 'p',
            text: 'Looking for individual lunch options instead? See our guide to the [best lunch delivery options in Cyber City](/blog/best-lunch-delivery-cyber-city-gurgaon).',
          },
        ],
      },
      {
        heading: 'Ordering team lunch with USTART',
        blocks: [
          {
            type: 'p',
            text: 'USTART is a [Gurugram food delivery](/food-delivery/gurgaon) app built for honest pricing: menu prices match what restaurants charge offline, with no hidden fees and no surge at lunch rush. For office admins, that means the budget you plan is the bill you get.',
          },
          {
            type: 'p',
            // Draft said 4.8★; kept in sync with the homepage stats strip it links to.
            text: 'Customers rate USTART [4.6★](/#stats). See the [USTART FAQ](/#faq) to check [delivery to your office](/office-lunch-delivery).',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'How early should I order lunch for my office?',
        a: '60 to 90 minutes before lunch, and earlier for orders over 20 people.',
      },
      {
        q: 'How do I handle different dietary needs in a team order?',
        a: 'Collect them in advance, order Jain and vegan meals separately and label veg and non-veg clearly.',
      },
      {
        q: 'What food is best for office lunches?',
        a: 'Biryani, rice bowls, curries with rotis, thalis and wraps.',
      },
      {
        q: 'How can I keep a team lunch within budget?',
        a: 'Choose combos, place one large order and check the full bill for extra fees.',
      },
      {
        q: 'Does USTART charge peak fees at lunchtime?',
        a: 'No. USTART has no surge or peak-hour pricing.',
      },
    ],
    elsewhere: [
      {
        label: 'Follow us',
        links: [
          { label: 'Instagram: @ustart.in', href: SOCIAL_LINKS.instagram },
          { label: 'LinkedIn: USTART', href: SOCIAL_LINKS.linkedin },
        ],
      },
      {
        label: 'What the team is saying about USTART',
        links: [
          { label: 'LinkedIn post 1', href: 'https://lnkd.in/p/diES2UDc' },
          { label: 'LinkedIn post 2', href: 'https://lnkd.in/p/dqX89QvG' },
          { label: 'LinkedIn post 3', href: 'https://lnkd.in/p/dsVzqAJG' },
        ],
      },
      {
        label: 'Watch creators try USTART',
        links: [
          { label: 'Creator reel', href: 'https://www.instagram.com/reel/Dg1xaebNUes/' },
          { label: 'Creator post 1', href: 'https://www.instagram.com/p/DfCfOEfSdvy/' },
          { label: 'Creator post 2', href: 'https://www.instagram.com/p/Df9sf05s48P/' },
        ],
      },
      {
        label: 'Order now',
        links: [
          { label: 'Download on Google Play', href: PLAY_STORE_URL },
          { label: 'Download on the App Store', href: APP_STORE_URL },
          { label: 'More from the USTART blog', href: '/blog' },
        ],
      },
    ],
    publishedAt: '2026-12-27',
    updatedAt: '2026-12-27',
  },
  {
    id: 'new-years-eve-food-delivery-gurugram',
    title: "Ordering Food on New Year's Eve in Gurugram: How to Avoid Delays and Extra Charges",
    metaTitle: "New Year's Eve Food Delivery in Gurugram: Tips to Avoid Delays",
    author: { name: 'Garima Singh' },
    tag: '🎉 City & Culture',
    category: 'City & Culture',
    description:
      "New Year's Eve is one of the busiest nights for food delivery. Here is how to order in Gurugram without long waits, cancelled orders or surprise charges.",
    // Secondary: NYE party food order Gurgaon, food delivery on 31st December, late night food delivery Gurugram.
    targetKeyword: "new year's eve food delivery gurugram",
    directAnswer:
      "To order food smoothly on New Year's Eve in Gurugram, place your order before 8 pm, choose restaurants close to you, order in one large batch instead of several small ones, and check the final bill for surge or late-night fees. After 9 pm, kitchens and riders are stretched thin, so delays and cancellations become much more likely.",
    introduction: [
      "New Year's Eve is one of the busiest nights of the year for food delivery. House parties, society get-togethers and late-night cravings all hit at the same time. If you are planning to order in on 31st December, a little planning will save you a cold dinner at 12:30 am.",
    ],
    keyTakeaways: [
      'Order early: before 8 pm is the safe window.',
      'Nearby restaurants and simple dishes arrive faster.',
      'Check for surge and late-night fees before you pay.',
    ],
    sections: [
      {
        heading: "Why New Year's Eve orders get delayed",
        blocks: [
          {
            type: 'table',
            caption: "Common New Year's Eve delivery problems and why they happen",
            head: ['Problem', 'Why it happens on 31st'],
            rows: [
              ['Long wait times', 'Kitchens get far more orders than on a normal night'],
              ['No rider available', 'Demand peaks just as many riders take the night off'],
              ['Traffic and road closures', 'Party crowds near Cyber Hub, Sector 29 and Golf Course Road'],
              ['Cancelled orders', 'Restaurants pause orders when they cannot keep up'],
              ['Higher bills', 'Some apps add surge or late-night fees at peak times'],
            ],
          },
        ],
      },
      {
        heading: "A simple New Year's Eve ordering plan",
        blocks: [
          {
            type: 'ol',
            items: [
              'Decide the menu by the afternoon. Agree on what everyone wants before the party starts.',
              'Place the main order between 6 pm and 8 pm. This is before the late rush.',
              'Order everything in one go. One big order is faster and cheaper than three small ones.',
              'Pick restaurants within a short distance. [Shorter rides beat traffic](/blog/how-food-delivery-time-works).',
              'Keep a backup option ready. Save a second restaurant in case your first choice pauses orders.',
              'Stock snacks and drinks earlier in the day. Do not rely on a midnight order for basics.',
            ],
          },
        ],
      },
      {
        heading: 'Food that holds up at a party',
        blocks: [
          {
            type: 'ul',
            items: [
              'Travels well: biryani, kebabs, tikkas, rolls, momos, pizza, pasta',
              'Gets soggy or cold fast: fries, dosas, crispy starters, anything with ice cream',
              'Easy to share: family-size biryani, platters and combo boxes',
            ],
          },
        ],
      },
      {
        heading: 'Check your bill before you pay',
        blocks: [
          {
            type: 'p',
            text: 'On busy nights, some apps add surge, peak or late-night charges on top of delivery and platform fees. Before you confirm, open the [full bill breakdown](/blog/why-food-delivery-bills-increase-at-checkout) and make sure you know what you are paying for. Our guide on [rain fees, surge pricing and peak charges](/blog/rain-fees-surge-pricing-peak-charges) explains each one.',
          },
        ],
      },
      {
        heading: "Ordering with USTART on New Year's Eve",
        blocks: [
          {
            type: 'p',
            // TODO: draft asks for USTART's delivery hours on 31st December here.
            text: 'USTART is a [Gurugram food delivery](/food-delivery/gurgaon) app with one rule that matters a lot on 31st December: the price stays the same at midnight as it does at noon. There is no surge pricing and [no hidden late-night fee](/late-night-food-delivery), and menu prices match what restaurants charge offline.',
          },
          {
            type: 'p',
            // Draft said 4.8★; kept in sync with the homepage stats strip it links to.
            text: 'Customers rate USTART [4.6★](/#stats). See the [USTART FAQ](/#faq) to check delivery in your area.',
          },
        ],
      },
    ],
    faq: [
      {
        q: "What is the best time to order food on New Year's Eve?",
        a: 'Between 6 pm and 8 pm, before the late-night rush.',
      },
      {
        q: "Why are orders cancelled on New Year's Eve?",
        a: 'Restaurants pause orders when their kitchens are overloaded.',
      },
      {
        q: 'Do food delivery apps charge more on 31st December?',
        a: 'Some add surge or late-night fees at peak times. Always check the final bill.',
      },
      {
        q: "What food is best to order for a New Year's party?",
        a: 'Biryani, kebabs, rolls, momos and pizza travel well and are easy to share.',
      },
      {
        q: "Does USTART charge extra on New Year's Eve?",
        a: 'No. USTART has no surge pricing or late-night fees.',
      },
    ],
    elsewhere: [
      {
        label: 'Follow us',
        links: [
          { label: 'Instagram: @ustart.in', href: SOCIAL_LINKS.instagram },
          { label: 'LinkedIn: USTART', href: SOCIAL_LINKS.linkedin },
        ],
      },
      {
        label: 'What the team is saying about USTART',
        links: [
          { label: 'LinkedIn post 1', href: 'https://lnkd.in/p/diES2UDc' },
          { label: 'LinkedIn post 2', href: 'https://lnkd.in/p/dqX89QvG' },
          { label: 'LinkedIn post 3', href: 'https://lnkd.in/p/dsVzqAJG' },
        ],
      },
      {
        label: 'Watch creators try USTART',
        links: [
          { label: 'Creator reel', href: 'https://www.instagram.com/reel/Dg1xaebNUes/' },
          { label: 'Creator post 1', href: 'https://www.instagram.com/p/DfCfOEfSdvy/' },
          { label: 'Creator post 2', href: 'https://www.instagram.com/p/Df9sf05s48P/' },
        ],
      },
      {
        label: 'Order now',
        links: [
          { label: 'Download on Google Play', href: PLAY_STORE_URL },
          { label: 'Download on the App Store', href: APP_STORE_URL },
          { label: 'More from the USTART blog', href: '/blog' },
        ],
      },
    ],
    publishedAt: '2026-12-28',
    updatedAt: '2026-12-28',
  },
  {
    id: 'how-much-food-to-order-for-a-party',
    title: 'How Much Food to Order for a House Party: A Simple Per-Person Guide',
    metaTitle: 'How Much Food to Order for a House Party (Per-Person Guide)',
    author: { name: 'Garima Singh' },
    tag: '🥳 City & Culture',
    category: 'City & Culture',
    description:
      'Not sure how much food to order for your party? A simple per-person guide to starters, mains, rice, breads and desserts, so nobody goes hungry.',
    // Secondary: party food quantity per person, food for 10 people, house party food order Gurugram.
    // Quantities are rough planning guides, not exact rules - keep that wording when editing.
    targetKeyword: 'how much food to order for a party',
    directAnswer:
      'For a typical Indian house party, plan roughly 2 to 3 starter pieces per item per person, about 150 to 200 g of main course per person, half a plate of rice or biryani per person, 2 to 3 rotis or 1 naan per person, and one dessert serving each. Order about 10% extra for a crowd that eats a lot, and less if the party is mostly snacks and drinks.',
    introduction: [
      'Ordering food for a party is a guessing game. Order too little and guests go hungry. Order too much and you are eating leftover paneer for three days. This guide gives you simple, practical numbers so you can order with confidence.',
    ],
    keyTakeaways: [
      'Plan by person, not by dish.',
      'If there are lots of starters, people eat less main course.',
      'Late-night parties need less food per person than dinner parties.',
    ],
    sections: [
      {
        heading: 'Quick per-person guide',
        blocks: [
          {
            type: 'table',
            caption: 'Approximate party food quantities per person and for 10 people',
            head: ['Food', 'Per person (approx.)', 'For 10 people (approx.)'],
            rows: [
              ['Starters (kebabs, tikkas, momos)', '2 to 3 pieces of each item', '2 to 3 plates of each item'],
              ['Main course (curry, dal, sabzi)', '150 to 200 g total', '3 to 4 full portions'],
              ['Rice or biryani', 'Half a plate', '4 to 5 full portions'],
              ['Rotis or naan', '2 to 3 rotis or 1 naan', '25 rotis or 10 to 12 naans'],
              ['Dessert', '1 serving', '10 to 12 servings'],
            ],
          },
          {
            type: 'p',
            text: 'Restaurant portion sizes vary, so check the description for "serves 2" or "serves 4" before ordering.',
          },
        ],
      },
      {
        heading: 'Adjust for your type of party',
        blocks: [
          {
            type: 'ul',
            items: [
              'Dinner party: use the full guide above.',
              'Snacks and drinks party: double the starters, halve the main course, skip rice.',
              'Late-night party (after 10 pm): order about 25% less food overall.',
              'Kids at the party: count two children as roughly one adult.',
              'Big eaters or a long party: add about 10% extra.',
            ],
          },
        ],
      },
      {
        heading: 'How to build a balanced party order',
        blocks: [
          {
            type: 'ol',
            items: [
              'Pick 2 to 3 starters: one veg, one non-veg, one easy finger food.',
              'Pick 2 mains: one rich curry and one lighter dal or sabzi.',
              'Add one rice dish: [biryani](/order/biryani) or jeera rice.',
              'Add breads: rotis go further than naan.',
              'Finish with one dessert everyone can share.',
            ],
          },
        ],
      },
      {
        heading: 'Tips to save money on party orders',
        blocks: [
          {
            type: 'ul',
            items: [
              'Order family packs and combos instead of single portions.',
              'Place one large order instead of several small ones to [save on fees](/blog/how-to-save-money-ordering-food).',
              'Order before peak hours to avoid [surge charges](/blog/rain-fees-surge-pricing-peak-charges).',
              'Choose restaurants close by so food arrives hot.',
            ],
          },
          {
            type: 'p',
            text: "Planning for 31st December? Read our tips on [ordering food on New Year's Eve in Gurugram](/blog/new-years-eve-food-delivery-gurugram).",
          },
        ],
      },
      {
        heading: 'Ordering for parties with USTART',
        blocks: [
          {
            type: 'p',
            text: 'USTART is a [Gurugram food delivery](/food-delivery/gurgaon) app where menu prices match what restaurants charge offline, with no hidden fees and no surge, even on busy party nights. That makes big party orders easier to budget for: the total you plan is the total you pay.',
          },
          {
            type: 'p',
            // Keep in sync with the homepage stats strip it links to.
            text: 'Customers rate USTART [4.6★](/#stats). See the [USTART FAQ](/#faq) to check delivery in your area.',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'How much food should I order per person for a party?',
        a: 'Roughly 2 to 3 starter pieces per item, 150 to 200 g of mains, half a plate of rice and 2 to 3 rotis per person.',
      },
      {
        q: 'How much biryani do I need for 10 people?',
        a: 'About 4 to 5 full portions if there are other dishes, more if biryani is the main dish.',
      },
      {
        q: 'How many starters should I order for a party?',
        a: 'Two to three types, with 2 to 3 pieces of each per person.',
      },
      {
        q: 'Should I order more food for a late-night party?',
        a: 'No. People usually eat about 25% less late at night.',
      },
      {
        q: 'Does USTART charge extra for large orders?',
        a: 'No. USTART has no hidden fees or surge pricing.',
      },
    ],
    elsewhere: [
      {
        label: 'Follow us',
        links: [
          { label: 'Instagram: @ustart.in', href: SOCIAL_LINKS.instagram },
          { label: 'LinkedIn: USTART', href: SOCIAL_LINKS.linkedin },
        ],
      },
      {
        label: 'What the team is saying about USTART',
        links: [
          { label: 'LinkedIn post 1', href: 'https://lnkd.in/p/diES2UDc' },
          { label: 'LinkedIn post 2', href: 'https://lnkd.in/p/dqX89QvG' },
          { label: 'LinkedIn post 3', href: 'https://lnkd.in/p/dsVzqAJG' },
        ],
      },
      {
        label: 'Watch creators try USTART',
        links: [
          { label: 'Creator reel', href: 'https://www.instagram.com/reel/Dg1xaebNUes/' },
          { label: 'Creator post 1', href: 'https://www.instagram.com/p/DfCfOEfSdvy/' },
          { label: 'Creator post 2', href: 'https://www.instagram.com/p/Df9sf05s48P/' },
        ],
      },
      {
        label: 'Order now',
        links: [
          { label: 'Download on Google Play', href: PLAY_STORE_URL },
          { label: 'Download on the App Store', href: APP_STORE_URL },
          { label: 'More from the USTART blog', href: '/blog' },
        ],
      },
    ],
    publishedAt: '2026-12-29',
    updatedAt: '2026-12-29',
  },
  {
    id: 'late-night-food-delivery-gurugram',
    title: 'Late-Night Food Delivery in Gurugram: What to Know Before You Order',
    metaTitle: 'Late-Night Food Delivery in Gurugram: Tips to Order Smart',
    author: { name: 'Garima Singh' },
    tag: '🌙 City & Culture',
    category: 'City & Culture',
    description:
      'Craving food after midnight in Gurugram? Here is what changes on late-night orders, how to avoid extra charges and what to order so it arrives hot.',
    // Secondary: midnight food delivery Gurgaon, 24 hour food delivery Gurugram, late night food near me.
    targetKeyword: 'late night food delivery gurugram',
    directAnswer:
      'Late-night food delivery in Gurugram is easy to find, but it often costs more. Fewer restaurants are open, delivery distances get longer and many apps add late-night or surge fees. To order smart, check which kitchens are still open nearby, compare the final bill and choose food that travels well.',
    introduction: [
      'Gurugram works late. Between night shifts, international calls, exam season and weekend plans, a lot of the city is hungry well after 11 pm. But ordering at midnight is different from ordering at lunch, and not always in a good way. Here is what changes and how to make the most of it.',
    ],
    keyTakeaways: [
      'Fewer kitchens are open late, so options and delivery times change.',
      'Late-night and surge fees can raise the bill even if the menu price stays the same.',
      'Food that travels well, like rolls, biryani and burgers, survives late deliveries best.',
    ],
    sections: [
      {
        heading: 'What changes when you order late at night?',
        blocks: [
          {
            type: 'table',
            caption: 'How food delivery differs between daytime and after 11 pm',
            head: ['Factor', 'Daytime', 'After 11 pm'],
            rows: [
              ['Restaurants open', 'Most kitchens nearby', 'Fewer, often cloud kitchens and QSRs'],
              ['Delivery distance', 'Short', 'Often longer, from the few kitchens still open'],
              ['Extra charges', 'Standard fees', 'Possible late-night or surge fees on many apps'],
              ['Riders available', 'Plenty', 'Fewer, so waits can be longer'],
            ],
          },
        ],
      },
      {
        heading: 'Who orders late in Gurugram?',
        blocks: [
          {
            type: 'ul',
            items: [
              'Night-shift professionals working with US and UK teams in [Cyber City](/food-delivery/gurgaon/cyber-city) and [Udyog Vihar](/food-delivery/gurgaon/udyog-vihar)',
              'Students pulling all-nighters before exams',
              'Friends and flatmates after a night out',
              'Anyone who skipped dinner and remembered at 1 am',
            ],
          },
        ],
      },
      {
        heading: 'How to avoid paying more for late-night orders',
        blocks: [
          {
            type: 'ol',
            items: [
              '[Check the full bill](/blog/why-food-delivery-bills-increase-at-checkout) before paying. Look for any late-night, surge or small-order fee.',
              'Order from nearby kitchens. Shorter distances mean [faster delivery](/blog/how-food-delivery-time-works) and fewer distance charges.',
              'Order together. One bigger order usually costs less in fees than three small ones.',
              'Use apps that do not charge [surge](/blog/rain-fees-surge-pricing-peak-charges). The price should not change just because it is late.',
            ],
          },
        ],
      },
      {
        heading: 'What to order so it arrives hot and fresh',
        blocks: [
          {
            type: 'ul',
            items: [
              'Travels well: rolls and wraps, biryani, burgers, momos, pasta, dal-chawal combos',
              'Travels badly: crispy fries, dosas, ice cream with hot food, anything with a delicate crust',
            ],
          },
        ],
      },
      {
        heading: 'Late-night ordering with USTART',
        blocks: [
          {
            type: 'p',
            text: 'USTART is a [Gurugram food delivery](/food-delivery/gurgaon) app with one simple rule: the price stays the same at midnight as it does at noon. There is no surge pricing and [no hidden late-night fee](/late-night-food-delivery), and menu prices match what restaurants charge offline.',
          },
          {
            type: 'p',
            // Count from src/data/restaurants (snapshot 2026-11-06): 368 Gurugram outlets open at 12:30 am on
            // at least one night a week. Recheck when the snapshot is refreshed.
            text: 'Over 350 [Gurugram restaurants on USTART](/restaurants/gurgaon) are listed as open past midnight.',
          },
          {
            type: 'p',
            // Keep in sync with the homepage stats strip it links to.
            text: 'Customers rate USTART [4.6★](/#stats). Check the [USTART FAQ](/#faq) to see if USTART delivers to your area, or read [the story behind USTART](/about).',
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Is late-night food delivery available in Gurugram?',
        a: 'Yes. Many cloud kitchens and quick-service restaurants deliver late, though fewer options are open after midnight.',
      },
      {
        q: 'Why does late-night delivery cost more?',
        a: 'Some apps add late-night or surge fees, and longer delivery distances can add charges.',
      },
      {
        q: 'What food is best for late-night delivery?',
        a: 'Rolls, biryani, burgers and momos travel well and stay hot.',
      },
      {
        q: 'Does USTART charge extra for late-night orders?',
        a: 'No. USTART has no surge pricing or late-night fees.',
      },
      {
        q: 'How can I get food faster late at night?',
        a: 'Order from kitchens close to you and avoid very small orders from far away.',
      },
    ],
    elsewhere: [
      {
        label: 'Follow us',
        links: [
          { label: 'Instagram: @ustart.in', href: SOCIAL_LINKS.instagram },
          { label: 'LinkedIn: USTART', href: SOCIAL_LINKS.linkedin },
        ],
      },
      {
        label: 'What the team is saying about USTART',
        links: [
          { label: 'LinkedIn post 1', href: 'https://lnkd.in/p/diES2UDc' },
          { label: 'LinkedIn post 2', href: 'https://lnkd.in/p/dqX89QvG' },
          { label: 'LinkedIn post 3', href: 'https://lnkd.in/p/dsVzqAJG' },
        ],
      },
      {
        label: 'Watch creators try USTART',
        links: [
          { label: 'Creator reel', href: 'https://www.instagram.com/reel/Dg1xaebNUes/' },
          { label: 'Creator post 1', href: 'https://www.instagram.com/p/DfCfOEfSdvy/' },
          { label: 'Creator post 2', href: 'https://www.instagram.com/p/Df9sf05s48P/' },
        ],
      },
      {
        label: 'Order now',
        links: [
          { label: 'Download on Google Play', href: PLAY_STORE_URL },
          { label: 'Download on the App Store', href: APP_STORE_URL },
          { label: 'More from the USTART blog', href: '/blog' },
        ],
      },
    ],
    publishedAt: '2026-12-30',
    updatedAt: '2026-12-30',
  },
];

export const ARTICLE_CATEGORIES: ArticleCategory[] = ['Fairness', 'City & Culture', 'Restaurants'];

/** Newest first - the order readers expect on an index page. */
export const articlesByNewest: Article[] = [...articles].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt)
);

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * "2026-08-18" -> "18 Aug 2026". Parsed by hand rather than through Date/Intl so
 * the server and the browser can never disagree (timezone or locale) and cause
 * a hydration mismatch.
 */
export const formatArticleDate = (iso: string): string => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

/** Estimated reading time in whole minutes (~200 wpm), never less than 1. */
export const readingTime = (article: Article): number => {
  const sectionText = (article.sections ?? []).flatMap((section) => [
    section.heading,
    ...section.blocks.flatMap((block) =>
      block.type === 'p' ? [block.text] : block.type === 'table' ? block.rows.flat() : block.items
    ),
  ]);
  const text = [
    article.directAnswer,
    ...article.introduction,
    ...article.keyTakeaways,
    ...sectionText,
    ...(article.faq ?? []).flatMap((f) => [f.q, f.a]),
  ]
    .join(' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'); // count link text, not URLs
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
};

export const getArticleBySlug = (slug: string): Article | undefined =>
  articles.find((article) => article.id === slug);

/** Related posts for internal linking: same category first, then anything else. */
export const getRelatedArticles = (slug: string, limit = 3): Article[] => {
  const current = getArticleBySlug(slug);
  if (!current) return articles.slice(0, limit);

  const sameCategory = articles.filter((a) => a.id !== slug && a.category === current.category);
  const rest = articles.filter((a) => a.id !== slug && a.category !== current.category);

  return [...sameCategory, ...rest].slice(0, limit);
};
