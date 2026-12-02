
import { useState } from 'react';
import { STATUSES } from '../utils/motherhoodStatuses';

const BIO_LIMIT = 200;

const STAGES = [
  { value: 'expecting', label: 'Expecting' },
  { value: 'breastfeeding', label: 'Breastfeeding' },
  { value: 'raising-little-ones', label: 'Raising little ones' },
  { value: 'beyond-breastfeeding', label: 'Beyond breastfeeding' },
];

const FEEDING_METHODS = [
  { value: 'exclusive-breastfeeding', label: 'Exclusive breastfeeding' },
  { value: 'combination-feeding', label: 'Combination feeding' },
  { value: 'pumping', label: 'Pumping' },
  { value: 'formula-feeding', label: 'Formula feeding' },
  { value: 'not-applicable', label: 'Not applicable' },
];

const AGE_RANGES = [
  ['0-6-months', '0–6 months'],
  ['6-12-months', '6–12 months'],
  ['1-2-years', '1–2 years'],
  ['3-5-years', '3–5 years'],
  ['6-12-years', '6–12 years'],
  ['13-plus-years', '13+ years'],
];

const INTERESTS = [
  ['pregnancy', 'Pregnancy'],
  ['birth-preparation', 'Birth preparation'],
  ['breastfeeding', 'Breastfeeding'],
  ['pumping-and-milk-storage', 'Pumping and milk storage'],
  ['baby-care', 'Baby care'],
  ['baby-development', 'Baby development'],
  ['baby-nutrition', 'Baby nutrition'],
  ['postpartum-recovery', 'Postpartum recovery'],
  ['maternal-wellness', 'Maternal wellness'],
  ['mental-wellness', 'Mental wellness'],
  ['self-care', 'Self-care'],
  ['weaning', 'Weaning'],
  ['parenting', 'Parenting'],
  ['family-life', 'Family life'],
  ['returning-to-work', 'Returning to work'],
  ['child-development', 'Child development'],
  ['motherhood-support', 'Motherhood support'],
];

const SUPPORT_PREFERENCES = [
  ['connect-with-mothers', 'Connect with other mothers'],
  ['educational-resources', 'Educational resources'],
  ['advice-and-encouragement', 'Advice and encouragement'],
  ['share-experiences', 'Share experiences'],
  ['community-discussions', 'Community discussions'],
  ['workshops-and-events', 'Workshops and events'],
];

const initialForm = (profile) => ({
  name: profile.name || '',
  displayName: profile.displayName || '',
  email: profile.email || '',
  motherhoodStatus: profile.motherhoodStatus || '',
  stage: profile.stage || '',
  bio: profile.bio || '',
  city: profile.city || '',
  country: profile.country || '',
  language: profile.language || '',
  avatar: profile.avatar || '',
  interests: profile.interests || [],
  supportPreferences: profile.supportPreferences || [],
  stageDetails: {
    dueDate: profile.stageDetails?.dueDate?.slice(0, 10) || '',
    firstPregnancy: profile.stageDetails?.firstPregnancy ?? false,
    babyBirthDate: profile.stageDetails?.babyBirthDate?.slice(0, 10) || '',
    feedingMethod: profile.stageDetails?.feedingMethod || '',
    breastfeedingDuration: profile.stageDetails?.breastfeedingDuration || '',
    weaningAgo: profile.stageDetails?.weaningAgo || '',
    childrenCount: profile.stageDetails?.childrenCount ?? '',
    childrenAgeRanges: profile.stageDetails?.childrenAgeRanges || [],
    supportAreas: profile.stageDetails?.supportAreas || [],
  },
  privacy: {
    showBio: profile.privacy?.showBio ?? true,
    showLocation: profile.privacy?.showLocation ?? false,
    showJourney: profile.privacy?.showJourney ?? true,
    showActivity: profile.privacy?.showActivity ?? true,
  },
});

function ChoiceChips({ items, selected, onToggle }) {
  return (
    <div className="pf-chip-grid">
      {items.map(([value, label]) => (
        <label
          key={value}
          className={`pf-chip ${selected.includes(value) ? 'is-selected' : ''}`}
        >
          <input
            type="checkbox"
            checked={selected.includes(value)}
            onChange={() => onToggle(value)}
          />
          <span>{label}</span>
          {selected.includes(value) && <span className="pf-chip-check">✓</span>}
        </label>
      ))}
    </div>
  );
}

export default function ProfileForm({ profile, onSave, onCancel, saving }) {
  const [form, setForm] = useState(() => initialForm(profile));

  const change = (e) => {
    const { name, value } = e.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const changeDetail = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((current) => ({
      ...current,
      stageDetails: {
        ...current.stageDetails,
        [name]: type === 'checkbox' ? checked : value,
      },
    }));
  };

  const changePrivacy = (e) => {
    const { name, checked } = e.target;
    setForm((current) => ({
      ...current,
      privacy: { ...current.privacy, [name]: checked },
    }));
  };

  const toggleArrayValue = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: current[field].includes(value)
        ? current[field].filter((item) => item !== value)
        : [...current[field], value],
    }));
  };

  const toggleDetailArray = (field, value) => {
    setForm((current) => {
      const values = current.stageDetails[field];
      return {
        ...current,
        stageDetails: {
          ...current.stageDetails,
          [field]: values.includes(value)
            ? values.filter((item) => item !== value)
            : [...values, value],
        },
      };
    });
  };

  const submit = (e) => {
    e.preventDefault();

    onSave({
      name: form.name.trim(),
      displayName: form.displayName.trim(),
      email: form.email.trim(),
      motherhoodStatus: form.motherhoodStatus,
      stage: form.stage,
      bio: form.bio,
      city: form.city.trim(),
      country: form.country.trim(),
      language: form.language.trim(),
      avatar: form.avatar.trim(),
      interests: form.interests,
      supportPreferences: form.supportPreferences,
      stageDetails: {
        ...form.stageDetails,
        dueDate: form.stageDetails.dueDate || null,
        babyBirthDate: form.stageDetails.babyBirthDate || null,
        childrenCount:
          form.stageDetails.childrenCount === ''
            ? null
            : Number(form.stageDetails.childrenCount),
      },
      privacy: form.privacy,
    });
  };

  return (
    <form className="pf-form pf-form-modern" onSubmit={submit}>
      <section className="pf-form-section">
        <div className="pf-section-heading">
          <span className="pf-section-icon">01</span>
          <div>
            <h3>Personal information</h3>
            <p>How the community knows you.</p>
          </div>
        </div>

        <div className="pf-form-grid">
          <div className="pf-field">
            <label htmlFor="name">Your name *</label>
            <input id="name" name="name" value={form.name} onChange={change} required />
          </div>

          <div className="pf-field">
            <label htmlFor="displayName">Display name</label>
            <input id="displayName" name="displayName" value={form.displayName} onChange={change} placeholder="What should we call you?" />
          </div>

          <div className="pf-field pf-full-width">
            <label htmlFor="email">Email address *</label>
            <input id="email" name="email" type="email" value={form.email} onChange={change} required />
          </div>
        </div>
      </section>

      <section className="pf-form-section">
        <div className="pf-section-heading">
          <span className="pf-section-icon">02</span>
          <div>
            <h3>Motherhood journey</h3>
            <p>Choose the stage that best describes you.</p>
          </div>
        </div>

        <fieldset className="pf-fieldset">
          <legend>Where are you in your journey?</legend>
          <div className="pf-status-grid">
            {STATUSES.map((status) => (
              <label
                key={status.value}
                className={`pf-status-option ${form.motherhoodStatus === status.value ? 'is-selected' : ''}`}
              >
                <input
                  type="radio"
                  name="motherhoodStatus"
                  value={status.value}
                  checked={form.motherhoodStatus === status.value}
                  onChange={change}
                />
                <span className="pf-status-option-title">{status.label}</span>
                <span className="pf-status-option-description">{status.blurb}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="pf-field pf-stage-select">
          <label htmlFor="stage">Current motherhood stage</label>
          <select id="stage" name="stage" value={form.stage} onChange={change}>
            <option value="">Select your stage</option>
            {STAGES.map((item) => (
              <option key={item.value} value={item.value}>{item.label}</option>
            ))}
          </select>
        </div>

        <details className="pf-accordion">
          <summary>
            <span>More journey details</span>
            <small>Due date, feeding, children and more</small>
          </summary>

          <div className="pf-accordion-content">
            <div className="pf-form-grid">
              <div className="pf-field">
                <label htmlFor="dueDate">Expected due date</label>
                <input type="date" id="dueDate" name="dueDate" value={form.stageDetails.dueDate} onChange={changeDetail} />
              </div>

              <div className="pf-field pf-check-field">
                <label>
                  <input
                    type="checkbox"
                    name="firstPregnancy"
                    checked={form.stageDetails.firstPregnancy}
                    onChange={changeDetail}
                  />
                  This is my first pregnancy
                </label>
              </div>

              <div className="pf-field">
                <label htmlFor="babyBirthDate">Baby's date of birth</label>
                <input type="date" id="babyBirthDate" name="babyBirthDate" value={form.stageDetails.babyBirthDate} onChange={changeDetail} />
              </div>

              <div className="pf-field">
                <label htmlFor="feedingMethod">Feeding method</label>
                <select id="feedingMethod" name="feedingMethod" value={form.stageDetails.feedingMethod} onChange={changeDetail}>
                  <option value="">Select feeding method</option>
                  {FEEDING_METHODS.map((item) => (
                    <option key={item.value} value={item.value}>{item.label}</option>
                  ))}
                </select>
              </div>

              <div className="pf-field">
                <label htmlFor="breastfeedingDuration">Breastfeeding duration</label>
                <input id="breastfeedingDuration" name="breastfeedingDuration" maxLength={50} value={form.stageDetails.breastfeedingDuration} onChange={changeDetail} placeholder="e.g. 6 months" />
              </div>

              <div className="pf-field">
                <label htmlFor="weaningAgo">How long ago did you wean?</label>
                <input id="weaningAgo" name="weaningAgo" maxLength={50} value={form.stageDetails.weaningAgo} onChange={changeDetail} placeholder="e.g. 1 year ago" />
              </div>

              <div className="pf-field">
                <label htmlFor="childrenCount">Number of children</label>
                <input id="childrenCount" type="number" min="0" max="20" name="childrenCount" value={form.stageDetails.childrenCount} onChange={changeDetail} />
              </div>
            </div>

            <fieldset className="pf-fieldset pf-chip-fieldset">
              <legend>Children's age ranges</legend>
              <ChoiceChips
                items={AGE_RANGES}
                selected={form.stageDetails.childrenAgeRanges}
                onToggle={(value) => toggleDetailArray('childrenAgeRanges', value)}
              />
            </fieldset>
          </div>
        </details>
      </section>

      <section className="pf-form-section">
        <div className="pf-section-heading">
          <span className="pf-section-icon">03</span>
          <div>
            <h3>Interests and support</h3>
            <p>Choose what you enjoy and how the community can support you.</p>
          </div>
        </div>

        <details className="pf-accordion" open>
          <summary>
            <span>My interests</span>
            <small>{form.interests.length} selected</small>
          </summary>
          <div className="pf-accordion-content">
            <ChoiceChips
              items={INTERESTS}
              selected={form.interests}
              onToggle={(value) => toggleArrayValue('interests', value)}
            />
          </div>
        </details>

        <details className="pf-accordion">
          <summary>
            <span>Support preferences</span>
            <small>{form.supportPreferences.length} selected</small>
          </summary>
          <div className="pf-accordion-content">
            <ChoiceChips
              items={SUPPORT_PREFERENCES}
              selected={form.supportPreferences}
              onToggle={(value) => toggleArrayValue('supportPreferences', value)}
            />
          </div>
        </details>
      </section>

      <section className="pf-form-section">
        <div className="pf-section-heading">
          <span className="pf-section-icon">04</span>
          <div>
            <h3>About you</h3>
            <p>A little more about yourself.</p>
          </div>
        </div>

        <div className="pf-field">
          <label htmlFor="bio">Your bio</label>
          <textarea
            id="bio"
            name="bio"
            rows="3"
            maxLength={BIO_LIMIT}
            value={form.bio}
            onChange={change}
            placeholder="Tell other mothers a little about yourself..."
          />
          <span className="pf-count">{form.bio.length}/{BIO_LIMIT}</span>
        </div>

        <div className="pf-form-grid">
          <div className="pf-field">
            <label htmlFor="city">City</label>
            <input id="city" name="city" value={form.city} onChange={change} placeholder="Your city" />
          </div>

          <div className="pf-field">
            <label htmlFor="country">Country</label>
            <input id="country" name="country" value={form.country} onChange={change} placeholder="Your country" />
          </div>

          <div className="pf-field">
            <label htmlFor="language">Language</label>
            <input id="language" name="language" value={form.language} onChange={change} placeholder="Preferred language" />
          </div>

          <div className="pf-field">
            <label htmlFor="avatar">Avatar image URL</label>
            <input id="avatar" name="avatar" type="url" value={form.avatar} onChange={change} placeholder="https://..." />
          </div>
        </div>
      </section>

      <details className="pf-accordion pf-privacy-accordion">
        <summary>
          <span>Privacy settings</span>
          <small>Control what others can see</small>
        </summary>
        <div className="pf-accordion-content pf-privacy-options">
          {[
            ['showBio', 'Show my bio'],
            ['showLocation', 'Show my location'],
            ['showJourney', 'Show my motherhood journey'],
            ['showActivity', 'Show my activity'],
          ].map(([name, label]) => (
            <label key={name} className="pf-switch-row">
              <span>{label}</span>
              <input
                type="checkbox"
                name={name}
                checked={form.privacy[name]}
                onChange={changePrivacy}
              />
            </label>
          ))}
        </div>
      </details>

      <div className="pf-actions pf-form-actions">
        <button type="submit" className="pf-btn pf-btn-primary" disabled={saving}>
          {saving ? 'Saving…' : 'Save changes'}
        </button>
        <button type="button" className="pf-btn pf-btn-ghost" onClick={onCancel} disabled={saving}>
          Cancel
        </button>
      </div>
    </form>
  );
}
