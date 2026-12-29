import {
  motion,
  useReducedMotion
} from 'motion/react'

import {
  ArrowUpRight,
  Mail,
  MapPin,
  LoaderCircle,
  Check
} from 'lucide-react'

import {
  FaGithub,
  FaLinkedinIn
} from 'react-icons/fa'

import SectionLabel from '../components/SectionLabel'
import { useState, useEffect } from 'react'
const contactDetails = {

  email: 'shaistasalam7@gmail.com',

  linkedin: 'https://www.linkedin.com/in/shaista-7z/',

  github: 'https://github.com/shaista-salam',

  location: 'Kochi, Kerala, India'

}

const formEndpoint = 'https://formspree.io/f/mpprbqqp'

function Contact() {

  const reduceMotion = useReducedMotion()

  const [status, setStatus] = useState('idle')

const [errorMessage, setErrorMessage] = useState('')
async function handleSubmit(event) {

  event.preventDefault()

  if (!formEndpoint || status === 'sending') {
    return
  }

  const form = event.currentTarget

  const formData = new FormData(form)

  setStatus('sending')

  setErrorMessage('')

  try {

    const response = await fetch(formEndpoint, {

      method: 'POST',

      body: formData,

      headers: {
        Accept: 'application/json'
      }

    })

    if (response.ok) {

  setStatus('success')

  form.reset()

  // Track successful enquiries in Google Analytics
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'generate_lead', {
      form_name: 'portfolio_contact'
    })
  }

} else {

      const data = await response.json().catch(() => ({}))

      setStatus('error')

      setErrorMessage(
        data.errors?.[0]?.message ||
        'Unable to send your message. Please try again.'
      )

    }

  } catch {

    setStatus('error')

    setErrorMessage(
      'Unable to connect. Please check your internet connection and try again.'
    )

  }

}
useEffect(() => {

  if (status === 'success') {

    const timer = setTimeout(() => {

      setStatus('idle')

    }, 5000)

    return () => clearTimeout(timer)

  }

}, [status])

  return (

    <section
      id="contact"
      className="border-t border-border bg-surface"
    >

      <div className="max-w-[1440px] mx-auto
                      px-5 sm:px-8 lg:px-14
                      py-16 lg:py-24">

        <div className="grid grid-cols-1
                        lg:grid-cols-2
                        gap-14 lg:gap-24">

          {/* LEFT SIDE */}

          <div>
          
            <SectionLabel
              number="05"
              title="Contact"
            />

            {/* Heading */}

            <motion.h2

  initial={
    reduceMotion
      ? false
      : { opacity: 0, y: 25 }
  }

  whileInView={{
    opacity: 1,
    y: 0
  }}

  viewport={{
    once: true,
    amount: 0.2
  }}

  transition={{
    duration: reduceMotion ? 0 : 0.7,
    ease: [0.22, 1, 0.36, 1]
  }}

  className="font-heading font-bold
             text-5xl sm:text-6xl
             lg:text-7xl xl:text-8xl
             tracking-[-0.075em]
             leading-[0.95]
             mt-7"

>

  Let's work

  <br />

  together<span className="text-primary">.</span>

</motion.h2>

            {/* Introduction */}

            <p className="mt-7 max-w-[440px]
                          text-base lg:text-lg
                          text-muted leading-relaxed
                          tracking-[-0.02em]">

              Have a project in mind, an opportunity
              to share, or simply want to connect?
              I'd love to hear from you.

            </p>

            {/* Contact information */}

            <div className="mt-10 space-y-5">

              {contactDetails.email && (

                <a

                  href={`mailto:${contactDetails.email}`}

                  className="flex items-center gap-3
                             w-fit text-sm sm:text-base
                             hover:text-primary-hover
                             transition-colors duration-300"

                >

                  <Mail size={19} strokeWidth={1.5} />

                  {contactDetails.email}

                </a>

              )}

              <div className="flex items-center
                              gap-3 text-muted
                              text-sm sm:text-base">

                <MapPin size={19} strokeWidth={1.5} />

                {contactDetails.location}

              </div>

            </div>

            {/* Social links */}

<div className="flex items-center gap-4 mt-9">

  {/* GitHub */}

  <a
    href={contactDetails.github}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub profile"
    className="contact-social"
  >

    <FaGithub
      size={20}
      aria-hidden="true"
    />

  </a>

  {/* LinkedIn */}

  <a
    href={contactDetails.linkedin}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn profile"
    className="contact-social"
  >

    <FaLinkedinIn
      size={18}
      aria-hidden="true"
    />

  </a>

</div>
</div>

          {/* RIGHT SIDE - CONTACT FORM */}

          <motion.div

  initial={
    reduceMotion
      ? false
      : { opacity: 0, y: 25 }
  }

  whileInView={{
    opacity: 1,
    y: 0
  }}

  viewport={{
    once: true,
    amount: 0.15
  }}

  transition={{
    duration: reduceMotion ? 0 : 0.7,
    delay: reduceMotion ? 0 : 0.12,
    ease: [0.22, 1, 0.36, 1]
  }}

>

            <form
              action={formEndpoint}
              method="post"
              onSubmit={handleSubmit}
              aria-busy={status === 'sending'}
              className="flex flex-col gap-8"
            >
              {/* Formspree filters submissions when this field is filled. */}
              <input
                type="text"
                name="_gotcha"
                hidden
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              {/* Name */}

              <div>

                <label
                  htmlFor="name"
                  className="contact-label"
                >

                  01 / Your Name

                </label>

                <input

                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={100}

                  className="contact-input"

                />

              </div>

              {/* Email */}

              <div>

                <label
                  htmlFor="email"
                  className="contact-label"
                >

                  02 / Email Address

                </label>

                <input

                  type="email"
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required

                  className="contact-input"

                />

              </div>

              {/* Enquiry type */}

              <div>

                <label
                  htmlFor="enquiry"
                  className="contact-label"
                >

                  03 / Enquiry Type

                </label>

                <select

                  id="enquiry"
                  name="enquiry"
                  required
                  defaultValue=""

                  className="contact-input cursor-pointer"

                >

                  <option value="" disabled>
                    Select an enquiry type
                  </option>

                  <option value="Website Development">
                    Website Development
                  </option>

                  <option value="App Development">
                    App Development
                  </option>

                  <option value="Video Production">
                    Video Production
                  </option>

                  <option value="Career Opportunity">
                    Internship / Job Opportunity
                  </option>

                  <option value="Collaboration">
                    Collaboration
                  </option>

                  <option value="General Enquiry">
                    General Enquiry
                  </option>

                </select>

              </div>

              {/* Message */}

              <div>

                <label
                  htmlFor="message"
                  className="contact-label"
                >

                  04 / Your Message

                </label>

                <textarea

                  id="message"
                  name="message"
                  rows={3}
                  placeholder="Tell me about your project or enquiry..."
                  required
                  minLength={10}
                  maxLength={3000}

                  className="contact-input resize-y"

                />

              </div>

              {/* Submit button */}


<button

  type="submit"

  disabled={
    !formEndpoint ||
    status === 'sending' ||
    status === 'success'
  }

  className={`group flex items-center
    justify-center gap-3
    rounded-full w-fit
    px-8 py-4
    text-sm font-medium
    text-white min-w-[195px]
    transition-all duration-300
    motion-safe:enabled:hover:-translate-y-1
    motion-safe:enabled:active:scale-[0.97]
    disabled:cursor-not-allowed

    ${status === 'success'
      ? 'bg-green-700'
      : 'bg-heading enabled:hover:bg-primary-hover'
    }

    ${status === 'sending'
      ? 'opacity-75'
      : ''
    }`}

>

  {status === 'sending' ? (

    <>

      <LoaderCircle
        size={18}
        className="motion-safe:animate-spin"
      />

      Sending...

    </>

  ) : status === 'success' ? (

    <>

      <Check size={18} />

      Message Sent

    </>

  ) : (

    <>

      {status === 'error'
        ? 'Try Again'
        : 'Send Message'
      }

      <ArrowUpRight

  size={18}

  aria-hidden="true"

  className="transition-transform duration-300
             motion-safe:group-hover:translate-x-1
             motion-safe:group-hover:-translate-y-1
             motion-safe:group-focus-visible:translate-x-1
             motion-safe:group-focus-visible:-translate-y-1"

/>

    </>

  )}

</button>

{/* Submission feedback */}

<div
  aria-live="polite"
  aria-atomic="true"
  className="-mt-4 min-h-6"
>

  {status === 'sending' && (

    <span className="sr-only">
      Sending your message.
    </span>

  )}

  {status === 'success' && (

    <motion.p

      key="success"

      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 8 }
      }

      animate={{
        opacity: 1,
        y: 0
      }}

      transition={{
        duration: reduceMotion ? 0 : 0.4,
        ease: 'easeOut'
      }}

      className="text-sm text-green-800"

    >

      Thank you! Your message has been sent.
      I'll get back to you soon.

    </motion.p>

  )}

  {status === 'error' && (

    <motion.p

      key="error"

      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 8 }
      }

      animate={{
        opacity: 1,
        y: 0
      }}

      transition={{
        duration: reduceMotion ? 0 : 0.4,
        ease: 'easeOut'
      }}

      className="text-sm text-red-700"

    >

      {errorMessage}

    </motion.p>

  )}

</div>

              {!formEndpoint && (

                <p className="text-xs text-muted -mt-4">
                  Contact form integration pending.
                </p>

              )}

            </form>

          </motion.div>

        </div>

      </div>

    </section>

  )
}

export default Contact