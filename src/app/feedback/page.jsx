import Link from 'next/link';
import { feedbacks } from '../data/feedbackStore';
import { submitFeedback } from './formActions';
import { IoMdArrowRoundBack } from 'react-icons/io';

export default function FeedbackPage() {
  return (
    <div className="max-w-xl mx-auto p-6 space-y-6">
        <Link
        href="/"
        className="flex items-center gap-2 mb-6 hover:underline"
      >
        <IoMdArrowRoundBack />
        Go Back
      </Link>
      <form action={submitFeedback} className="space-y-3 border p-4 rounded">
        <h1 className="text-xl font-bold">Feedback Form</h1>

        <input
          name="name"
          placeholder="Name"
          className="border p-2 w-full rounded"
        />

        <input
          name="email"
          placeholder="Email"
          className="border p-2 w-full rounded"
        />

        <textarea
          name="message"
          placeholder="Message"
          className="border p-2 w-full rounded"
        />

        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Submit
        </button>
      </form>

      <div className="space-y-3">
        <h2 className="text-lg font-semibold">Submitted Feedback</h2>

        {feedbacks.length === 0 && (
          <p className="text-gray-400">No feedback yet</p>
        )}

        {feedbacks.map((item) => (
          <div key={item.id} className="border p-3 rounded">
            <p className="font-bold">{item.name}</p>
            <p className="text-sm text-gray-500">{item.email}</p>
            <p>{item.message}</p>
          </div>
        ))}
      </div>

    </div>
  );
}
