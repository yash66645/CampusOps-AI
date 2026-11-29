import { useMemo, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  LogOut,
  MessageSquareText,
  Search,
  Star,
} from "lucide-react";
import { CAMPUS_PLACE_DEMO_DATA } from "@/lib/demoPlaces";
import {
  addSubmittedReview,
  type AdminWorkspaceState,
  type SubmittedReview,
} from "@/lib/adminWorkspaceData";

type SubmitReviewExperienceProps = {
  state: AdminWorkspaceState;
  onChange: (updater: (state: AdminWorkspaceState) => AdminWorkspaceState) => void;
  onBack: () => void;
  onSwitchRole: () => void;
};

const reviewCategories = [
  "Cleanliness",
  "Washroom Hygiene",
  "Waste Management",
  "Maintenance",
  "Overall Experience",
] as const;

type ReviewCategory = (typeof reviewCategories)[number];
type ReviewView = "form" | "list" | "detail" | "success";

function StarRating({
  value,
  onChange,
  label,
  optional = false,
}: {
  value: number;
  onChange: (value: number) => void;
  label: string;
  optional?: boolean;
}) {
  return (
    <div className="campus-review-star-control" role="radiogroup" aria-label={label}>
      {Array.from({ length: 5 }, (_, index) => {
        const rating = index + 1;
        return (
          <button
            key={rating}
            type="button"
            role="radio"
            aria-checked={value === rating}
            aria-label={`${rating} ${rating === 1 ? "star" : "stars"}`}
            className={value >= rating ? "is-selected" : ""}
            onClick={() => onChange(rating)}
          >
            <Star fill="currentColor" aria-hidden="true" />
          </button>
        );
      })}
      <span className="campus-review-rating-value">
        {value ? `${value}/5` : optional ? "Optional" : "Choose 1–5"}
      </span>
    </div>
  );
}

function createReviewId(existing: SubmittedReview[]) {
  const year = new Date().getFullYear();
  const prefix = `REV-${year}-`;
  const sequence =
    existing.reduce((max, review) => {
      const parsed = Number(review.id.startsWith(prefix) ? review.id.slice(prefix.length) : 0);
      return Number.isFinite(parsed) ? Math.max(max, parsed) : max;
    }, 0) + 1;
  return `${prefix}${String(sequence).padStart(4, "0")}`;
}

function formatDate(value: string) {
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime())
    ? value
    : parsed.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

export function SubmitReviewExperience({
  state,
  onChange,
  onBack,
  onSwitchRole,
}: SubmitReviewExperienceProps) {
  const [view, setView] = useState<ReviewView>("form");
  const [selectedReviewId, setSelectedReviewId] = useState<string | null>(null);
  const [placeSearch, setPlaceSearch] = useState("");
  const [selectedPlaceId, setSelectedPlaceId] = useState("");
  const [showPlaces, setShowPlaces] = useState(false);
  const [overallRating, setOverallRating] = useState(0);
  const [categoryRatings, setCategoryRatings] = useState<Partial<Record<ReviewCategory, number>>>(
    {},
  );
  const [text, setText] = useState("");
  const [visitDate, setVisitDate] = useState("");
  const [visitType, setVisitType] = useState<SubmittedReview["visitType"]>("");
  const [confirmed, setConfirmed] = useState(false);
  const [validationError, setValidationError] = useState("");
  const [submittedReview, setSubmittedReview] = useState<SubmittedReview | null>(null);
  const submitting = useRef(false);

  const selectedPlace = CAMPUS_PLACE_DEMO_DATA.find((place) => place.id === selectedPlaceId);
  const matchingPlaces = useMemo(() => {
    const query = placeSearch.trim().toLocaleLowerCase();
    return CAMPUS_PLACE_DEMO_DATA.filter((place) =>
      `${place.name} ${place.category} ${place.city} ${place.location}`
        .toLocaleLowerCase()
        .includes(query),
    ).slice(0, 8);
  }, [placeSearch]);
  const selectedReview = state.reviews.find((review) => review.id === selectedReviewId);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting.current) return;
    const trimmedText = text.trim();
    if (!selectedPlace) {
      setValidationError("Choose a place before submitting your review.");
      return;
    }
    if (!overallRating) {
      setValidationError("Choose an overall rating from 1 to 5 stars.");
      return;
    }
    if (trimmedText.length < 15 || trimmedText.length > 500) {
      setValidationError("Your review must be between 15 and 500 characters.");
      return;
    }
    if (!visitDate) {
      setValidationError("Add the date of your visit.");
      return;
    }
    if (!confirmed) {
      setValidationError("Confirm that this review reflects your genuine experience.");
      return;
    }

    submitting.current = true;
    const review: SubmittedReview = {
      id: createReviewId(state.reviews),
      placeId: selectedPlace.id,
      placeName: selectedPlace.name,
      overallRating,
      categoryRatings,
      text: trimmedText,
      visitDate,
      visitType,
      submittedAt: new Date().toISOString(),
      genuineExperienceConfirmed: true,
    };
    onChange((current) => addSubmittedReview(current, review));
    setSubmittedReview(review);
    setValidationError("");
    setView("success");
  };

  const heading =
    view === "list"
      ? "My Submitted Reviews"
      : view === "detail"
        ? "Review Details"
        : "Submit a Review";

  return (
    <div className="campus-demo-places-page campus-submit-review-page">
      <div className="campus-demo-workspace-actions campus-demo-places-actions">
        <button
          type="button"
          onClick={
            view === "detail"
              ? () => setView("list")
              : view === "list"
                ? () => setView("form")
                : onBack
          }
          className="campus-demo-workspace-back"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {view === "detail"
            ? "Back to My Reviews"
            : view === "list"
              ? "Back to form"
              : "Back to Student / Faculty"}
        </button>
        <button type="button" onClick={onSwitchRole} className="campus-demo-switch-role">
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Switch role
        </button>
      </div>

      <section className="campus-review-content" aria-labelledby="campus-review-title">
        <div className="campus-review-heading-row">
          <div>
            <h2 id="campus-review-title">{heading}</h2>
            <p>
              {view === "list"
                ? "Reviews you have submitted from this browser."
                : view === "detail"
                  ? "Full details for your submitted review."
                  : "Share a thoughtful account of your visit to a public place."}
            </p>
          </div>
          {view === "form" && state.reviews.length > 0 && (
            <button
              type="button"
              className="campus-review-secondary-button"
              onClick={() => setView("list")}
            >
              <MessageSquareText aria-hidden="true" /> My reviews ({state.reviews.length})
            </button>
          )}
        </div>

        {view === "success" && submittedReview ? (
          <div className="campus-review-success" role="status">
            <CheckCircle2 aria-hidden="true" />
            <h3>Review submitted</h3>
            <p>Your review for {submittedReview.placeName} has been saved.</p>
            <div className="campus-review-success-actions">
              <button type="button" onClick={() => setView("list")}>
                View My Submitted Reviews
              </button>
              <button type="button" className="is-secondary" onClick={onBack}>
                Back to Dashboard
              </button>
            </div>
          </div>
        ) : view === "list" ? (
          state.reviews.length ? (
            <div className="campus-review-list">
              {state.reviews.map((review) => (
                <button
                  type="button"
                  className="campus-review-list-card"
                  key={review.id}
                  onClick={() => {
                    setSelectedReviewId(review.id);
                    setView("detail");
                  }}
                >
                  <span className="campus-review-list-top">
                    <strong>{review.placeName}</strong>
                    <span>
                      <Star fill="currentColor" aria-hidden="true" /> {review.overallRating}/5
                    </span>
                  </span>
                  <span className="campus-review-list-text">{review.text}</span>
                  <time>{formatDate(review.submittedAt)}</time>
                  <span className="campus-review-open-label">View details</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="campus-review-empty">
              <MessageSquareText aria-hidden="true" />
              <h3>No reviews submitted yet</h3>
              <p>Your submitted reviews will appear here.</p>
              <button type="button" onClick={() => setView("form")}>
                Write your first review
              </button>
            </div>
          )
        ) : view === "detail" && selectedReview ? (
          <article className="campus-review-detail-card">
            <span className="campus-review-detail-place">{selectedReview.placeName}</span>
            <div className="campus-review-detail-rating">
              <Star fill="currentColor" aria-hidden="true" /> {selectedReview.overallRating}/5
            </div>
            <p>{selectedReview.text}</p>
            <dl>
              <div>
                <dt>Visit date</dt>
                <dd>{formatDate(selectedReview.visitDate)}</dd>
              </div>
              {selectedReview.visitType && (
                <div>
                  <dt>Visit type</dt>
                  <dd>{selectedReview.visitType}</dd>
                </div>
              )}
              <div>
                <dt>Submitted</dt>
                <dd>{formatDate(selectedReview.submittedAt)}</dd>
              </div>
              <div>
                <dt>Review ID</dt>
                <dd>{selectedReview.id}</dd>
              </div>
            </dl>
            {Object.keys(selectedReview.categoryRatings).length > 0 && (
              <div className="campus-review-detail-categories">
                <h3>Category ratings</h3>
                {reviewCategories
                  .filter((category) => selectedReview.categoryRatings[category])
                  .map((category) => (
                    <div key={category}>
                      <span>{category}</span>
                      <strong>{selectedReview.categoryRatings[category]}/5</strong>
                    </div>
                  ))}
              </div>
            )}
          </article>
        ) : (
          <form className="campus-review-form" onSubmit={submit} noValidate>
            <div className="campus-review-field">
              <label htmlFor="campus-review-place-search">
                Select a Place <span>*</span>
              </label>
              <div className="campus-review-place-picker">
                <Search aria-hidden="true" />
                <input
                  id="campus-review-place-search"
                  value={
                    selectedPlace && !showPlaces
                      ? `${selectedPlace.name} · ${selectedPlace.category}`
                      : placeSearch
                  }
                  onChange={(event) => {
                    setPlaceSearch(event.target.value);
                    setSelectedPlaceId("");
                    setShowPlaces(true);
                  }}
                  onFocus={() => setShowPlaces(true)}
                  placeholder="Search places by name, category or city"
                  autoComplete="off"
                  aria-expanded={showPlaces}
                  aria-controls="campus-review-place-options"
                />
                <ChevronDown aria-hidden="true" />
                {showPlaces && (
                  <div
                    className="campus-review-place-options"
                    id="campus-review-place-options"
                    role="listbox"
                  >
                    {matchingPlaces.length ? (
                      matchingPlaces.map((place) => (
                        <button
                          key={place.id}
                          type="button"
                          role="option"
                          aria-selected={selectedPlaceId === place.id}
                          onClick={() => {
                            setSelectedPlaceId(place.id);
                            setPlaceSearch("");
                            setShowPlaces(false);
                          }}
                        >
                          <strong>{place.name}</strong>
                          <span>
                            {place.category} · {place.city}
                          </span>
                        </button>
                      ))
                    ) : (
                      <p>No places match your search.</p>
                    )}
                  </div>
                )}
              </div>
              {!selectedPlaceId && (
                <span className="campus-review-field-hint">Choose a place from the list.</span>
              )}
            </div>

            <div className="campus-review-field">
              <span className="campus-review-label">
                Overall Rating <span>*</span>
              </span>
              <StarRating
                value={overallRating}
                onChange={setOverallRating}
                label="Overall rating"
              />
            </div>

            <fieldset className="campus-review-category-fieldset">
              <legend>
                Review Categories <span>Optional</span>
              </legend>
              {reviewCategories.map((category) => (
                <div className="campus-review-category-row" key={category}>
                  <span>{category}</span>
                  <StarRating
                    value={categoryRatings[category] ?? 0}
                    onChange={(rating) =>
                      setCategoryRatings((current) => ({ ...current, [category]: rating }))
                    }
                    label={`${category} rating`}
                    optional
                  />
                </div>
              ))}
            </fieldset>

            <div className="campus-review-field">
              <label htmlFor="campus-review-text">
                Write Your Review <span>*</span>
              </label>
              <textarea
                id="campus-review-text"
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="Share your experience at this place..."
                minLength={15}
                maxLength={500}
                rows={4}
                required
              />
              <span
                className={`campus-review-character-count${text.trim().length > 0 && text.trim().length < 15 ? " is-invalid" : ""}`}
              >
                {text.length}/500 characters · minimum 15
              </span>
            </div>

            <div className="campus-review-form-grid">
              <div className="campus-review-field">
                <label htmlFor="campus-review-visit-date">
                  Visit Date <span>*</span>
                </label>
                <input
                  id="campus-review-visit-date"
                  type="date"
                  value={visitDate}
                  max={new Date().toISOString().slice(0, 10)}
                  onChange={(event) => setVisitDate(event.target.value)}
                  required
                />
              </div>
              <div className="campus-review-field">
                <label htmlFor="campus-review-visit-type">
                  Visit Type <span className="campus-review-optional">Optional</span>
                </label>
                <select
                  id="campus-review-visit-type"
                  value={visitType}
                  onChange={(event) =>
                    setVisitType(event.target.value as SubmittedReview["visitType"])
                  }
                >
                  <option value="">Select visit type</option>
                  <option>First visit</option>
                  <option>Regular visitor</option>
                  <option>Occasional visitor</option>
                </select>
              </div>
            </div>

            <label className="campus-review-confirmation">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(event) => setConfirmed(event.target.checked)}
              />
              <span>This review reflects my genuine experience at this place.</span>
            </label>
            {validationError && (
              <p className="campus-review-validation" role="alert">
                {validationError}
              </p>
            )}
            <p className="campus-review-storage-note">
              Reviews are saved in this browser only and are not shared across users or devices.
            </p>
            <button
              type="submit"
              className="campus-review-submit-button"
              disabled={submitting.current}
            >
              Submit Review
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
