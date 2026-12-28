import LegalPage from './LegalPage.jsx'

// Starter text. Have it checked against the law where you operate before launch.
const SECTIONS = [
  {
    heading: 'Using this website',
    text: 'This website describes the services RD Marketing offers. You may browse it and contact us through it for lawful purposes.',
  },
  {
    heading: 'Enquiries and proposals',
    text: 'Sending an enquiry does not create a contract. Work starts only after we have both agreed to a written proposal that sets out scope, price and timing.',
  },
  {
    heading: 'Results',
    text: 'Marketing results depend on many factors, including your market, offer and budget. Nothing on this website is a guarantee of a specific result. Interface animations on the site are illustrations, not client data.',
  },
  {
    heading: 'Content',
    text: 'The text, design and branding on this website belong to RD Marketing or are used under licence. Please ask before reusing them.',
  },
  {
    heading: 'Changes',
    text: 'We may update these terms as our services change. The version on this page is the current one.',
  },
]

export default function Terms() {
  return <LegalPage title="Terms" sections={SECTIONS} />
}
