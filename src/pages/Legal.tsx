import PageHero from '@/components/PageHero'
import { site } from '@/lib/site'

type Section = [heading: string, ...paragraphs: string[]]
const owner = site.legalName ?? 'Air Kota Practice'
const write = `Write to ${site.email}.`

const docs: Record<string, { title: string; sections: Section[] }> = {
  privacy: {
    title: 'Privacy policy',
    sections: [
      ['What we collect', 'When you create an account we collect your name, your target exam, and your email address or mobile number, depending on how you sign in. If you use Google to sign in, Google shares your basic profile with us.', 'As you study, we store your test answers, scores, starred questions and planner entries.'],
      ['How we use it', 'We use it to run your account, save your progress, show your analysis and answer your messages. We do not sell your personal information.'],
      ['This website', 'These information pages do not ask you to log in. The demo test runs in your browser and its answers are not sent to us. The contact form opens your own email app.'],
      ['Students under 18', 'Many of our students are under 18. If you are, please ask a parent or guardian to read this policy and agree to it before you create an account.'],
      ['Your choices', `You can ask to see, correct or delete your information, or withdraw your consent. ${write}`],
      ['Service providers', 'We rely on companies that provide hosting, sign-in and email. They may process your information for us in order to provide those services.'],
      ['Changes', 'If we change this policy in a way that matters, we will update this page and tell you in the app.'],
    ],
  },
  terms: {
    title: 'Terms of use',
    sections: [
      ['Who we are', `These terms are between you and ${owner}. By using the app or this website, you agree to them. If you are under 18, a parent or guardian must agree for you.`],
      ['Your account', 'Keep your login details to yourself. One account is for one student. Tell us if you think someone else is using it.'],
      ['Fair use', 'You may use the notes, questions and tests for your own study. Please do not copy, resell or publish them, or try to disrupt the service.'],
      ['Accuracy', 'We work to keep questions and solutions correct, but mistakes can happen. If you find one, tell us and we will check it. Always confirm exam rules with the official authority.'],
      ['No guarantee of results', 'Practice helps, but we cannot promise a score, a rank or a college seat.'],
      ['Pro plan', 'The price and length of a Pro plan are shown before you pay. Refunds are covered on the refunds page.'],
      ['Law', 'These terms are governed by the laws of India.'],
      ['Contact', write],
    ],
  },
  refunds: {
    title: 'Refunds and cancellation',
    sections: [
      ['Free account', `There is nothing to pay and nothing to cancel. To delete your account, write to ${site.email}.`],
      ['Pro plan', site.refundPolicy ?? 'The refund period for Pro has not been announced yet. Please ask us before you pay.'],
      ['Problems with a payment', 'If you were charged twice, or charged without getting access, write to us with the date, the amount and the payment reference so that we can look into it.'],
      ['How to ask', `Write to ${site.email} from the email address on your account.`],
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    sections: [
      ['Not an official body', 'Air Kota Practice is not affiliated with NTA or the State CET Cell. NEET, JEE Main and MHT-CET are named only to describe the exams our practice material is for.'],
      ['Check the official notice', 'Patterns, syllabuses and dates can change. We try to keep up, but the official information bulletin always comes first.'],
      ['Practice scores', 'A mock score shows how you did on that paper. It does not predict your score, percentile, rank or admission.'],
      ['Mistakes', `If something here is wrong, tell us and we will check it. ${write}`],
    ],
  },
}

export default function Legal({ doc }: { doc: keyof typeof docs }) {
  const { title, sections } = docs[doc]
  return (
    <>
      <PageHero title={title} />
      <section className="py-16 md:py-24">
        <div className="wrap">
          {!site.legalReviewed && (
            <p className="mb-12 max-w-[46rem] rounded-lg bg-[#fff3d6] px-5 py-4 font-medium text-navy">
              Draft: this page has not been reviewed yet and is not in force.
            </p>
          )}
          <div className="grid gap-10">
            {sections.map(([heading, ...paragraphs]) => (
              <div key={heading} className="grid gap-3 border-t border-navy/15 pt-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
                <h2 className="text-xl font-bold text-navy">{heading}</h2>
                <div className="grid max-w-[42rem] gap-4 leading-relaxed text-ink/85">
                  {paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
