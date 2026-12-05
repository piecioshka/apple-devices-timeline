import type { LocalizedText } from './devices';
import type { CategorySlug } from '@/lib/categories';
import type { ProductLine } from '@/lib/lines';
import type { ThumbnailKey } from '@/lib/thumbnails';

export interface Rumor {
  /** Stable slug; becomes the device id once Apple announces the product. */
  id: string;
  /** Rumored name; a working name when the press has not settled on one. */
  name: string;
  category: CategorySlug;
  /** Product line from `src/lib/lines.ts`; the index at the bottom of the page lists the rumor under it. */
  line: ProductLine;
  /** Pictogram key from `src/lib/thumbnails.ts`. */
  thumbnail: ThumbnailKey;
  /**
   * Expected announcement window: a month (`2026-10`), a half-year
   * (`2027-H1`) or a year (`2028`). See `src/lib/rumors.ts`.
   */
  expectedAt: string;
  /** What the reports expect the device to bring, per locale. */
  summary: LocalizedText;
  /** Outlets or analysts behind the rumor, most cited first. */
  sources: string[];
}

// Unannounced devices the press expects next, as of `DATA_UPDATED_AT` in
// `meta.ts`. Nothing here is confirmed by Apple; the summaries report what the
// named sources claim. When Apple announces a device, move it to `devices.ts`
// (same id) and delete it here. Rumors whose window has passed are removed,
// not kept as misses.
//
// Scope: same categories as the timeline, hardware only, and only rumors with
// a named source and an expected window within about two years.
// Ordered furthest window first, like the page: time runs backwards down the
// page, so the soonest rumors sit right above the latest announcements.
export const rumors: Rumor[] = [
  // 2028
  {
    id: 'tabletop-robot',
    name: 'Tabletop robot',
    category: 'home',
    line: 'Tabletop robot',
    thumbnail: 'robot',
    expectedAt: '2028',
    summary: {
      en: 'Display on a motorized arm that turns toward you, with a conversational Siri persona; Bloomberg’s timing has slipped from 2027 to 2028 and the target price is around $1,000.',
      pl: 'Ekran na ruchomym ramieniu, które obraca się w stronę użytkownika, z konwersacyjną Siri; według Bloomberga termin przesunął się z 2027 na 2028, cena docelowa około 1000 dolarów.',
    },
    sources: ['Bloomberg'],
  },
  // 2027
  {
    id: 'airpods-pro-camera',
    name: 'AirPods Pro with cameras',
    category: 'audio',
    line: 'AirPods Pro',
    thumbnail: 'airpods',
    expectedAt: '2027',
    summary: {
      en: 'Infrared cameras for gesture control and Visual Intelligence on the H3 chip; Bloomberg says 2027, Ming-Chi Kuo had argued for late 2026.',
      pl: 'Kamery na podczerwień do sterowania gestami i Visual Intelligence, czip H3; Bloomberg mówi o 2027, Ming-Chi Kuo obstawiał koniec 2026.',
    },
    sources: ['Bloomberg', 'Ming-Chi Kuo'],
  },
  // Second half of 2027
  {
    id: 'iphone-20',
    name: '20th-anniversary iPhone',
    category: 'iphone',
    line: 'iPhone',
    thumbnail: 'iphone-island',
    expectedAt: '2027-H2',
    summary: {
      en: 'Higher-end model for the iPhone’s 20th year, with glass curving around all four edges and an edge-to-edge display.',
      pl: 'Model z wyższej półki na 20-lecie iPhone’a, ze szkłem zaokrąglonym na wszystkich krawędziach i ekranem od krawędzi do krawędzi.',
    },
    sources: ['Bloomberg', 'The Information', 'Ming-Chi Kuo'],
  },
  {
    id: 'apple-glasses',
    name: 'Apple smart glasses',
    category: 'vision',
    line: 'Smart glasses',
    thumbnail: 'glasses',
    expectedAt: '2027-H2',
    summary: {
      en: 'Display-free glasses with cameras, speakers and Siri, priced like designer frames; Bloomberg expects an unveiling at WWDC 2027 and sales by the end of that year.',
      pl: 'Okulary bez wyświetlacza, z kamerami, głośnikami i Siri, w cenie markowych oprawek; Bloomberg spodziewa się pokazu na WWDC 2027 i sprzedaży pod koniec tego roku.',
    },
    sources: ['Bloomberg'],
  },
  // First half of 2027
  {
    id: 'iphone-18',
    name: 'iPhone 18',
    category: 'iphone',
    line: 'iPhone',
    thumbnail: 'iphone-island',
    expectedAt: '2027-H1',
    summary: {
      en: 'The standard model moves to spring as Apple splits the lineup between two launches; A20 chip, 9 GB of memory and longer battery life, expected around February or March.',
      pl: 'Podstawowy model przechodzi na wiosnę po podziale linii na dwie premiery; czip A20, 9 GB pamięci i dłuższa praca na baterii, spodziewany w lutym lub marcu.',
    },
    sources: ['Bloomberg', 'Nikkei Asia', 'Ming-Chi Kuo'],
  },
  {
    id: 'iphone-18e',
    name: 'iPhone 18e',
    category: 'iphone',
    line: 'iPhone e',
    thumbnail: 'iphone-island',
    expectedAt: '2027-H1',
    summary: {
      en: 'Budget model on the A20 chip with 9 GB of memory, following the spring cadence of the 16e and 17e; expected around February or March.',
      pl: 'Budżetowy model z czipem A20 i 9 GB pamięci, w rytmie wiosennych premier 16e i 17e; spodziewany w lutym lub marcu.',
    },
    sources: ['Bloomberg', 'MacRumors'],
  },
  {
    id: 'iphone-air-2',
    name: 'iPhone Air 2',
    category: 'iphone',
    line: 'iPhone Air',
    thumbnail: 'iphone-island',
    expectedAt: '2027-H1',
    summary: {
      en: 'A20 Pro, an Ultra Wide camera, a smaller Dynamic Island, a bigger battery and Apple’s C2 modem; pushed from 2026 after weak sales of the first Air, now in the second spring wave.',
      pl: 'A20 Pro, aparat ultraszerokokątny, mniejsza Dynamic Island, większa bateria i modem C2 od Apple; przesunięty z 2026 po słabej sprzedaży pierwszego Aira, teraz w drugiej wiosennej fali.',
    },
    sources: ['Bloomberg', 'Nikkei Asia', 'Ming-Chi Kuo'],
  },
  {
    id: 'ipad-12',
    name: 'iPad (12th generation)',
    category: 'ipad',
    line: 'iPad',
    thumbnail: 'ipad',
    expectedAt: '2027-H1',
    summary: {
      en: 'A19 chip that brings Apple Intelligence to the cheapest iPad, the N1 chip with Wi-Fi 7 and the C1X modem; expected around February or March.',
      pl: 'Czip A19, który wnosi Apple Intelligence do najtańszego iPada, czip N1 z Wi-Fi 7 i modem C1X; spodziewany w lutym lub marcu.',
    },
    sources: ['Bloomberg'],
  },
  {
    id: 'ipad-air-m5',
    name: 'iPad Air (M5)',
    category: 'ipad',
    line: 'iPad Air',
    thumbnail: 'ipad',
    expectedAt: '2027-H1',
    summary: {
      en: 'First iPad Air with an OLED display, in a thinner and lighter body with the M5; part of the second spring wave.',
      pl: 'Pierwszy iPad Air z ekranem OLED, w cieńszej i lżejszej obudowie z M5; część drugiej wiosennej fali.',
    },
    sources: ['Bloomberg'],
  },
  {
    id: 'ipad-pro-m6',
    name: 'iPad Pro (M6)',
    category: 'ipad',
    line: 'iPad Pro',
    thumbnail: 'ipad',
    expectedAt: '2027-H1',
    summary: {
      en: 'New chip and vapor-chamber cooling for sustained performance; Bloomberg now puts it in the second spring wave, a little after the February or March launch.',
      pl: 'Nowy czip i chłodzenie komorą parową dla stabilnej wydajności; Bloomberg umieszcza go teraz w drugiej wiosennej fali, nieco po premierze z lutego lub marca.',
    },
    sources: ['Bloomberg'],
  },
  {
    id: 'macbook-air-m6',
    name: 'MacBook Air 13-inch and 15-inch (M6)',
    category: 'mac',
    line: 'MacBook Air',
    thumbnail: 'macbook',
    expectedAt: '2027-H1',
    summary: {
      en: 'Chip refresh in the current design, expected around February or March.',
      pl: 'Nowy czip w obecnej obudowie, spodziewany w lutym lub marcu.',
    },
    sources: ['Bloomberg'],
  },
  {
    id: 'macbook-neo-2',
    name: 'MacBook Neo (A19 Pro)',
    category: 'mac',
    line: 'MacBook Neo',
    thumbnail: 'macbook',
    expectedAt: '2027-H1',
    summary: {
      en: 'Second generation with the A19 Pro, 12 GB of memory and possibly new colors; Bloomberg expects it around February or March.',
      pl: 'Druga generacja z A19 Pro, 12 GB pamięci i być może nowymi kolorami; Bloomberg spodziewa się jej w lutym lub marcu.',
    },
    sources: ['Bloomberg'],
  },
  {
    id: 'macbook-pro-14-m7',
    name: 'MacBook Pro 14-inch (M7)',
    category: 'mac',
    line: 'MacBook Pro',
    thumbnail: 'macbook',
    expectedAt: '2027-H1',
    summary: {
      en: 'The entry 14-inch model moves to the design the PROLED XDR model introduced, with the first M7 chip.',
      pl: 'Podstawowy model 14-calowy dostaje obudowę wprowadzoną przez model z PROLED XDR i pierwszy czip M7.',
    },
    sources: ['Bloomberg'],
  },
];
