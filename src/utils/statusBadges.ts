/**
 * Shared status badge style generator inheriting central .sv-badge classes.
 */

export interface StatusStyle {
  label: string
  bgClass: string
  textClass: string
  borderClass: string
}

export function getLeadStatusStyle(status: string): StatusStyle {
  switch (status) {
    case 'QUALIFIED':
      return {
        label: 'QUALIFIED',
        bgClass: 'sv-badge sv-badge-blue',
        textClass: '',
        borderClass: '',
      }
    case 'PROPOSAL_SENT':
      return {
        label: 'PROPOSAL SENT',
        bgClass: 'sv-badge sv-badge-indigo',
        textClass: '',
        borderClass: '',
      }
    case 'DEPLOYED':
      return {
        label: 'DEPLOYED',
        bgClass: 'sv-badge sv-badge-teal',
        textClass: '',
        borderClass: '',
      }
    case 'NEW':
      return {
        label: 'NEW INQUIRY',
        bgClass: 'sv-badge sv-badge-cyan',
        textClass: '',
        borderClass: '',
      }
    case 'CONTACTED':
      return {
        label: 'CONTACTED',
        bgClass: 'sv-badge sv-badge-amber',
        textClass: '',
        borderClass: '',
      }
    case 'REJECTED':
      return {
        label: 'REJECTED',
        bgClass: 'sv-badge sv-badge-rose',
        textClass: '',
        borderClass: '',
      }
    default:
      return {
        label: status,
        bgClass: 'sv-badge sv-badge-neutral',
        textClass: '',
        borderClass: '',
      }
  }
}
