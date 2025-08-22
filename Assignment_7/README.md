Contact Card Dashboard

An Angular application for managing contacts with filtering, search, and group management capabilities.

How to Run the App

1. Install Dependencies:
   
   npm install
   

2. Start Development Server:
   
   ng serve
  

3. Open Browser:
   Navigate to http://localhost:4200

 Project Structure

 Routes & Components
- /dashboard - Main dashboard with contact list and details
- /contacts/new - Add new contact form

Components Location

src/app/
├── components/
│   ├── dashboard/           Main dashboard component
│   ├── contact-list/        Left panel with filters and contact cards
│   ├── contact-details/     Right panel with contact details
│   └── add-contact/         Add new contact form
├── services/
│   └── contact.service.ts   Data management and business logic
├── models/
│   └── contact.model.ts     Contact interface and types
├── pipes/
│   └── highlight.pipe.ts    Highlights search matches
└── directives/
    └── alpha-space.directive.ts # Restricts input to letters and spaces


State Management

Parent-Child Communication
- State Up, Data Down: The dashboard component owns all state
- @Input(): Children receive data from parent
- @Output(): Children emit events to parent
- Immediate Updates: All changes reflect instantly across components

Service Layer
- ContactService: Single source of truth for contact data
- Mock Data: 50 pre-generated contacts with varied group assignments
- Methods: 
  - getContacts() - Get all contacts
  - getFilteredContacts(filter) - Get filtered contacts
  - updateContactGroups() - Update contact groups
  - addContact() - Add new contact


 Custom Directives
- AlphaSpaceDirective: Restricts input to A-Z, a-z, and spaces
- Control Keys: Allows Backspace, Delete, Arrow keys, etc.

Custom Pipes
- HighlightPipe: Highlights exact search matches
- Safe HTML: Uses DomSanitizer for security






 Clone the repository
 Run npm install
 Run ng serve
 Open http://localhost:4200/dashboard

This app will load with 50 mock contacts and you can immediately start filtering, searching, and managing contact groups!
