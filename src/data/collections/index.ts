// ============================================================================
// COLLECTIONS BARREL — Single import point for all catalog data
// ============================================================================
// Usage:  import { allCollections } from '../data/collections';
//
// Each collection file exports a typed `Category` object.
// This barrel gathers them into one sorted array.
// ============================================================================

// ── Karmen Collections ──
import { bestCollection } from "./best";
import { bestcolourCollection } from "./best-colour";
import { cosmosCollection } from "./cosmos";
import { diamenteCollection } from "./diamente";
import { eleganceCollection } from "./elegance";
import { elitCollection } from "./elit";
import { etroCollection } from "./etro";
import { focusCollection } from "./focus";
import { fontanaCollection } from "./fontana";
import { iconCollection } from "./icon";
import { iconkidsCollection } from "./icon-kids";
import { idolCollection } from "./idol";
import { imperialluxeCollection } from "./imperial-luxe";
import { indigoCollection } from "./indigo";
import { jadeCollection } from "./jade";
import { kaftanCollection } from "./kaftan";
import { lendaCollection } from "./lenda";
import { leonCollection } from "./leon";
import { lookblackCollection } from "./look-black";
import { lookclassicCollection } from "./look-classic";
import { lookmodernCollection } from "./look-modern";
import { luxiaCollection } from "./luxia";
import { matrisCollection } from "./matris";
import { meritCollection } from "./merit";
import { mihenkCollection } from "./mihenk";
import { tokyoCollection } from "./tokyo";
import { trendCollection } from "./trend";
import { tuffyCollection } from "./tuffy";
import { viskonaCollection } from "./viskona";
import { vogueCollection } from "./vogue";
import { zeenCollection } from "./zeen";

// ── Saten Collections ──
import { armadaCollection } from "./armada";
import { armonyCollection } from "./armony";
import { effectCollection } from "./effect";
import { feelCollection } from "./feel";
import { fesaneCollection } from "./fesane";
import { loyaCollection } from "./loya";
import { midasCollection } from "./midas";
import { moonCollection } from "./moon";
import { ottowaCollection } from "./ottowa";
import { portoCollection } from "./porto";
import { satensisalCollection } from "./saten-sisal";
import { scalaCollection } from "./scala";
import { solosCollection } from "./solos";
import { stenaCollection } from "./stena";
import { stenaamorfCollection } from "./stena-amorf";
import { stenakidsCollection } from "./stena-kids";
import { tioraCollection } from "./tiora";
import { velvaCollection } from "./velva";
import { vistaCollection } from "./vista";

import type { Category } from "../catalog";

/** Every collection in the catalog, sorted alphabetically by title. */
export const allCollections: Category[] = [
  // Karmen
  bestCollection,
  bestcolourCollection,
  cosmosCollection,
  diamenteCollection,
  eleganceCollection,
  elitCollection,
  etroCollection,
  focusCollection,
  fontanaCollection,
  iconCollection,
  iconkidsCollection,
  idolCollection,
  imperialluxeCollection,
  indigoCollection,
  jadeCollection,
  kaftanCollection,
  lendaCollection,
  leonCollection,
  lookblackCollection,
  lookclassicCollection,
  lookmodernCollection,
  luxiaCollection,
  matrisCollection,
  meritCollection,
  mihenkCollection,
  tokyoCollection,
  trendCollection,
  tuffyCollection,
  viskonaCollection,
  vogueCollection,
  zeenCollection,
  // Saten
  armadaCollection,
  armonyCollection,
  effectCollection,
  feelCollection,
  fesaneCollection,
  loyaCollection,
  midasCollection,
  moonCollection,
  ottowaCollection,
  portoCollection,
  satensisalCollection,
  scalaCollection,
  solosCollection,
  stenaCollection,
  stenaamorfCollection,
  stenakidsCollection,
  tioraCollection,
  velvaCollection,
  vistaCollection,
].sort((a, b) => a.title.localeCompare(b.title));
