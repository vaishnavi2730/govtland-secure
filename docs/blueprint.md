# **App Name**: LandSecure GIS

## Core Features:

- Secure Admin Authentication: Provides a robust login system for administrators with username and password verification, session management, and password hashing for secure access to the application.
- Land Record Management: Enables administrators to add new land records with comprehensive details (district, taluk, survey number, lat/long, etc.), view all stored records in a table, and perform basic search and filtering by district or survey number.
- Interactive GIS Mapping: Displays all government land parcels on an interactive map using markers based on stored latitude and longitude data. Marker popups show essential land details like district, village, and survey number.
- Encroachment Monitoring: Continuously monitors changes in land status for 'ENCROACHED' properties, automatically triggering an alert when a status change is detected.
- AI-Powered Alert Description Tool: Utilizes an AI tool to generate descriptive and contextual alert messages when an encroachment is detected, incorporating details like survey number and village for clarity and immediate actionability.
- Dashboard Alert Display: Stores all generated encroachment alerts in a dedicated database table and displays a chronological list of these alerts on the admin dashboard for easy review.

## Style Guidelines:

- Primary color: A professional and trustworthy medium blue (#3862b2), representing reliability and official stature.
- Background color: A very light, desaturated blue-grey (#ebf1f7), ensuring high readability for data-heavy content and maintaining a clean interface.
- Accent color: A vibrant, clear cyan-blue (#4bc6ea), used judiciously for calls to action, important alerts, and interactive map elements to draw attention effectively.
- Body and headline font: 'Inter', a modern sans-serif that offers excellent readability and a neutral, objective aesthetic, suitable for clear presentation of governmental data.
- Utilize a set of professional, clean, and utilitarian icons that clearly communicate their function, avoiding overly decorative or playful designs, to maintain a serious and official tone.
- Implement a clean, card-based layout for the dashboard to organize features. Data-dense pages like 'View Land Records' will use clear, responsive table structures with adequate spacing. Mapping views prioritize the map area for visibility.
- Incorporate subtle and functional animations for user feedback, such as on button clicks or data loading states, to enhance user experience without causing distractions. Focus on smoothness and brevity.