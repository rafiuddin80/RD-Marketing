import LegalPage from './LegalPage.jsx'

// Starter text. Have it checked against the law where you operate before launch.
const SECTIONS = [
  {
    heading: 'What we collect',
    text: 'When you use our contact form, we collect the details you enter: your name, email address, message and, if you add them, your phone number, website and attached files.',
  },
  {
    heading: 'How we use it',
    text: 'We use these details to reply to your enquiry and discuss possible work together. We do not sell them.',
  },
  {
    heading: 'Who processes it',
    text: 'Form submissions may pass through service providers that host this website or deliver form messages to us. They process the data so that we can receive and answer your enquiry.',
  },
  {
    heading: 'How long we keep it',
    text: 'We keep enquiries for as long as we need them to respond and to manage any work that follows, or as long as the law requires.',
  },
  {
    heading: 'Your choices',
    text: 'You can ask to see, correct or delete the information you sent us. Send the request through the contact form on this website.',
  },
]

export default function PrivacyPolicy() {
  return <LegalPage title="Privacy policy" sections={SECTIONS} />
}
