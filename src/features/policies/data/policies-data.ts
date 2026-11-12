/**
 * Legal & Operational Policies Data Model
 * Status: Draft for Stakeholder & Legal Review
 */

export interface PolicySection {
  id: string;
  slug: string;
  title: string;
  summary: string;
  lastUpdated: string;
  paragraphs: string[];
}

export const PLATFORM_POLICIES: PolicySection[] = [
  {
    id: 'privacy',
    slug: 'privacy',
    title: 'Privacy Policy',
    summary: 'How information is treated, collected, and protected across the platform.',
    lastUpdated: 'November 2026 (Draft)',
    paragraphs: [
      'The Divine Heritage operates with a commitment to individual privacy and confidential handling of all personal records. When visitors submit contact enquiries, subscribe to publications, or register orders, information is collected strictly for fulfilling requested communication and services.',
      'We do not sell, license, or monetize customer data. Electronic payments are processed securely through certified payment gateways (such as Paystack). No credit or debit card numbers, PINs, or banking credentials are ever stored on our servers.',
      'Subscribers to The Heritage Dispatch may opt out at any time using the unsubscribe link provided in communications.',
    ],
  },
  {
    id: 'terms',
    slug: 'terms',
    title: 'Terms of Service',
    summary: 'Guidelines governing access, intellectual property, and platform engagement.',
    lastUpdated: 'November 2026 (Draft)',
    paragraphs: [
      'All materials, essays, book manuscripts, cover artwork, and media published on The Divine Heritage represent the proprietary intellectual property of Mr Emmanuel, protected under national and international copyright law.',
      'Visitors may access and read published content for personal enrichment and study. Reproduction, republication, commercial redistribution, or automated harvesting of text or assets without prior written consent is strictly prohibited.',
    ],
  },
  {
    id: 'digital-products',
    slug: 'digital-products',
    title: 'Digital Product Delivery Policy',
    summary: 'Protocols governing digital book downloads, access tokens, and file security.',
    lastUpdated: 'November 2026 (Draft)',
    paragraphs: [
      'Digital publications (ePub and PDF editions) are delivered electronically upon verified confirmation of payment.',
      'Purchasers receive a secure, time-limited download link via email and the order confirmation screen. To safeguard copyright, download links expire after a designated period and carry a maximum download threshold.',
      'If you encounter difficulty accessing purchased digital assets, please submit an enquiry through our official Contact page referencing your verified transaction code.',
    ],
  },
  {
    id: 'refunds',
    slug: 'refunds',
    title: 'Refund & Cancellation Policy',
    summary: 'Standard terms for physical returns and digital purchases.',
    lastUpdated: 'November 2026 (Draft)',
    paragraphs: [
      'Due to the immediate access granted to electronic files, purchases of digital publications are generally non-refundable once download links have been accessed, except in cases of technical defects verified by our support team.',
      'For physical volumes, requests for replacement or refund due to manufacturing defects or damage during transit must be submitted within 7 days of verified delivery with supporting photographic evidence.',
    ],
  },
  {
    id: 'shipping',
    slug: 'shipping',
    title: 'Shipping & Fulfilment Policy',
    summary: 'Logistics, delivery timelines, and shipment tracking.',
    lastUpdated: 'November 2026 (Draft)',
    paragraphs: [
      'Physical book shipments are processed through registered logistics partners. Shipping fees are calculated based on delivery destination during the checkout process.',
      'Upon dispatch from our distribution center, tracking references are communicated via email to enable real-time tracking.',
    ],
  },
];

