// Single source of truth for shipping cost.
// Backend applies this flat rate internally on POST /checkout (SHIPPING_FLAT_RATE=15000),
// so the frontend must not add it to the request body — only display it in totals.
// When a real shipping API is introduced (RajaOngkir, Biteship, etc.), replace this
// with a fetch + selection flow; every consumer already imports from here.

export const SHIPPING_FEE = 15000;

export function getShipping(): number {
  return SHIPPING_FEE;
}
