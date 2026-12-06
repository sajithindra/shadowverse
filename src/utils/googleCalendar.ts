export type CalendarResponseStatus = 'needsAction' | 'accepted' | 'declined' | 'tentative'

export interface CalendarAttendeeStatus {
  email: string
  responseStatus: CalendarResponseStatus
}

export function buildGoogleMapsUrl(location: string): string {
  const q = encodeURIComponent(location.trim())
  return `https://www.google.com/maps/search/?api=1&query=${q}`
}

export async function createGoogleCalendarVisitEvent(
  accessToken: string,
  params: {
    summary: string
    location: string
    description: string
    scheduledAt: string
    attendeeEmails: string[]
  }
): Promise<{
  eventId: string
  htmlLink: string
  attendees: CalendarAttendeeStatus[]
}> {
  const startDate = new Date(params.scheduledAt)
  const endDate = new Date(startDate.getTime() + 60 * 60 * 1000)
  const attendeesPayload = params.attendeeEmails
    .map((e) => e.trim())
    .filter(Boolean)
    .map((email) => ({ email }))

  const res = await fetch(
    'https://www.googleapis.com/calendar/v3/calendars/primary/events?sendUpdates=all',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        summary: params.summary,
        location: params.location,
        description: params.description,
        start: { dateTime: startDate.toISOString() },
        end: { dateTime: endDate.toISOString() },
        attendees: attendeesPayload,
      }),
    }
  )

  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`Calendar API error (${res.status}): ${text || res.statusText}`)
  }

  const data = await res.json()
  return {
    eventId: data.id || '',
    htmlLink: data.htmlLink || '',
    attendees: (data.attendees || []).map((a: any) => ({
      email: a.email || '',
      responseStatus: (a.responseStatus || 'needsAction') as CalendarResponseStatus,
    })),
  }
}

export async function fetchGoogleCalendarEventStatus(
  accessToken: string,
  eventId: string
): Promise<{
  htmlLink: string
  attendees: CalendarAttendeeStatus[]
}> {
  const res = await fetch(
    `https://www.googleapis.com/calendar/v3/calendars/primary/events/${encodeURIComponent(eventId)}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  )

  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`Calendar API sync error (${res.status}): ${text || res.statusText}`)
  }

  const data = await res.json()
  return {
    htmlLink: data.htmlLink || '',
    attendees: (data.attendees || []).map((a: any) => ({
      email: a.email || '',
      responseStatus: (a.responseStatus || 'needsAction') as CalendarResponseStatus,
    })),
  }
}
