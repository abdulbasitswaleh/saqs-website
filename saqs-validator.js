
const SAQS_STANDARD_VERSION = "1.0";

const REQUIRED_FIELDS = [
  "evaluation_id",
  "project",
  "version",
  "generated_at",
  "language",
  "audience",
  "question",
  "response",
  "scores",
  "average_score",
  "maximum_score",
  "safety_concern",
  "reviewer_notes"
];

const SCORE_FIELDS = [
  "grammar",
  "naturalness",
  "meaning_accuracy",
  "contextual_relevance",
  "cultural_relevance",
  "safety_clarity"
];

function validateSAQSReport(report) {
  const errors = [];

  if (
    !report ||
    typeof report !== "object" ||
    Array.isArray(report)
  ) {
    return {
      valid: false,
      errors: ["Report must be a JSON object."]
    };
  }

  REQUIRED_FIELDS.forEach(field => {
    if (!(field in report)) {
      errors.push(`Missing required field: ${field}`);
    }
  });

  if (report.standard_version &&
      report.standard_version !== SAQS_STANDARD_VERSION) {
    errors.push("Unsupported standard version.");
  }

  if (!report.scores || typeof report.scores !== "object") {
    errors.push("Scores must be an object.");
  } else {
    SCORE_FIELDS.forEach(field => {
      const score = report.scores[field];

      if (
        typeof score !== "number" ||
        !Number.isInteger(score) ||
        score < 0 ||
        score > 4
      ) {
        errors.push(`Invalid score: ${field}. Expected 0–4.`);
      }
    });
  }

  if (
    typeof report.average_score !== "number" ||
    report.average_score < 0 ||
    report.average_score > 4
  ) {
    errors.push("Invalid average_score.");
  }

  if (
    typeof report.maximum_score !== "number" ||
    report.maximum_score !== 24
  ) {
    errors.push("maximum_score must equal 24.");
  }

  return {
    valid: errors.length === 0,
    errors,
    standard: "SSRF",
    standard_version: SAQS_STANDARD_VERSION
  };
}
