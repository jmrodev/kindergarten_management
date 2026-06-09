# Graph Report - .  (2026-05-14)

## Corpus Check
- Large corpus: 226 files · ~216,376 words. Semantic extraction will be expensive (many Claude tokens). Consider running on a subfolder, or use --no-semantic to run AST-only.

## Summary
- 857 nodes · 939 edges · 74 communities detected
- Extraction: 84% EXTRACTED · 16% INFERRED · 0% AMBIGUOUS · INFERRED: 149 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Frontend Service Workers (Workbox)|Frontend Service Workers (Workbox)]]
- [[_COMMUNITY_Precache & Routing Strategy|Precache & Routing Strategy]]
- [[_COMMUNITY_Business Orchestration (Controllers)|Business Orchestration (Controllers)]]
- [[_COMMUNITY_Data Persistence & Entity Models|Data Persistence & Entity Models]]
- [[_COMMUNITY_Authentication & Parent Portal|Authentication & Parent Portal]]
- [[_COMMUNITY_React UI & Routing|React UI & Routing]]
- [[_COMMUNITY_Data Validation Layer|Data Validation Layer]]
- [[_COMMUNITY_Student Data Management|Student Data Management]]
- [[_COMMUNITY_Date & Time Utilities|Date & Time Utilities]]
- [[_COMMUNITY_Staff Management Operations|Staff Management Operations]]
- [[_COMMUNITY_Guardian Management Operations|Guardian Management Operations]]
- [[_COMMUNITY_Attendance & Staff Pages|Attendance & Staff Pages]]
- [[_COMMUNITY_Activity Management|Activity Management]]
- [[_COMMUNITY_Calendar & Event Orchestration|Calendar & Event Orchestration]]
- [[_COMMUNITY_Attendance Orchestration|Attendance Orchestration]]
- [[_COMMUNITY_Domain Classes (Address, Student)|Domain Classes (Address, Student)]]
- [[_COMMUNITY_Document Review Services|Document Review Services]]
- [[_COMMUNITY_Classroom Data Access|Classroom Data Access]]
- [[_COMMUNITY_Calendar Data Access|Calendar Data Access]]
- [[_COMMUNITY_Vaccination Data Access|Vaccination Data Access]]
- [[_COMMUNITY_Roles & Access Control|Roles & Access Control]]
- [[_COMMUNITY_Attendance Data Access|Attendance Data Access]]
- [[_COMMUNITY_Activity Data Access|Activity Data Access]]
- [[_COMMUNITY_Vaccination Management|Vaccination Management]]
- [[_COMMUNITY_Notification Services|Notification Services]]
- [[_COMMUNITY_Attendance Business Logic|Attendance Business Logic]]
- [[_COMMUNITY_Document Review Data Access|Document Review Data Access]]
- [[_COMMUNITY_API Client Utilities|API Client Utilities]]
- [[_COMMUNITY_Document Review Orchestration|Document Review Orchestration]]
- [[_COMMUNITY_Meeting Minutes Data Access|Meeting Minutes Data Access]]
- [[_COMMUNITY_Meeting Minutes Orchestration|Meeting Minutes Orchestration]]
- [[_COMMUNITY_Vaccination Business Logic|Vaccination Business Logic]]
- [[_COMMUNITY_Address Data Access|Address Data Access]]
- [[_COMMUNITY_Student List Components|Student List Components]]
- [[_COMMUNITY_Guardian Model Definition|Guardian Model Definition]]
- [[_COMMUNITY_Classroom Model Definition|Classroom Model Definition]]
- [[_COMMUNITY_WhatsApp Notification Service|WhatsApp Notification Service]]
- [[_COMMUNITY_Pediatrician Data Access|Pediatrician Data Access]]
- [[_COMMUNITY_Student Model Definition|Student Model Definition]]
- [[_COMMUNITY_Health Insurance Data Access|Health Insurance Data Access]]
- [[_COMMUNITY_Student Utils & Services|Student Utils & Services]]
- [[_COMMUNITY_User Permissions Logic|User Permissions Logic]]
- [[_COMMUNITY_Global Error Handling|Global Error Handling]]
- [[_COMMUNITY_Pediatrician Orchestration|Pediatrician Orchestration]]
- [[_COMMUNITY_Health Insurance Orchestration|Health Insurance Orchestration]]
- [[_COMMUNITY_Student Validation Logic|Student Validation Logic]]
- [[_COMMUNITY_Classroom Validation Logic|Classroom Validation Logic]]
- [[_COMMUNITY_Address Model Definition|Address Model Definition]]
- [[_COMMUNITY_Meeting Minutes Model Definition|Meeting Minutes Model Definition]]
- [[_COMMUNITY_Document Review Model Definition|Document Review Model Definition]]
- [[_COMMUNITY_Access Level Model Definition|Access Level Model Definition]]
- [[_COMMUNITY_Vaccination Model Definition|Vaccination Model Definition]]
- [[_COMMUNITY_Attendance Model Definition|Attendance Model Definition]]
- [[_COMMUNITY_Calendar Model Definition|Calendar Model Definition]]
- [[_COMMUNITY_Staff Model Definition|Staff Model Definition]]
- [[_COMMUNITY_Role Model Definition|Role Model Definition]]
- [[_COMMUNITY_Activity Model Definition|Activity Model Definition]]
- [[_COMMUNITY_Serialization Utilities|Serialization Utilities]]
- [[_COMMUNITY_Community 65|Community 65]]
- [[_COMMUNITY_Community 66|Community 66]]
- [[_COMMUNITY_Community 135|Community 135]]
- [[_COMMUNITY_Community 136|Community 136]]
- [[_COMMUNITY_Community 137|Community 137]]
- [[_COMMUNITY_Community 175|Community 175]]
- [[_COMMUNITY_Community 176|Community 176]]
- [[_COMMUNITY_Community 177|Community 177]]
- [[_COMMUNITY_Community 178|Community 178]]
- [[_COMMUNITY_Community 179|Community 179]]
- [[_COMMUNITY_Community 180|Community 180]]
- [[_COMMUNITY_Community 181|Community 181]]
- [[_COMMUNITY_Community 182|Community 182]]
- [[_COMMUNITY_Community 183|Community 183]]
- [[_COMMUNITY_Community 184|Community 184]]
- [[_COMMUNITY_Community 185|Community 185]]

## God Nodes (most connected - your core abstractions)
1. `getConnection()` - 111 edges
2. `Validators` - 21 edges
3. `ParentPortalController` - 18 edges
4. `sanitizeObject()` - 18 edges
5. `StrategyHandler` - 14 edges
6. `DateUtils` - 14 edges
7. `StudentRepository` - 14 edges
8. `PrecacheController` - 13 edges
9. `GuardianRepository` - 12 edges
10. `StaffRepository` - 12 edges

## Surprising Connections (you probably didn't know these)
- `updateStaff` --references--> `DRY (Don't Repeat Yourself)`  [INFERRED]
  backend/controllers/StaffController.js → arquitectura.md
- `Three-Layer Architecture` --rationale_for--> `createClassroom`  [INFERRED]
  arquitectura.md → backend/controllers/ClassroomController.js
- `submitRegistration` --implements--> `Parent Portal Automation`  [INFERRED]
  backend/controllers/ParentPortalController.js → documentation/business_analysis.mmd
- `protect()` --calls--> `getConnection()`  [INFERRED]
  backend/middleware/auth.js → backend/db.js
- `checkUserPermission()` --calls--> `getConnection()`  [INFERRED]
  backend/middleware/auth.js → backend/db.js

## Communities (186 total, 60 thin omitted)

### Community 0 - "Frontend Service Workers (Workbox)"
Cohesion: 0.05
Nodes (30): addRoute(), cacheMatchIgnoreParams(), cacheWillUpdate(), canConstructResponseFromBodyStream(), copyResponse(), createHandlerBoundToURL(), Deferred, getOrCreateDefaultRouter() (+22 more)

### Community 1 - "Precache & Routing Strategy"
Cohesion: 0.08
Nodes (12): createCacheKey(), executeQuotaErrorCallbacks(), getFriendlyURL(), isArray(), isInstance(), PrecacheController, PrecacheStrategy, Strategy (+4 more)

### Community 2 - "Business Orchestration (Controllers)"
Cohesion: 0.06
Nodes (5): ClassroomController, EnrollmentController, GuardianController, StudentController, sanitizeObject()

### Community 3 - "Data Persistence & Entity Models"
Cohesion: 0.08
Nodes (31): Activity, ActivityRepository, AddressRepository, Attendance, AttendanceRepository, Calendar, CalendarRepository, Classroom (+23 more)

### Community 4 - "Authentication & Parent Portal"
Cohesion: 0.08
Nodes (4): ParentPortalController, checkUserPermission(), generateToken(), protect()

### Community 5 - "React UI & Routing"
Cohesion: 0.09
Nodes (13): require(), singleRequire(), MobileMenu(), ParentRegistrationWrapper(), ProtectedRoute(), SidebarMenu(), Dashboard(), ParentDashboard() (+5 more)

### Community 7 - "Student Data Management"
Cohesion: 0.18
Nodes (3): getConnection(), StudentRepository, fixDuplicateRoles()

### Community 11 - "Attendance & Staff Pages"
Cohesion: 0.2
Nodes (5): useIsMobile(), Attendance(), Classes(), Staff(), Students()

### Community 15 - "Domain Classes (Address, Student)"
Cohesion: 0.2
Nodes (4): Address, Classroom, EmergencyContact, Student

### Community 27 - "API Client Utilities"
Cohesion: 0.46
Nodes (7): buildHeaders(), del(), get(), getToken(), post(), put(), request()

### Community 35 - "Student List Components"
Cohesion: 0.47
Nodes (3): usePermissions(), DesktopStudents(), MobileStudents()

### Community 46 - "User Permissions Logic"
Cohesion: 0.83
Nodes (3): bulkCheckPermissions(), getUserPermissions(), hasPermission()

### Community 65 - "Community 65"
Cohesion: 0.67
Nodes (3): DocumentReview, DocumentReviewRepository, document_review

### Community 66 - "Community 66"
Cohesion: 0.67
Nodes (3): MeetingMinutes, MeetingMinutesRepository, meeting_minutes

## Knowledge Gaps
- **15 isolated node(s):** `DRY (Don't Repeat Yourself)`, `Three-Layer Architecture`, `Parent Portal Automation`, `createClassroom`, `updateStaff` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **60 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `getConnection()` connect `Student Data Management` to `Business Orchestration (Controllers)`, `Address Data Access`, `Authentication & Parent Portal`, `Staff Management Operations`, `Guardian Management Operations`, `Classroom Data Access`, `Calendar Data Access`, `Vaccination Data Access`, `Roles & Access Control`, `Attendance Data Access`, `Activity Data Access`, `Document Review Data Access`, `Meeting Minutes Data Access`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Why does `sanitizeObject()` connect `Business Orchestration (Controllers)` to `Authentication & Parent Portal`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Are the 110 inferred relationships involving `getConnection()` (e.g. with `protect()` and `checkUserPermission()`) actually correct?**
  _`getConnection()` has 110 INFERRED edges - model-reasoned connections that need verification._
- **Are the 17 inferred relationships involving `sanitizeObject()` (e.g. with `.createClassroom()` and `.updateClassroom()`) actually correct?**
  _`sanitizeObject()` has 17 INFERRED edges - model-reasoned connections that need verification._
- **What connects `DRY (Don't Repeat Yourself)`, `Three-Layer Architecture`, `Parent Portal Automation` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Frontend Service Workers (Workbox)` be split into smaller, more focused modules?**
  _Cohesion score 0.05 - nodes in this community are weakly interconnected._
- **Should `Precache & Routing Strategy` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._