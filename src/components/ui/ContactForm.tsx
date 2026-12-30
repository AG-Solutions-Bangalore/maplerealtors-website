import { useId, useState, type FormEvent } from 'react'
import { ArrowRight, Loader2 } from 'lucide-react'
import { CONTACT_FORM_WEBMCP } from '@/seo'
import { company } from '../../constant/company'
import {
  SERVICES_BY_TYPE,
  SERVICE_TYPE_OPTIONS,
  submitContactForm,
  type ServiceTypeOption,
} from '../../lib/api'
import { telHref } from './ContactDetails'

type Status = 'idle' | 'submitting' | 'success' | 'error'

const fieldClass =
  'min-h-[44px] w-full rounded-[12px] bg-[#ffffff10] px-[13px] py-[max(10px,0.8rem)] text-[max(16px,1rem)] text-white outline-none ring-1 ring-inset ring-white/15 transition-[background-color,box-shadow] duration-150 ease-[var(--ease-out)] placeholder:text-white/45 focus-visible:bg-[#ffffff16] focus-visible:ring-[#a9d23e] user-invalid:ring-[#f34636]/75 disabled:cursor-not-allowed disabled:opacity-50'

const labelClass = 'mb-[6px] block text-[max(12px,0.9rem)] font-semibold tracking-[0.02em] text-white/80'

export function ContactForm({ labelledBy }: { labelledBy?: string }) {
  const id = useId()
  const [userName, setUserName] = useState('')
  const [userEmail, setUserEmail] = useState('')
  const [userPhone, setUserPhone] = useState('')
  const [serviceType, setServiceType] = useState<ServiceTypeOption['value'] | ''>('')
  const [services, setServices] = useState('')
  const [userMessage, setUserMessage] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [feedback, setFeedback] = useState('')

  const availableServices = serviceType ? SERVICES_BY_TYPE[serviceType] : []
  const submitting = status === 'submitting'

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting || !serviceType || !services) return

    setStatus('submitting')
    setFeedback('')

    try {
      const result = await submitContactForm({
        userName,
        userEmail,
        userPhone,
        service_type: serviceType,
        services,
        userMessage,
      })

      if (result.ok) {
        setStatus('success')
        setFeedback(result.message)
        setUserName('')
        setUserEmail('')
        setUserPhone('')
        setServiceType('')
        setServices('')
        setUserMessage('')
      } else {
        setStatus('error')
        setFeedback(result.message)
      }
    } catch {
      setStatus('error')
      setFeedback('Unable to submit right now. Please check your connection and try again.')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-labelledby={labelledBy}
      className="flex min-w-0 flex-col gap-[max(14px,1.25rem)] tab:gap-[12px]"
      {...CONTACT_FORM_WEBMCP.form}
    >
      <div className="grid grid-cols-2 gap-[12px] panel-sm:grid-cols-1">
        <div>
          <label htmlFor={`${id}-name`} className={labelClass}>
            Full Name *
          </label>
          <input
            id={`${id}-name`}
            name="userName"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            disabled={submitting}
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className={fieldClass}
            {...CONTACT_FORM_WEBMCP.fields.userName}
          />
        </div>

        <div>
          <label htmlFor={`${id}-email`} className={labelClass}>
            Email *
          </label>
          <input
            id={`${id}-email`}
            name="userEmail"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            disabled={submitting}
            value={userEmail}
            onChange={(e) => setUserEmail(e.target.value)}
            className={fieldClass}
            {...CONTACT_FORM_WEBMCP.fields.userEmail}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-[12px] panel-sm:grid-cols-1">
        <div>
          <label htmlFor={`${id}-phone`} className={labelClass}>
            Mobile *
          </label>
          <input
            id={`${id}-phone`}
            name="userPhone"
            type="tel"
            inputMode="numeric"
            required
            minLength={10}
            maxLength={10}
            pattern="[0-9]{10}"
            autoComplete="tel"
            placeholder="10-digit number"
            disabled={submitting}
            value={userPhone}
            onChange={(e) => setUserPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
            className={fieldClass}
            {...CONTACT_FORM_WEBMCP.fields.userPhone}
          />
        </div>

        <div>
          <label htmlFor={`${id}-service-type`} className={labelClass}>
            Service Type *
          </label>
          <select
            id={`${id}-service-type`}
            name="service_type"
            required
            disabled={submitting}
            value={serviceType}
            onChange={(e) => {
              const next = e.target.value as ServiceTypeOption['value'] | ''
              setServiceType(next)
              setServices('')
            }}
            className={`${fieldClass} [&>option]:bg-[#0e1720] [&>option]:text-white`}
            {...CONTACT_FORM_WEBMCP.fields.service_type}
          >
            <option value="" disabled>
              Select Service Type
            </option>
            {SERVICE_TYPE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${id}-services`} className={labelClass}>
          Services *
        </label>
        <select
          id={`${id}-services`}
          name="services"
          required
          disabled={submitting || !serviceType}
          value={services}
          onChange={(e) => setServices(e.target.value)}
          className={`${fieldClass} [&>option]:bg-[#0e1720] [&>option]:text-white`}
          {...CONTACT_FORM_WEBMCP.fields.services}
        >
          <option value="" disabled>
            {serviceType ? 'Select Services' : 'Select Service Type first'}
          </option>
          {availableServices.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex grow flex-col">
        <label htmlFor={`${id}-message`} className={labelClass}>
          Message
        </label>
        <textarea
          id={`${id}-message`}
          name="userMessage"
          rows={3}
          placeholder="Tell us your preferred location, size or timeline..."
          disabled={submitting}
          value={userMessage}
          onChange={(e) => setUserMessage(e.target.value)}
          className={`${fieldClass} grow resize-none`}
          {...CONTACT_FORM_WEBMCP.fields.userMessage}
        />
      </div>

      {feedback && (
        <div
          role={status === 'error' ? 'alert' : 'status'}
          className={`rounded-[12px] px-[14px] py-[10px] text-[13px] font-medium ${
            status === 'success'
              ? 'bg-[#a9d23e]/15 text-[#d9f18a] ring-1 ring-inset ring-[#a9d23e]/35'
              : 'bg-[#f34636]/15 text-[#ffb4ad] ring-1 ring-inset ring-[#f34636]/35'
          }`}
        >
          <p>{feedback}</p>
          {status === 'error' && (
            <p className="mt-[6px] flex flex-wrap gap-x-[12px] gap-y-[4px] text-white">
              <a className="underline underline-offset-2 hover:text-lime" href={telHref(company.phone)}>
                Call {company.phone}
              </a>
              <a className="underline underline-offset-2 hover:text-lime" href={`mailto:${company.email}`}>
                Email {company.email}
              </a>
            </p>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-[12px] pt-[4px]">
        <button
          type="submit"
          disabled={submitting}
          className="pill glass-border liquid-glass h-[max(44px,3.2rem)] gap-[8px] px-[22px] text-[max(14px,1rem)] font-bold disabled:opacity-70 [&_svg]:h-[16px] [&_svg]:w-[16px]"
        >
          {submitting ? (
            <>
              <Loader2 className="animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Contact Now <ArrowRight aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  )
}
