import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  MapPin,
  Search,
  SearchX,
  ShieldCheck,
  Star,
  LogOut,
  MessageSquareText,
  ClipboardList,
} from "lucide-react";
import {
  CAMPUS_PLACE_DEMO_DATA,
  type DemoCampusPlace,
  type DemoPlaceCategory,
} from "@/lib/demoPlaces";
import type { SubmittedReview } from "@/lib/adminWorkspaceData";

const categories: Array<"All" | DemoPlaceCategory> = [
  "All",
  "Cinema Halls",
  "Shopping Malls",
  "Schools & Colleges",
  "Restaurants & Cafeterias",
  "Hospitals",
  "Hotels",
  "Parks & Gardens",
  "Bus & Railway Stations",
  "Public Washrooms",
  "Other Public Places",
];

type CampusPlacesExperienceProps = {
  reviews: SubmittedReview[];
  onBack: () => void;
  onSwitchRole: () => void;
  onWriteReview: () => void;
};

export function CampusPlacesExperience({
  reviews,
  onBack,
  onSwitchRole,
  onWriteReview,
}: CampusPlacesExperienceProps) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);

  const visiblePlaces = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return CAMPUS_PLACE_DEMO_DATA.filter((place) => {
      const matchesCategory = activeCategory === "All" || place.category === activeCategory;
      const matchesSearch =
        !normalizedSearch ||
        [place.name, place.category, place.city, place.location, place.description]
          .join(" ")
          .toLowerCase()
          .includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const selectedPlace =
    CAMPUS_PLACE_DEMO_DATA.find((place) => place.id === selectedPlaceId) ?? null;

  return (
    <div className="campus-demo-places-page">
      <div className="campus-demo-workspace-actions campus-demo-places-actions">
        <button
          type="button"
          onClick={selectedPlace ? () => setSelectedPlaceId(null) : onBack}
          className="campus-demo-workspace-back"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {selectedPlace ? "Back to Explore Places" : "Back to Student / Faculty"}
        </button>
        <button type="button" onClick={onSwitchRole} className="campus-demo-switch-role">
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Switch role
        </button>
      </div>

      {selectedPlace ? (
        <PlaceDetails
          place={selectedPlace}
          reviews={reviews.filter((review) => review.placeId === selectedPlace.id)}
          onWriteReview={onWriteReview}
        />
      ) : (
        <section aria-labelledby="explore-places-title" className="campus-demo-places-listing">
          <div className="campus-demo-places-heading">
            <h2 id="explore-places-title">Explore Places</h2>
            <p>
              Discover and explore cleanliness information for public places across India.
              Illustrative information, not verified visitor feedback.
            </p>
          </div>

          <label className="campus-demo-place-search">
            <Search className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">Search public places</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search places, cities or areas"
            />
          </label>

          <div className="campus-demo-place-filters" aria-label="Filter places by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`campus-demo-place-filter${activeCategory === category ? " is-active" : ""}`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="campus-demo-place-results" aria-live="polite">
            <p className="campus-demo-place-results-count">
              {visiblePlaces.length} {visiblePlaces.length === 1 ? "place" : "places"}
            </p>
            {visiblePlaces.length > 0 ? (
              <div className="campus-demo-place-card-list">
                {visiblePlaces.map((place) => (
                  <PlaceCard
                    key={place.id}
                    place={place}
                    onSelect={() => setSelectedPlaceId(place.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="campus-demo-place-empty" role="status">
                <span className="campus-demo-place-empty-icon">
                  <SearchX className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3>No places found</h3>
                <p>Try another search or choose a different category.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All");
                  }}
                >
                  Clear search and filters
                </button>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

function PlaceCard({ place, onSelect }: { place: DemoCampusPlace; onSelect: () => void }) {
  return (
    <button type="button" onClick={onSelect} className="campus-demo-place-card">
      <span className="campus-demo-place-card-topline">
        <span className="campus-demo-place-category">{place.category}</span>
        <span className="campus-demo-place-rating">
          <Star className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true" />
          <span>{place.cleanlinessRating.toFixed(1)}</span>
        </span>
      </span>
      <span className="campus-demo-place-name">{place.name}</span>
      <span className="campus-demo-place-location">
        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
        {`${place.location}, ${place.city}`}
      </span>
      <span className="campus-demo-place-card-bottomline">
        <span>{place.reviews.length} illustrative reviews</span>
        <span className="campus-demo-place-view">
          View details <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}

function PlaceDetails({
  place,
  reviews,
  onWriteReview,
}: {
  place: DemoCampusPlace;
  reviews: SubmittedReview[];
  onWriteReview: () => void;
}) {
  const average = reviews.length
    ? reviews.reduce((sum, review) => sum + review.overallRating, 0) / reviews.length
    : null;
  return (
    <article className="campus-demo-place-details" aria-labelledby="campus-demo-place-title">
      <header className="campus-demo-place-detail-heading">
        <span className="campus-demo-place-category">{place.category}</span>
        <h2 id="campus-demo-place-title">{place.name}</h2>
        <p className="campus-demo-place-location">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {`${place.location}, ${place.city}`}
        </p>
        <p className="campus-demo-place-description">{place.description}</p>
        <p className="campus-demo-place-hours">
          <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
          {place.openingHours}
        </p>
      </header>

      <section className="campus-demo-place-overview" aria-labelledby="place-overview-title">
        <div className="campus-demo-place-overview-head">
          <h3 id="place-overview-title">Cleanliness overview</h3>
          <span className="campus-demo-place-demo-label">
            <ShieldCheck className="h-3 w-3" aria-hidden="true" />
            Illustrative information
          </span>
        </div>
        <div className="campus-demo-place-score-row">
          <span className="campus-demo-place-score">{place.cleanlinessRating.toFixed(1)}</span>
          <span className="campus-demo-place-score-copy">
            <span
              className="campus-demo-place-rating-stars"
              aria-label={`${place.cleanlinessRating} out of 5 illustrative rating`}
            >
              <Star className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true" />
              Cleanliness rating
            </span>
            <span>{place.reviews.length} illustrative reviews</span>
          </span>
        </div>
      </section>

      <section className="campus-demo-place-section" aria-labelledby="place-reviews-title">
        <div className="campus-demo-place-section-heading">
          <span className="campus-demo-place-section-icon">
            <MessageSquareText className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3 id="place-reviews-title">Submitted reviews</h3>
            <p>Reviews saved from this browser</p>
          </div>
        </div>
        <div className="campus-review-place-summary">
          <span className="campus-review-detail-rating">
            <Star fill="currentColor" aria-hidden="true" />{" "}
            {average === null ? "—" : average.toFixed(1)}
          </span>
          <span>
            {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
          </span>
        </div>
        {reviews.length ? (
          <div className="campus-demo-place-review-list">
            {reviews.map((review) => (
              <article className="campus-demo-place-review" key={review.id}>
                <div className="campus-demo-place-review-meta">
                  <span>{review.overallRating}/5 rating</span>
                  <span className="campus-demo-place-review-rating">
                    <Star className="h-3 w-3" fill="currentColor" aria-hidden="true" />{" "}
                    {review.overallRating}/5
                  </span>
                </div>
                <p>{review.text}</p>
                <time>{new Date(review.submittedAt).toLocaleDateString()}</time>
              </article>
            ))}
          </div>
        ) : (
          <div className="campus-review-first-review">
            <p>Be the first to review this place.</p>
            <button type="button" onClick={onWriteReview}>
              Write a review <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </section>

      <section
        className="campus-demo-place-section"
        aria-labelledby="place-illustrative-reviews-title"
      >
        <div className="campus-demo-place-section-heading">
          <span className="campus-demo-place-section-icon">
            <MessageSquareText className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3 id="place-illustrative-reviews-title">Illustrative examples</h3>
            <p>Illustrative community feedback · not verified visitor reviews</p>
          </div>
        </div>
        <div className="campus-demo-place-review-list">
          {place.reviews.map((review) => (
            <article className="campus-demo-place-review" key={`${review.reviewer}-${review.date}`}>
              <div className="campus-demo-place-review-meta">
                <span>{review.reviewer}</span>
                <span className="campus-demo-place-review-rating">
                  <Star className="h-3 w-3" fill="currentColor" aria-hidden="true" />
                  {review.rating}/5
                </span>
              </div>
              <p>{review.text}</p>
              <time>{review.date}</time>
            </article>
          ))}
        </div>
      </section>

      <section className="campus-demo-place-section" aria-labelledby="place-history-title">
        <div className="campus-demo-place-section-heading">
          <span className="campus-demo-place-section-icon">
            <ClipboardList className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3 id="place-history-title">Recent Complaints</h3>
            <p>Illustrative entries · not verified reports</p>
          </div>
        </div>
        <div className="campus-demo-place-complaint-list">
          {place.complaints.map((complaint) => (
            <article
              className="campus-demo-place-complaint"
              key={`${complaint.issue}-${complaint.date}`}
            >
              <span className="campus-demo-place-complaint-status">{complaint.status}</span>
              <p>{complaint.issue}</p>
              <time>{complaint.date}</time>
            </article>
          ))}
        </div>
      </section>

      <p className="campus-demo-place-demo-footnote">
        Ratings, reviews, and complaint records are illustrative and are not verified information.
      </p>
    </article>
  );
}
