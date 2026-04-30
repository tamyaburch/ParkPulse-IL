import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin, Search, Heart, MessageCircle, ShieldCheck, Accessibility,
  Camera, Flag, Trees, Sparkles, Users, Wrench, BarChart3, Baby,
  PawPrint, Bike, Sun, ChevronRight
} from "lucide-react";
import "./styles.css";

const parks = [
  {
    id: 1,
    name: "Douglass Community Park",
    city: "Chicago, IL",
    distance: "1.2 mi",
    quality: 78,
    accessibility: 84,
    safety: 71,
    tags: ["ADA paths", "Free programs", "Playground", "Shade"],
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    story: "Splash pad reopened, volunteer cleanup Saturday, new benches near the east entrance.",
    needs: ["Restroom signage", "More lighting by tennis courts"]
  },
  {
    id: 2,
    name: "Prairie View Recreation Center",
    city: "DeKalb County, IL",
    distance: "3.8 mi",
    quality: 63,
    accessibility: 59,
    safety: 66,
    tags: ["Senior classes", "Low-cost fitness", "Indoor track"],
    image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=1200&q=80",
    story: "New evening yoga pilot launched. Residents asked for later open gym hours.",
    needs: ["Updated equipment", "Bus route connection"]
  },
  {
    id: 3,
    name: "Riverbend Trail + Greenway",
    city: "Champaign, IL",
    distance: "6.1 mi",
    quality: 86,
    accessibility: 74,
    safety: 82,
    tags: ["Bike racks", "Trail", "Dog friendly", "Water"],
    image: "https://images.unsplash.com/photo-1476611338391-6f395a0ebc7b?auto=format&fit=crop&w=1200&q=80",
    story: "Trail counters show weekend use is up. Residents requested better crosswalk timing.",
    needs: ["Crosswalk upgrade", "Wayfinding signs"]
  }
];

const stories = [
  { label: "Free Today", icon: Sparkles },
  { label: "For Kids", icon: Baby },
  { label: "Senior Friendly", icon: Users },
  { label: "Accessible", icon: Accessibility },
  { label: "Pet Friendly", icon: PawPrint },
  { label: "Bikeable", icon: Bike },
  { label: "Cleanups", icon: Trees }
];

const feed = [
  {
    user: "Maya R.",
    role: "Resident",
    park: "Douglass Community Park",
    text: "The new benches made this feel so much more welcoming. Reporting the broken restroom lock was easy and it already shows as under review.",
    likes: 248,
    comments: 34,
    tag: "Quality win"
  },
  {
    user: "Evan T.",
    role: "Parent",
    park: "Prairie View Recreation Center",
    text: "Would love one screen that shows free youth programs by age, price, transportation, and registration deadline. This app finally makes it simple.",
    likes: 119,
    comments: 18,
    tag: "Access request"
  },
  {
    user: "Nadia K.",
    role: "Park staff",
    park: "Riverbend Trail + Greenway",
    text: "We used resident reports to prioritize lighting, signage, and sidewalk improvements before summer programming started.",
    likes: 382,
    comments: 41,
    tag: "Gov dashboard"
  }
];

function ScorePill({ label, value }) {
  return (
    <div className="score-pill">
      <div className="score-label">{label}</div>
      <div className="score-row">
        <div className="score-track"><div className="score-fill" style={{ width: `${value}%` }} /></div>
        <div className="score-value">{value}</div>
      </div>
    </div>
  );
}

function ParkCard({ park }) {
  return (
    <motion.article whileHover={{ y: -4 }} className="park-card">
      <div className="park-image-wrap">
        <img src={park.image} alt="" className="park-image" />
        <div className="park-gradient" />
        <div className="distance-pill">{park.distance}</div>
        <div className="park-title">
          <h3>{park.name}</h3>
          <p><MapPin size={16} /> {park.city}</p>
        </div>
      </div>
      <div className="card-body">
        <p className="park-story">{park.story}</p>
        <div className="score-grid">
          <ScorePill label="Quality" value={park.quality} />
          <ScorePill label="Access" value={park.accessibility} />
          <ScorePill label="Safety" value={park.safety} />
        </div>
        <div className="tag-wrap">
          {park.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
        </div>
        <div className="needs-box">
          <p>Needs attention</p>
          <span>{park.needs.join(" • ")}</span>
        </div>
        <button className="primary-button">View park hub <ChevronRight size={16} /></button>
      </div>
    </motion.article>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const filteredParks = useMemo(() => {
    return parks.filter((park) =>
      `${park.name} ${park.city} ${park.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  return (
    <main className="app">
      <section className="hero">
        <div className="glow glow-green" />
        <div className="glow glow-rose" />
        <nav className="nav">
          <div className="brand"><span><Trees size={20} /></span> ParkPulse IL</div>
          <div className="nav-links"><span>Discover</span><span>Report</span><span>Programs</span><span>Gov Dashboard</span></div>
          <button>Join beta</button>
        </nav>

        <div className="hero-grid">
          <div>
            <div className="eyebrow"><ShieldCheck size={16} /> Safe, moderated, community-first parks app</div>
            <h1>Make Illinois parks feel easy, social, safe, and worth showing up for.</h1>
            <p className="hero-copy">
              ParkPulse IL turns park discovery, resident feedback, accessibility information, program promotion, and local government decision-making into one civic experience.
            </p>
            <div className="search-row">
              <div className="search-box">
                <Search size={20} />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search parks, free programs, trails, ADA paths..." />
              </div>
              <button className="dark-button">Explore near me</button>
            </div>
          </div>

          <div className="phone-preview">
            <div className="event-card">
              <div className="event-image">
                <img src="https://images.unsplash.com/photo-1527525443983-6e60c75fff46?auto=format&fit=crop&w=1200&q=80" alt="" />
                <div className="event-copy">
                  <p>Tonight near you</p>
                  <h2>Sunset walk + free community yoga</h2>
                </div>
              </div>
              <div className="event-icons">
                <div><Sun />Low cost</div>
                <div><Accessibility />ADA info</div>
                <div><Flag />Report issue</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="story-section">
        {stories.map(({ label, icon: Icon }) => (
          <button className="story-bubble" key={label}>
            <span><Icon size={20} /></span>
            <strong>{label}</strong>
          </button>
        ))}
      </section>

      <section className="content-grid">
        <div>
          <div className="section-heading">
            <div><p>Park hubs</p><h2>Find what is actually usable</h2></div>
            <span>{filteredParks.length} recommended places</span>
          </div>
          <div className="parks-grid">
            {filteredParks.map((park) => <ParkCard key={park.id} park={park} />)}
          </div>
        </div>

        <aside className="side-panel">
          <div className="dashboard-card">
            <div className="dash-header">
              <span><BarChart3 size={24} /></span>
              <div><h3>Gov signal dashboard</h3><p>Resident reports become usable planning data.</p></div>
            </div>
            {["Lighting requests", "ADA/path issues", "Program demand", "Restroom maintenance"].map((item, i) => (
              <div className="signal" key={item}>
                <div><strong>{item}</strong><strong>{[82, 71, 68, 54][i]}%</strong></div>
                <div className="score-track"><div className="score-fill" style={{ width: `${[82, 71, 68, 54][i]}%` }} /></div>
              </div>
            ))}
          </div>

          <div className="dashboard-card">
            <h3>Community feed</h3>
            {feed.map((post) => (
              <article className="post" key={post.text}>
                <div className="post-top">
                  <div><strong>{post.user}</strong><p>{post.role} • {post.park}</p></div>
                  <span>{post.tag}</span>
                </div>
                <p>{post.text}</p>
                <div className="post-actions">
                  <span><Heart size={16} />{post.likes}</span>
                  <span><MessageCircle size={16} />{post.comments}</span>
                  <span><Camera size={16} />Add proof</span>
                </div>
              </article>
            ))}
          </div>

          <div className="rules-card">
            <div><Wrench size={20} /><h3>Strict community rules</h3></div>
            <p>No harassment, hate, political attacks, personal info, or unsafe meetups. Reports require categories, location, optional photo proof, and staff triage status.</p>
          </div>
        </aside>
      </section>
    </main>
  );
}
