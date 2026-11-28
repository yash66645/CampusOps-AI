import { useState, type FormEvent } from "react";
import { AlertCircle, ArrowLeft, LogOut } from "lucide-react";
import { CAMPUS_PLACE_DEMO_DATA } from "@/lib/demoPlaces";

const issueCategories = [
  "Dirty or unhygienic surroundings",
  "Unclean washroom",
  "Overflowing dustbins",
  "Poor waste disposal",
  "Dirty floors or surfaces",
  "Other cleanliness issue",
] as const;

type ReportIssueExperienceProps = {
  onBack: () => void;
  onSwitchRole: () => void;
};

export function ReportIssueExperience({ onBack, onSwitchRole }: ReportIssueExperienceProps) {
  const [placeId, setPlaceId] = useState("");
  const [category, setCategory] = useState<(typeof issueCategories)[number] | "">("");
  const [description, setDescription] = useState("");
  const [photoName, setPhotoName] = useState("");
  const [validationMessage, setValidationMessage] = useState("");
  const [readyMessage, setReadyMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedDescription = description.trim();

    if (trimmedDescription.length < 15) {
      setValidationMessage("Please add at least 15 characters describing the issue.");
      setReadyMessage("");
      return;
    }

    setValidationMessage("");
    setReadyMessage("Your report details are ready. Reports are not stored in this preview.");
  };

  const clearMessages = () => {
    setValidationMessage("");
    setReadyMessage("");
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

      <form className="campus-demo-issue-form" onSubmit={handleSubmit}>
        <label className="campus-demo-issue-field">
          <span>Place</span>
          <select
            required
            value={placeId}
            onChange={(event) => {
              setPlaceId(event.target.value);
              clearMessages();
            }}
          >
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
            onChange={(event) => {
              setCategory(event.target.value as (typeof issueCategories)[number] | "");
              clearMessages();
            }}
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
          <span>Describe the issue</span>
          <textarea
            required
            minLength={15}
            value={description}
            onChange={(event) => {
              setDescription(event.target.value);
              clearMessages();
            }}
            placeholder="Describe what needs attention and where it is located."
            rows={4}
          />
          <span className="campus-demo-issue-hint">Please enter at least 15 characters.</span>
        </label>

        <label className="campus-demo-issue-field">
          <span>Photograph (optional)</span>
          <input
            type="file"
            accept="image/*"
            onChange={(event) => {
              setPhotoName(event.target.files?.[0]?.name ?? "");
              clearMessages();
            }}
          />
          {photoName && <span className="campus-demo-issue-hint">Selected: {photoName}</span>}
        </label>

        {validationMessage && (
          <p className="campus-demo-issue-message is-error" role="alert">
            {validationMessage}
          </p>
        )}
        {readyMessage && (
          <p className="campus-demo-issue-message is-ready" role="status">
            {readyMessage}
          </p>
        )}

        <p className="campus-demo-issue-disclosure">
          This form checks your entries locally. Report submission and photo storage are not
          connected yet.
        </p>
        <button type="submit" className="campus-demo-primary campus-demo-issue-submit">
          Submit Report
        </button>
      </form>
    </div>
  );
}
