/**
 * Curri Commercial's own featured listings, read at build time from the same
 * IDX Broker showcase widgets the live site embeds (sale, lease, land).
 *
 * The widget script is plain JS that builds each card with jQuery; we read
 * the values out of it rather than run it. Nothing here needs an API key.
 * If IDX can't be reached the lists come back empty and pages fall back to
 * the live widgets alone, so a build never fails on it.
 *
 * Data is as fresh as the last build: the Pages workflow rebuilds daily.
 */
import { idx } from './site';

export type Listing = {
  id: string;
  url: string;
  photo: string;
  address: string;
  city: string;
  zip: string;
  price: string;
  status: string;
  remarks: string;
  kind: 'sale' | 'lease' | 'land';
};

const BREVARD = [
  'Cape Canaveral', 'Cocoa', 'Cocoa Beach', 'Grant', 'Indialantic', 'Indian Harbour Beach', 'Malabar',
  'Melbourne', 'Melbourne Beach', 'Merritt Island', 'Mims', 'Palm Bay', 'Palm Shores', 'Rockledge',
  'Satellite Beach', 'Sebastian', 'Titusville', 'West Melbourne', 'Viera', 'Port St John', 'Suntree',
];
export const inBrevard = (l: Listing) => BREVARD.includes(l.city);

const decode = (s: string) =>
  s.replace(/&amp;/g, '&').replace(/&#0?39;/g, "'").replace(/&quot;/g, '"').replace(/\\'/g, "'").trim();

function parse(js: string, kind: Listing['kind']): Listing[] {
  return js
    .split(/aLink = idx\(/)
    .slice(1)
    .map((p) => {
      const g = (re: RegExp) => decode(p.match(re)?.[1] ?? '');
      let photo = '';
      try { photo = decodeURIComponent(p.match(/decodeURIComponent\("([^"]+)"/)?.[1] ?? ''); } catch {}
      return {
        kind,
        url: g(/<a href="([^"]+)"/).replace(/\?widgetReferer=true$/, ''),
        photo,
        id: g(/IDX-showcaseListingID'\)\.html\('([^']*)'/),
        address: g(/IDX-showcaseAddress IDX-showcaseAddressElement'\)\.html\('([^']*)'/),
        city: g(/IDX-showcaseCity'\)\s*\.html\('([^']*)'/),
        zip: g(/IDX-showcaseZipcode'\)\s*\.html\('([^']*)'/),
        price: g(/IDX-showcasePrice'\)\.html\('([^']*)'/),
        status: g(/IDX-showcaseStatus'\)\.html\('([^']*)'/),
        remarks: g(/IDX-showcaseRemarks'\)\.html\('([^']*)'/).replace(/\s*\.\.\.\s*$/, '…'),
      };
    })
    .filter((l) => l.url && l.photo && l.address && !/customNoPhoto/.test(l.photo));
}

async function load(widget: number, kind: Listing['kind']) {
  try {
    const res = await fetch(`${idx.host}/idx/customshowcasejs.php?widgetid=${widget}`, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) return [];
    return parse(await res.text(), kind);
  } catch {
    return [];
  }
}

let cache: Promise<{ sale: Listing[]; lease: Listing[]; land: Listing[] }> | undefined;

/** Sale, lease and land listings, Brevard ones first, in the order Curri features them. */
export function getFeed() {
  cache ??= (async () => {
    const [sale, lease, land] = await Promise.all([
      load(idx.widgets.saleShowcase, 'sale'),
      load(idx.widgets.leaseShowcase, 'lease'),
      load(idx.widgets.landShowcase, 'land'),
    ]);
    const brevardFirst = (a: Listing[]) => [...a.filter(inBrevard), ...a.filter((l) => !inBrevard(l))];
    return { sale: brevardFirst(sale), lease: brevardFirst(lease), land: brevardFirst(land) };
  })();
  return cache;
}

/** Lease prices are shown as IDX gives them, with a "Lease" tag beside them, since the unit varies by listing. */
export const priceLabel = (l: Listing) => l.price;
export const placeLabel = (l: Listing) => [l.city, l.zip].filter(Boolean).join(', ');

/**
 * Pick a listing for a photo slot: the first still-listed one whose address
 * starts with a preferred address (photos that read well large), otherwise the
 * next unused Brevard listing (never one outside Brevard). `used` keeps one listing from filling two slots.
 */
export function pick(list: Listing[], prefer: string[], used = new Set<string>()): Listing | undefined {
  const free = list.filter((l) => !used.has(l.url) && !/pending|contract/i.test(l.status) && inBrevard(l));
  const hit = prefer.map((p) => free.find((l) => l.address.toLowerCase().startsWith(p.toLowerCase()))).find(Boolean) ?? free[0];
  if (hit) used.add(hit.url);
  return hit;
}

/** Every live Brevard listing: sale, then lease, then land. */
export async function allListings() {
  const f = await getFeed();
  return [...f.sale, ...f.lease, ...f.land].filter((l) => inBrevard(l) && !/pending|contract/i.test(l.status));
}

/** For town cards: the first `n` towns (in the order given) that have a listing of Curri's to picture. */
export function townPhotos<T extends { name: string }>(list: Listing[], towns: T[], n: number, used = new Set<string>()) {
  const out: (T & { l: Listing })[] = [];
  for (const t of towns) {
    const l = list.find((x) => x.city === t.name && !used.has(x.url));
    if (l) { used.add(l.url); out.push({ ...t, l }); }
    if (out.length === n) break;
  }
  return out;
}

export const kindLabel: Record<Listing['kind'], string> = { sale: 'For sale', lease: 'For lease', land: 'Land' };
