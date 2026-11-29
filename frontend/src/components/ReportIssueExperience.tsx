import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  LoaderCircle,
  LogOut,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { CAMPUS_PLACE_DEMO_DATA } from "@/lib/demoPlaces";
import { API_URL } from "@/lib/api";
import type { AdminComplaint, ComplaintAiResult } from "@/lib/adminWorkspaceData";

const issueCategories = [
  "Dirty or unhygienic surroundings",
  "Unclean washroom",
  "Overflowing dustbins",
  "Poor waste disposal",
  "Dirty floors or surfaces",
  "Other cleanliness issue",
] as const;

type ComplaintInput = Pick<AdminComplaint, "placeId" | "category" | "description"> &
  Partial<Pick<AdminComplaint, "title" | "supportingInfo">>;

type ReportIssueExperienceProps = {
  onBack: () => void;
  onSwitchRole: () => void;
  onSubmit: (input: ComplaintInput) => string;
  onAssessment: (
    complaintId: string,
    assessment: ComplaintAiResult | null,
    status: "pending" | "completed" | "failed",
  ) => void;
};

type AnalysisState = "idle" | "pending" | "completed" | "failed";

function validAssessment(value: unknown): value is ComplaintAiResult {
  if (!value || typeof value !== "object") return false;
  const result = value as Record<string, unknown>;
  return (
    ["HIGH", "MEDIUM", "LOW"].includes(String(result.priority)) &&
    typeof result.confidence === "number" &&
    result.confidence >= 0 &&
    result.confidence <= 1 &&
    typeof result.reason === "string" &&
    result.reason.length > 0 &&
    typeof result.suggestedAction === "string" &&
    result.suggestedAction.length > 0 &&
    issueCategories.includes(result.category as (typeof issueCategories)[number])
  );
}

async function requestAssessment(
  input: ComplaintInput,
  place: (typeof CAMPUS_PLACE_DEMO_DATA)[number],
) {
  const response = await fetch(`${API_URL}/ai/analyze-complaint`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      place: { name: place.name, category: place.category, city: place.city },
      issueCategory: input.category,
      title: input.title ?? "",
      description: input.description,
      supportingInfo: input.supportingInfo ?? "",
    }),
    signal: AbortSignal.timeout(25_000),
  });
  if (!response.ok) throw new Error("AI analysis is temporarily unavailable.");
  const result: unknown = await response.json();
  if (!validAssessment(result)) throw new Error("AI analysis is temporarily unavailable.");
  return result;
}

function priorityClass(priority: ComplaintAiResult["priority"]) {
  return priority.toLowerCase();
}

export function ReportIssueExperience({
  onBack,
  onSwitchRole,
  onSubmit,
  onAssessment,
}: ReportIssueExperienceProps) {
  const [placeId, setPlaceId] = useState("");
  const [category, setCategory] = useState<(typeof issueCategories)[number] | "">("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [supportingInfo, setSupportingInfo] = useState("");
  const [photoName, setPhotoName] = useState("");
  const [validationMessage, setValidationMessage] = useState("");
  const [analysisState, setAnalysisState] = useState<AnalysisState>("idle");
  const [assessment, setAssessment] = useState<ComplaintAiResult | null>(null);
  const [complaintId, setComplaintId] = useState<string | null>(null);
  const [savedInput, setSavedInput] = useState<ComplaintInput | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const runAnalysis = async (
    id: string,
    input: ComplaintInput,
    place: (typeof CAMPUS_PLACE_DEMO_DATA)[number],
  ) => {
    setAnalysisState("pending");
    setAssessment(null);
    onAssessment(id, null, "pending");
    try {
      const result = await requestAssessment(input, place);
      setAssessment(result);
      setAnalysisState("completed");
      onAssessment(id, result, "completed");
    } catch {
      setAnalysisState("failed");
      onAssessment(id, null, "failed");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;
    const selectedPlace = CAMPUS_PLACE_DEMO_DATA.find((place) => place.id === placeId);
    const trimmedDescription = description.trim();
    if (!selectedPlace || !category || trimmedDescription.length < 15) {
      setValidationMessage(
        "Select a place and issue category, then describe the issue in at least 15 characters.",
      );
      return;
    }

    setValidationMessage("");
    setIsSubmitting(true);
    const input: ComplaintInput = {
      placeId,
      category,
      title: title.trim() || undefined,
      description: trimmedDescription,
      supportingInfo: [supportingInfo.trim(), photoName ? `Selected photo: ${photoName}` : ""]
        .filter(Boolean)
        .join("\n"),
    };
    const id = onSubmit(input);
    setComplaintId(id);
    setSavedInput(input);
    await runAnalysis(id, input, selectedPlace);
    setIsSubmitting(false);
  };

  const retryAnalysis = async () => {
    if (!complaintId || !savedInput || analysisState === "pending") return;
    const selectedPlace = CAMPUS_PLACE_DEMO_DATA.find((place) => place.id === savedInput.placeId);
    if (!selectedPlace) return;
    await runAnalysis(complaintId, savedInput, selectedPlace);
  };

  const clearForm = () => {
    setPlaceId("");
    setCategory("");
    setTitle("");
    setDescription("");
    setSupportingInfo("");
    setPhotoName("");
    setComplaintId(null);
    setSavedInput(null);
    setAssessment(null);
    setAnalysisState("idle");
  };

  return (
    <div className="campus-demo-issue-page">
      <div className="campus-demo-workspace-actions campus-demo-issue-actions">
        <button type="button" onClick={onBack} className="campus-demo-workspace-back">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Student / Faculty
        </button>
        <button type="button" onClick={onSwitchRole} className="campus-demo-switch-role">
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Switch role
        </button>
      </div>

      <header className="campus-demo-issue-heading">
        <span className="campus-demo-issue-icon">
          <AlertCircle className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2>Report an Issue</h2>
          <p>Tell us about a cleanliness problem at a public place.</p>
        </div>
      </header>

      {analysisState === "idle" ? (
        <form className="campus-demo-issue-form" onSubmit={handleSubmit}>
          <label className="campus-demo-issue-field">
            <span>Place</span>
            <select required value={placeId} onChange={(event) => setPlaceId(event.target.value)}>
              <option value="" disabled>
                Select a place
              </option>
              {CAMPUS_PLACE_DEMO_DATA.map((place) => (
                <option key={place.id} value={place.id}>
                  {place.name} — {place.city}
                </option>
              ))}
            </select>
          </label>
          <label className="campus-demo-issue-field">
            <span>Issue category</span>
            <select
              required
              value={category}
              onChange={(event) =>
                setCategory(event.target.value as (typeof issueCategories)[number] | "")
              }
            >
              <option value="" disabled>
                Choose an issue category
              </option>
              {issueCategories.map((issueCategory) => (
                <option key={issueCategory} value={issueCategory}>
                  {issueCategory}
                </option>
              ))}
            </select>
          </label>
          <label className="campus-demo-issue-field">
            <span>Complaint title (optional)</span>
            <input
              maxLength={160}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Add a short title"
            />
          </label>
          <label className="campus-demo-issue-field">
            <span>Describe the issue</span>
            <textarea
              required
              minLength={15}
              maxLength={3000}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Describe what needs attention and where it is located."
              rows={4}
            />
            <span className="campus-demo-issue-hint">Please enter at least 15 characters.</span>
          </label>
          <label className="campus-demo-issue-field">
            <span>Additional information (optional)</span>
            <textarea
              maxLength={1000}
              value={supportingInfo}
              onChange={(event) => setSupportingInfo(event.target.value)}
              placeholder="Add details that may help the facility team."
              rows={2}
            />
          </label>
          <label className="campus-demo-issue-field">
            <span>Photograph (optional)</span>
            <input
              type="file"
              accept="image/*"
              onChange={(event) => setPhotoName(event.target.files?.[0]?.name ?? "")}
            />
            {photoName && <span className="campus-demo-issue-hint">Selected: {photoName}</span>}
          </label>
          {validationMessage && (
            <p className="campus-demo-issue-message is-error" role="alert">
              {validationMessage}
            </p>
          )}
          <p className="campus-demo-issue-disclosure">
            Your report is saved in the shared application workspace. Selected photos stay on this
            device and are not uploaded.
          </p>
          <button
            type="submit"
            className="campus-demo-primary campus-demo-issue-submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting…" : "Submit Complaint"}
          </button>
        </form>
      ) : (
        <section className="campus-ai-assessment-panel" aria-live="polite">
          {analysisState === "pending" ? (
            <div className="campus-ai-analysis-loading" role="status">
              <LoaderCircle className="campus-ai-spinner" aria-hidden="true" />
              <span>Gemini AI is analysing your complaint...</span>
            </div>
          ) : (
            <>
              <div className="campus-ai-assessment-title">
                <span>
                  <Sparkles aria-hidden="true" />
                </span>
                <div>
                  <h3>AI Complaint Assessment</h3>
                  <p>Powered by Gemini AI</p>
                </div>
              </div>
              {analysisState === "completed" && assessment ? (
                <>
                  <div className="campus-ai-priority-row">
                    <span>Recommended Priority</span>
                    <strong className={`is-${priorityClass(assessment.priority)}`}>
                      {assessment.priority}
                    </strong>
                  </div>
                  <div className="campus-ai-assessment-copy">
                    <h4>AI Explanation</h4>
                    <p>{assessment.reason}</p>
                  </div>
                  <div className="campus-ai-assessment-copy">
                    <h4>Suggested Action</h4>
                    <p>{assessment.suggestedAction}</p>
                  </div>
                  <div className="campus-ai-assessment-copy">
                    <h4>Issue Category</h4>
                    <p>{assessment.category}</p>
                  </div>
                  <p className="campus-ai-confidence">
                    Model confidence: {Math.round(assessment.confidence * 100)}% · advisory
                    recommendation
                  </p>
                </>
              ) : (
                <div className="campus-ai-unavailable" role="alert">
                  <p>AI analysis is temporarily unavailable.</p>
                  <span>
                    Your complaint is saved as Submitted with priority awaiting assessment.
                  </span>
                  <button type="button" onClick={retryAnalysis}>
                    <RotateCcw aria-hidden="true" /> Retry analysis
                  </button>
                </div>
              )}
            </>
          )}
          <div className="campus-ai-panel-footer">
            <CheckCircle2 aria-hidden="true" />
            <span>Complaint {complaintId} is saved and visible in My Complaints.</span>
          </div>
          <button
            type="button"
            className="campus-demo-primary campus-demo-issue-submit"
            onClick={() => {
              clearForm();
            }}
          >
            Report another issue
          </button>
        </section>
      )}
    </div>
  );
}
