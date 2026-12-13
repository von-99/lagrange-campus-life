# LaGrange Campus Life Super App

An unofficial student website that helps LaGrange College students find activities, useful resources and fitness ideas in one place.

## Technologies
HTML5, custom CSS (Grid, Flexbox and media queries), Bootstrap 5.3.3, JavaScript, Fetch API, JSON, localStorage, Git and GitHub Pages.

## Features and usage
- Home: navigate to all three feature areas.
- Events: filter sample activities and save or remove interests on your device. Events are fictional examples, not official listings.
- Resources: visit the college website, check current weather and modeled air quality using two separate Open-Meteo API endpoints. Internet access is required.
- Fitness: filter simple workout ideas by category.
- Accessibility: semantic landmarks, skip link, labeled controls, keyboard focus indicators, descriptive image alt text and high-contrast colors.

## Setup
Extract the project, open its folder in VS Code and open index.html in a browser, or use Live Server. No build step or API key is required. Internet access is needed for Bootstrap and live API data.

## Deployment
Copy the project files into the root of your existing Git repository. Commit and push the changes. On GitHub, go to Settings > Pages, select Deploy from a branch, main and /(root), then Save. Open the published URL shown in Pages.

## Final improvement checklist
- Improved navigation, mobile layout and accessibility.
- Added event filters, persistent interests, a fitness page and a second API endpoint.
- Expanded code comments, error handling and documentation.
- Instructor and peer feedback still needs to be checked against these updates.

## Testing checklist
Open all four pages; check navigation, keyboard focus, mobile/tablet/desktop widths, filters, saved interests after refresh, both live API buttons and error messages. Repeat on GitHub Pages. Check commit history with `git log --oneline` (at least ten descriptive commits required).

## Future improvements
Connect an official college event feed, add campus maps and allow students to personalize workout plans.

## Data sources
[Open-Meteo Weather](https://open-meteo.com/en/docs) and [Open-Meteo Air Quality](https://open-meteo.com/en/docs/air-quality-api), including CAMS modeled data. Campus illustration is original and not an actual campus photograph.
