import { LODGE_IDS, LODGES, type LodgeId } from '../content/lodges';

export const SITE_TITLE = 'Vientos & La Yareta · San Pedro de Atacama';

const bareHost = (host: string) => host.toLowerCase().replace(/^www\./, '');

function lodgeOfHost(): LodgeId | null {
  const host = bareHost(window.location.hostname);
  return LODGE_IDS.find((id) => {
    const domain = LODGES[id].domain;
    return domain !== null && bareHost(domain) === host;
  }) ?? null;
}

/** Lodge whose own domain is being visited; null on any other host (selector mode). */
export const HOST_LODGE = lodgeOfHost();

/** Path prefix of a lodge's pages on the current host: empty on its own domain. */
export function lodgeBase(lodge: LodgeId): string {
  return HOST_LODGE === lodge ? '' : `/${lodge}`;
}

/** Link to a lodge's home page, on its own domain when we are on the other lodge's domain. */
export function lodgeHomeHref(lodge: LodgeId): string {
  const domain = LODGES[lodge].domain;
  if (HOST_LODGE && HOST_LODGE !== lodge && domain) return `https://${domain}/`;
  return lodgeBase(lodge) || '/';
}
