function validatePaperSubmission(body) {
  const errors = {};
  const requiredFields = ["title", "author", "institution", "topic", "abstract"];

  requiredFields.forEach((field) => {
    if (!body[field] || String(body[field]).trim().length === 0) {
      errors[field] = `${field} is required`;
    }
  });

  if (body.abstract && String(body.abstract).trim().length < 80) {
    errors.abstract = "abstract must be at least 80 characters";
  }

  const allowedTopics = ["AI Ethics", "Health Informatics", "Climate Data", "Open Science"];
  if (body.topic && !allowedTopics.includes(body.topic)) {
    errors.topic = "topic must be one of the supported research areas";
  }

  return {
    ok: Object.keys(errors).length === 0,
    errors,
    value: {
      title: String(body.title || "").trim(),
      author: String(body.author || "").trim(),
      institution: String(body.institution || "").trim(),
      topic: String(body.topic || "").trim(),
      abstract: String(body.abstract || "").trim()
    }
  };
}

export { validatePaperSubmission };
