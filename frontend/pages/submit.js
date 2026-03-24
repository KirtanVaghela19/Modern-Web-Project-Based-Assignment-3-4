import { useState } from "react";

import Layout from "../components/Layout";
import { submitPaper } from "../services/api";

const initialForm = {
  title: "",
  author: "",
  institution: "",
  topic: "AI Ethics",
  abstract: ""
};

export default function SubmitPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setErrors({});
    setMessage("");

    try {
      const created = await submitPaper(form);
      setMessage(`Submission received for "${created.title}". Status: ${created.status}.`);
      setForm(initialForm);
    } catch (error) {
      setErrors(error.details || { form: error.message });
    } finally {
      setSubmitting(false);
    }
  }

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  return (
    <Layout title="Submit a Paper" eyebrow="Create a new research submission">
      <form className="formCard" onSubmit={handleSubmit}>
        <div className="formGrid">
          <label>
            Title
            <input name="title" value={form.title} onChange={updateField} />
            {errors.title ? <span className="fieldError">{errors.title}</span> : null}
          </label>

          <label>
            Author
            <input name="author" value={form.author} onChange={updateField} />
            {errors.author ? <span className="fieldError">{errors.author}</span> : null}
          </label>

          <label>
            Institution
            <input name="institution" value={form.institution} onChange={updateField} />
            {errors.institution ? <span className="fieldError">{errors.institution}</span> : null}
          </label>

          <label>
            Topic
            <select name="topic" value={form.topic} onChange={updateField}>
              <option>AI Ethics</option>
              <option>Health Informatics</option>
              <option>Climate Data</option>
              <option>Open Science</option>
            </select>
            {errors.topic ? <span className="fieldError">{errors.topic}</span> : null}
          </label>
        </div>

        <label>
          Abstract
          <textarea name="abstract" rows="7" value={form.abstract} onChange={updateField} />
          {errors.abstract ? <span className="fieldError">{errors.abstract}</span> : null}
        </label>

        {errors.form ? <div className="errorBanner">{errors.form}</div> : null}
        {message ? <div className="successBanner">{message}</div> : null}

        <button className="primaryButton" type="submit" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit for Review"}
        </button>
      </form>
    </Layout>
  );
}
