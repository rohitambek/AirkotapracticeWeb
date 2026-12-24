import type { Exam } from '@/data/exams'

export default function ExamTable({ paper, name }: { paper: Exam['papers'][number]; name: string }) {
  return (
    <table className="w-full border-collapse text-left">
      <caption className="pb-4 text-left text-lg font-semibold text-navy">{paper.title ?? `${name} paper`}</caption>
      <thead>
        <tr className="border-y-2 border-navy text-sm text-ink/75">
          <th scope="col" className="py-3 pr-4 font-semibold">Subject</th>
          <th scope="col" className="py-3 pr-4 font-semibold">Questions</th>
          <th scope="col" className="py-3 text-right font-semibold">Marks</th>
        </tr>
      </thead>
      <tbody>
        {paper.rows.map((r) => (
          <tr key={r.subject} className="border-b border-navy/15">
            <th scope="row" className="py-4 pr-4 font-medium text-navy">{r.subject}</th>
            <td className="py-4 pr-4">{r.questions}</td>
            <td className="py-4 text-right tabular-nums">{r.marks}</td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr className="font-bold text-navy">
          <th scope="row" className="py-4 pr-4">{paper.total.subject}</th>
          <td className="py-4 pr-4">{paper.total.questions}</td>
          <td className="py-4 text-right tabular-nums">{paper.total.marks}</td>
        </tr>
      </tfoot>
    </table>
  )
}
