# ParkPulse IL

ParkPulse IL is a civic-social web app concept for Illinois park districts, municipalities, and residents. It turns park discovery, accessibility information, program promotion, resident feedback, and maintenance reporting into one modern experience that feels closer to Pinterest/Snapchat/TikTok than a traditional government portal.

## Problem

Many residents technically live near parks, but proximity does not always mean the park is usable, safe, accessible, well-maintained, or easy to participate in. The core issue is the gap between mapped access and lived experience.

This concept is based on the findings from Tamya Burch's *Park Access vs. Park Quality* presentation, which found that:
- Park access cannot be measured by proximity alone.
- Amenity quality, walkability, safety, signage, and maintenance shape whether people actually use parks.
- Lower-income communities may have more free programming but still face weaker facility conditions.
- Local agencies need better ways to combine resident feedback, physical audits, program promotion, and investment decisions.

## Product Vision

ParkPulse IL makes parks feel visible, social, and useful while giving local governments real-time community insight.

The app is designed to:
- Help residents discover parks, programs, trails, amenities, and events.
- Show quality and accessibility signals, not just distance.
- Let residents submit structured maintenance and accessibility reports.
- Create moderated social park hubs with stories, posts, likes, comments, and photo proof.
- Give park districts a dashboard for planning, maintenance prioritization, and grant justification.

## Key Features

### Resident Experience
- Search parks by location, accessibility, cost, amenities, and family/senior/pet-friendly needs.
- Story-style discovery categories like Free Today, For Kids, Senior Friendly, Accessible, Pet Friendly, Bikeable, and Cleanups.
- Park hub cards with quality, access, and safety scores.
- Social feed with likes, comments, tags, and photo proof.
- Strict moderation rules to prevent harassment, hate speech, political attacks, personal information sharing, and unsafe meetups.
- Report issues like broken equipment, lighting concerns, restroom access, sidewalk gaps, locked facilities, or missing signage.

### Government / Park District Experience
- Aggregated resident signals by park, issue type, urgency, and neighborhood.
- Maintenance triage dashboard.
- Accessibility and usability reporting.
- Program demand trends.
- Grant support data for capital improvements.
- Transparent issue status: submitted, under review, scheduled, resolved.

## Tech Stack

- React
- Vite
- Framer Motion
- Lucide React
- CSS

## Getting Started

```bash
npm install
npm run dev
```

## Future Build Roadmap

- Mapbox or Google Maps integration
- Authentication with resident, staff, and moderator roles
- Real backend using Supabase, Firebase, or PostgreSQL
- Moderation queue and reporting workflow
- GIS and ParkServe-style data imports
- ADA/accessibility audit scoring
- Illinois park district admin dashboard
- Push notifications for program reminders and issue updates
- Multilingual interface
- SMS mode for older adults or residents without app access
