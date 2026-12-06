/**
 * Shared status badge style generator for lead statuses and security audits.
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
        bgClass: 'bg-[#F5F7FF]/20',
        textClass: 'text-[#F5F7FF]',
        borderClass: 'border-[#F5F7FF]/40',
      }
    case 'PROPOSAL_SENT':
      return {
        label: 'PROPOSAL SENT',
        bgClass: 'bg-[#F5F7FF]/20',
        textClass: 'text-[#F5F7FF]',
        borderClass: 'border-[#F5F7FF]/40',
      }
    case 'DEPLOYED':
      return {
        label: 'DEPLOYED',
        bgClass: 'bg-[#F5F7FF]/30',
        textClass: 'text-white',
        borderClass: 'border-[#F5F7FF]',
      }
    case 'NEW':
      return {
        label: 'NEW INQUIRY',
        bgClass: 'bg-[#26262C]',
        textClass: 'text-[#D4D4DC]',
        borderClass: 'border-[#A1A1AA]/40',
      }
    case 'CONTACTED':
      return {
        label: 'CONTACTED',
        bgClass: 'bg-amber-500/20',
        textClass: 'text-amber-400',
        borderClass: 'border-amber-500/40',
      }
    case 'REJECTED':
      return {
        label: 'REJECTED',
        bgClass: 'bg-[#F5F7FF]/20',
        textClass: 'text-[#F5F7FF]',
        borderClass: 'border-[#F5F7FF]/40',
      }
    default:
      return {
        label: status,
        bgClass: 'bg-[#26262C]',
        textClass: 'text-[#D4D4DC]',
        borderClass: 'border-[#26262C]',
      }
  }
}
