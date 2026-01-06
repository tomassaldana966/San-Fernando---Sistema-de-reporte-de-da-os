# **App Name**: San Fernando Damage Report System

## Core Features:

- User Authentication: Implement role-based authentication (user/administrator) to control access to different parts of the application.
- Report Submission: Users can submit damage reports through a form, including the type of damage, predefined tags, a description, street address, and geographical coordinates.
- Geolocation: The system retrieves user's current location or selects a location on a map to populate the report's coordinate fields.
- Report Listing (Admin): Administrators can view a list of all submitted reports with key details and the ability to modify the report status.
- Report Summaries: The 'Home' screen should display total, in-process, and resolved reports.
- Data Persistence: Store reports in a MySQL or PostgreSQL database.

## Style Guidelines:

- Primary color: Dark blue (#1952ac), aligning with the institutional design requested in the prompt. Dark schemes, like the one in this design, should contain colors of high brightness so as to contrast with the background. Thus, a desaturated tone like that would be unsuitable as the primary color.
- Background color: Very light desaturated blue (#E8F0FE), close in hue to the primary color but heavily desaturated for a calm background.
- Accent color: Vivid green (#0ABD3B), a brighter analogous color for interactive elements.
- Body and headline font: 'PT Sans' (sans-serif) for readability.
- Mobile-first, responsive design with bottom navigation on mobile and adaptable navigation on desktop.
- Simple, clear icons for report types and status indicators.