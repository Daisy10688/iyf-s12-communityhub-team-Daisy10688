
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getProfile, updateProfile } from '../services/profileService';
import ProfileForm from '../components/ProfileForm';
import { getStatus } from '../utils/motherhoodStatuses';
import '../styles/Profile.css';

const MENU = [
  { id: 'overview', icon: '⌂', label: 'Overview' },
  { id: 'personal', icon: '◉', label: 'Personal info' },
  { id: 'journey', icon: '♡', label: 'Motherhood journey' },
  { id: 'interests', icon: '✧', label: 'Interests' },
  { id: 'support', icon: '♧', label: 'Support preferences' },
  { id: 'about', icon: '▤', label: 'About me' },
  { id: 'privacy', icon: '◇', label: 'Privacy' },
];

const STAGE_LABELS = {
  expecting: 'Expecting',
  breastfeeding: 'Breastfeeding',
  'raising-little-ones': 'Raising little ones',
  'beyond-breastfeeding': 'Beyond breastfeeding',
};

const pretty = (value) =>
  String(value || '')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString(undefined, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '';

function Info({ label, value }) {
  if (value === undefined || value === null || value === '') return null;

  return (
    <div className="pf-info-item">
      <span className="pf-info-label">{label}</span>
      <span className="pf-info-value">{value}</span>
    </div>
  );
}

function Tags({ items, empty = 'Nothing added yet.' }) {
  if (!items?.length) return <p className="pf-empty">{empty}</p>;

  return (
    <div className="pf-tag-list">
      {items.map((item) => (
        <span className="pf-tag" key={item}>{pretty(item)}</span>
      ))}
    </div>
  );
}

function SectionHeading({ title, description }) {
  return (
    <div className="pf-panel-heading">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export default function Profile() {
  const { token } = useAuth();
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getProfile(token)
      .then(setProfile)
      .catch((e) => setError(e.message));
  }, [token]);

  const handleSave = async (data) => {
    setSaving(true);
    setError('');
    setMessage('');

    try {
      const updated = await updateProfile(token, data);
      setProfile((prev) => ({ ...prev, ...updated }));
      setEditing(false);
      setMessage('Your profile has been saved.');
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  if (error && !profile) {
    return <p className="pf-notice pf-notice-error">{error}</p>;
  }

  if (!profile) {
    return <p className="pf-notice">Loading your profile…</p>;
  }

  const status = getStatus(profile.motherhoodStatus);
  const details = profile.stageDetails || {};
  const privacy = profile.privacy || {};

  const showBio = privacy.showBio !== false;
  const showLocation = privacy.showLocation === true;
  const showJourney = privacy.showJourney !== false;

  const location = [profile.city, profile.country]
    .filter(Boolean)
    .join(', ');

  const journeyItems = [
    ['Expected due date', formatDate(details.dueDate)],
    ['Baby’s date of birth', formatDate(details.babyBirthDate)],
    [
      'First pregnancy',
      typeof details.firstPregnancy === 'boolean'
        ? (details.firstPregnancy ? 'Yes' : 'No')
        : '',
    ],
    ['Feeding method', pretty(details.feedingMethod)],
    ['Breastfeeding duration', details.breastfeedingDuration],
    ['Weaning', details.weaningAgo],
    ['Number of children', details.childrenCount],
    [
      'Children’s age ranges',
      details.childrenAgeRanges?.map(pretty).join(', '),
    ],
  ].filter((item) => item[1] !== undefined && item[1] !== null && item[1] !== '');

  const renderSection = () => {
    switch (activeSection) {
      case 'personal':
        return (
          <>
            <SectionHeading
              title="Personal information"
              description="Your basic profile details."
            />
            <div className="pf-info-grid">
              <Info label="Full name" value={profile.name} />
              <Info label="Display name" value={profile.displayName} />
              <Info label="Email address" value={profile.email} />
              <Info label="Language" value={profile.language} />
              {showLocation && <Info label="Location" value={location} />}
              <Info
                label="Member since"
                value={formatDate(profile.createdAt)}
              />
            </div>
          </>
        );

      case 'journey':
        return (
          <>
            <SectionHeading
              title="My motherhood journey"
              description="Your stage and the experiences that shape your journey."
            />
            {!showJourney ? (
              <p className="pf-empty">You have chosen not to display your journey.</p>
            ) : (
              <>
                {status && (
                  <div className="pf-journey-summary">
                    <span className="pf-badge">{status.label}</span>
                    <p>{status.blurb}</p>
                    {status.message && <small>{status.message}</small>}
                  </div>
                )}
                <div className="pf-info-grid">
                  <Info
                    label="Current stage"
                    value={STAGE_LABELS[profile.stage] || pretty(profile.stage)}
                  />
                  {journeyItems.map(([label, value]) => (
                    <Info key={label} label={label} value={value} />
                  ))}
                </div>
                {details.supportAreas?.length > 0 && (
                  <>
                    <h3 className="pf-subheading">Support areas</h3>
                    <Tags items={details.supportAreas} />
                  </>
                )}
                {!status && !profile.stage && !journeyItems.length && (
                  <p className="pf-empty">Add your journey details to see them here.</p>
                )}
              </>
            )}
          </>
        );

      case 'interests':
        return (
          <>
            <SectionHeading
              title="My interests"
              description="Topics you enjoy learning about and discussing."
            />
            <Tags items={profile.interests} empty="Your interests will appear here when you add them." />
          </>
        );

      case 'support':
        return (
          <>
            <SectionHeading
              title="Support preferences"
              description="How you would like to connect with the MamaCare community."
            />
            <Tags
              items={profile.supportPreferences}
              empty="Your preferred support options will appear here."
            />
          </>
        );

      case 'about':
        return (
          <>
            <SectionHeading
              title="About me"
              description="A little introduction to you."
            />
            {showBio ? (
              <p className="pf-bio">
                {profile.bio || 'You have not added a bio yet.'}
              </p>
            ) : (
              <p className="pf-empty">Your bio is currently hidden from others.</p>
            )}
            {showLocation && location && (
              <div className="pf-location">⌖ {location}</div>
            )}
          </>
        );

      case 'privacy':
        return (
          <>
            <SectionHeading
              title="Privacy"
              description="Your current profile visibility settings."
            />
            <div className="pf-privacy-list">
              {[
                ['Bio', privacy.showBio],
                ['Location', privacy.showLocation],
                ['Motherhood journey', privacy.showJourney],
                ['Activity', privacy.showActivity],
              ].map(([label, visible]) => (
                <div className="pf-privacy-row" key={label}>
                  <span>{label}</span>
                  <span className={visible ? 'pf-visible' : 'pf-hidden'}>
                    {visible ? 'Visible' : 'Hidden'}
                  </span>
                </div>
              ))}
            </div>
            <p className="pf-privacy-note">
              You can change these settings using the Edit profile button.
            </p>
          </>
        );

      default:
        return (
          <>
            <SectionHeading
              title="Welcome to your profile"
              description="Your motherhood community, your story."
            />
            <div className="pf-overview-grid">
              {showBio && (
                <div className="pf-mini-card">
                  <h3>About me</h3>
                  <p>{profile.bio || 'Add a little introduction about yourself.'}</p>
                </div>
              )}
              {showJourney && (
                <div className="pf-mini-card">
                  <h3>My journey</h3>
                  <p>
                    {STAGE_LABELS[profile.stage] ||
                      status?.label ||
                      'Your journey details will appear here.'}
                  </p>
                </div>
              )}
              <div className="pf-mini-card">
                <h3>My interests</h3>
                <Tags items={profile.interests} empty="No interests added yet." />
              </div>
              <div className="pf-mini-card">
                <h3>How I connect</h3>
                <Tags
                  items={profile.supportPreferences}
                  empty="No support preferences added yet."
                />
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <main className="pf-page pf-page-redesigned">
      <section className="pf-hero" aria-labelledby="pf-name">
        <div className="pf-banner" aria-hidden="true">
          <span className="pf-blob pf-blob-a" />
          <span className="pf-blob pf-blob-b" />
          <span className="pf-blob pf-blob-c" />
        </div>

        <div className="pf-hero-body">
          <div className="pf-avatar">
            {profile.avatar ? (
              <img src={profile.avatar} alt="" />
            ) : (
              (profile.name || '?').trim().charAt(0).toUpperCase()
            )}
          </div>

          <div className="pf-hero-text">
            <h1 id="pf-name" className="pf-name">
              {profile.displayName || profile.name}
            </h1>
            <div className="pf-hero-tags">
              {status && <span className="pf-badge">{status.label}</span>}
              {profile.stage && (
                <span className="pf-badge pf-stage-badge">
                  {STAGE_LABELS[profile.stage] || pretty(profile.stage)}
                </span>
              )}
            </div>
            <p className="pf-meta">{profile.email}</p>
          </div>

          {!editing && (
            <button
              type="button"
              className="pf-btn pf-btn-primary pf-edit-button"
              onClick={() => {
                setMessage('');
                setEditing(true);
              }}
            >
              Edit profile
            </button>
          )}
        </div>
      </section>

      {message && <p className="pf-notice pf-notice-ok">{message}</p>}
      {error && <p className="pf-notice pf-notice-error">{error}</p>}

      {editing ? (
        <section className="pf-card">
          <h2 className="pf-card-title">Edit your profile</h2>
          <ProfileForm
            profile={profile}
            saving={saving}
            onSave={handleSave}
            onCancel={() => {
              setEditing(false);
              setError('');
            }}
          />
        </section>
      ) : (
        <section className="pf-dashboard">
          <nav className="pf-sidebar" aria-label="Profile sections">
            <p className="pf-sidebar-title">MY PROFILE</p>
            {MENU.map((item) => (
              <button
                type="button"
                key={item.id}
                className={`pf-menu-item ${activeSection === item.id ? 'is-active' : ''}`}
                onClick={() => setActiveSection(item.id)}
                aria-current={activeSection === item.id ? 'page' : undefined}
              >
                <span className="pf-menu-icon">{item.icon}</span>
                <span>{item.label}</span>
                <span className="pf-menu-arrow">›</span>
              </button>
            ))}
            <div className="pf-sidebar-tip">
              <strong>Your story matters.</strong>
              <span>Connect, learn and grow with other mothers.</span>
            </div>
          </nav>

          <section className="pf-content-panel" aria-live="polite">
            {renderSection()}
          </section>
        </section>
      )}
    </main>
  );
}