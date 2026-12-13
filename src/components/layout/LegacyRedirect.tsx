import { Navigate, useLocation } from 'react-router-dom';
import { LODGE_IDS } from '../../content/lodges';
import { findRoom } from '../../content/rooms';
import { HOST_LODGE } from '../../lib/lodgeSite';

/** Sends URLs from before the split by lodge (/cuartos/:id, /reservar, /galeria) to the matching lodge's page. */
export function LegacyRedirect() {
  const { pathname, search } = useLocation();
  const params = new URLSearchParams(search);
  const roomId = pathname.startsWith('/cuartos/') ? pathname.slice('/cuartos/'.length) : params.get('room');
  const lodge = findRoom(roomId ?? '')?.lodge ?? LODGE_IDS.find((id) => id === params.get('lodge'));
  return <Navigate to={lodge ? `/${lodge}${pathname}${search}` : '/'} replace />;
}

/** On a lodge's own domain, drops the now redundant /<lodge> prefix from old links. */
export function OwnPrefixRedirect() {
  const { pathname, search } = useLocation();
  return <Navigate to={`${pathname.slice(`/${HOST_LODGE}`.length) || '/'}${search}`} replace />;
}
