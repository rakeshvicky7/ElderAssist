import { Link } from 'react-router-dom'
import Button from '../../components/ui/Button'

export default function NotFoundPage() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 max-w-2xl text-[2.4rem] leading-tight sm:text-[3rem]">
        This page has moved on
      </h1>
      <p className="mt-5 max-w-lg text-[1.05rem] leading-relaxed text-ink-soft">
        The link you followed does not lead anywhere. If you were trying to
        reach something urgent, our care desk answers 24 hours a day.
      </p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Button to="/" size="lg">
          Back to the homepage
        </Button>
        <Button href="tel:1800000000" variant="outline" size="lg">
          Call 1800 000 000
        </Button>
      </div>
      <p className="mt-8 text-[.9rem] text-ink-muted">
        Or try{' '}
        <Link to="/services" className="font-semibold text-teal-700 underline underline-offset-4">
          our services
        </Link>
        ,{' '}
        <Link to="/pricing" className="font-semibold text-teal-700 underline underline-offset-4">
          pricing
        </Link>{' '}
        or{' '}
        <Link to="/contact" className="font-semibold text-teal-700 underline underline-offset-4">
          contact
        </Link>
        .
      </p>
    </section>
  )
}
