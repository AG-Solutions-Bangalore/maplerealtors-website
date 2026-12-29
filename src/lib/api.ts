// Post directly to the production CRM endpoint (no local proxy).
export const CONTACT_API_URL =
  import.meta.env.VITE_CONTACT_API_URL ||
  'http://maplerealtors.com/crmapi/send-email.php'

export type ServiceTypeOption = {
  value: '1' | '2' | '3' | '4'
  label: string
}

export type ServiceOption = {
  /** Exact option value expected by maplerealtors.com backend. */
  value: string
  label: string
}

export const SERVICE_TYPE_OPTIONS: readonly ServiceTypeOption[] = [
  { value: '1', label: 'Commercial' },
  { value: '2', label: 'Residential' },
  { value: '3', label: 'Industrial' },
  { value: '4', label: 'Lands' },
]

export const SERVICES_BY_TYPE: Record<ServiceTypeOption['value'], readonly ServiceOption[]> = {
  '1': [
    { value: 'Retail Space', label: 'Retail Space' },
    { value: 'Showroom Space', label: 'Showroom Space' },
    { value: 'Office Space', label: 'Office Space' },
    { value: 'Co-working', label: 'Co-working' },
    { value: 'Built to suit', label: 'Built to suit' },
  ],
  '2': [
    { value: 'Appartment on rent', label: 'Apartment on rent' },
    { value: 'Co-living', label: 'Co-living' },
  ],
  '3': [
    { value: 'Warehouse on Rent', label: 'Warehouse on Rent' },
    { value: 'Built to Suit ware house', label: 'Built to Suit warehouse' },
  ],
  '4': [
    { value: 'Lands for Sale', label: 'Lands for Sale' },
    { value: 'Residential land', label: 'Residential land' },
    { value: 'Commercial land', label: 'Commercial land' },
    { value: 'Logistics land', label: 'Logistics land' },
    { value: 'Land lease', label: 'Land lease' },
    { value: 'Joint venture lands', label: 'Joint venture lands' },
  ],
}

export type ContactPayload = {
  userName: string
  userEmail: string
  userPhone: string
  service_type: ServiceTypeOption['value']
  services: string
  userMessage?: string
}

export type ContactApiResponse = {
  ok: boolean
  message: string
}

export async function submitContactForm(payload: ContactPayload): Promise<ContactApiResponse> {
  // Send as form-urlencoded so PHP reads $_POST directly without an OPTIONS preflight.
  const body = new URLSearchParams({
    userName: payload.userName.trim(),
    userEmail: payload.userEmail.trim(),
    userPhone: payload.userPhone.trim(),
    service_type: payload.service_type,
    services: payload.services,
    userMessage: payload.userMessage?.trim() ?? '',
  })

  const response = await fetch(CONTACT_API_URL, {
    method: 'POST',
    body,
  })

  let data: { code?: number; message?: string; type?: string; text?: string } | null = null
  try {
    data = await response.json()
  } catch {
    data = null
  }

  const serverMessage = data?.message ?? data?.text
  const failed =
    !response.ok ||
    data?.type === 'error' ||
    (typeof data?.code === 'number' && data.code >= 400)

  if (failed) {
    return {
      ok: false,
      message: serverMessage || 'Could not send your enquiry right now. Please try again.',
    }
  }

  return {
    ok: true,
    message: serverMessage || 'Thank you! Our team will get back to you shortly.',
  }
}
