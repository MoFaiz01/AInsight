# AInsight

AInsight is an intelligent competitive intelligence platform that empowers startups and businesses to stay ahead of their competition through automated monitoring and AI-powered analysis. The platform continuously tracks competitor activities across multiple channels including websites, social media, news outlets, product pages, and press releases, transforming raw data into actionable business insights.

## Target Audience
Startup founders, product managers, marketing teams, and business strategists who need to monitor competitive landscapes efficiently.

## Key Problem Solved
Eliminates the manual, time-consuming process of competitive research by providing automated, comprehensive competitor monitoring with AI-generated insights delivered through preferred communication channels.

## Essential Core Features
- **Competitor Management System**: Add, remove, and organize competitors with company profiles and tracking preferences
- **Multi-Source Data Monitoring**: Automated scraping of competitor websites, social media, news articles, product pages, and press releases
- **AI-Powered Analysis Engine**: GPT-4o integration for analyzing competitor data and generating actionable insights
- **Smart Alert System**: Real-time notifications for significant competitor activities like product launches or pricing changes
- **Customizable Reporting**: Daily, weekly, or custom-scheduled competitive intelligence reports
- **Multi-Channel Delivery**: Integration with Slack, Notion, and Email for report distribution
- **Trend Analysis Dashboard**: Visual representations of competitor activities over time with charts and graphs
- **Search and Filter Capabilities**: Advanced filtering by competitor, activity type, date range, and impact level
- **Data Export Functionality**: Export reports and data in various formats (PDF, CSV, JSON)
- **User Management**: Role-based access control for team collaboration
- **Integration Management**: Configure and manage third-party integrations and API connections
- **Customizable Tracking Parameters**: Set specific keywords, topics, and monitoring frequencies per competitor

## Tech Stack
- **Front-End**: React, Tailwind CSS & Vite
- **Back-End**: Supabase (authentication, database, storage, real-time capabilities)
- **AI Integration**: OpenAI GPT-4o for competitive analysis, insight generation, and report summarization
- **APIs & Integrations**: Slack API for team notifications, Notion API for report publishing, Email service (SendGrid/Resend) for report delivery, Web scraping APIs (ScrapingBee, Apify), Social media APIs (Twitter, LinkedIn), News APIs (NewsAPI, Google News)
- **Real-time data processing with Supabase Edge Functions**

## Technical Requirements
- Scheduled background jobs for continuous monitoring
- Rate limiting and API quota management
- Data caching for performance optimization
- Webhook handling for real-time updates

## Design Preferences
- **Interface**: Clean, professional dashboard design with data-focused layouts emphasizing readability and quick insight consumption. Modern, minimalist aesthetic with clear information hierarchy and intuitive navigation.
- **Color Palette**: Primary: Deep Navy Blue (#1E3A8A) - trust and professionalism, Secondary: Light Gray (#F8FAFC) - clean backgrounds, Accent: Vibrant Orange (#F97316) - alerts and important actions
- **Typography**: Headings: Inter (modern, clean sans-serif), Body Text: System UI fonts for optimal readability across devices, Code/Data: JetBrains Mono for technical information

## All Screens/Pages
- **/dashboard** - Main Dashboard: UI Elements: Header with navigation, competitor overview cards, recent activity feed, quick stats widgets, trending insights panel, action buttons for adding competitors. Navigation: Entry point after login, links to all major sections. Components: Activity timeline, metric cards, chart components, notification bell
- **/login** - Authentication: UI Elements: Login form with email/password fields, social login options, forgot password link, sign-up redirect. Navigation: Entry point for unauthenticated users, redirects to dashboard on success. Components: Form validation, loading states, error messages
- **/signup** - User Registration: UI Elements: Registration form with required fields, terms acceptance checkbox, plan selection options. Navigation: Accessible from login page, redirects to onboarding after registration. Components: Multi-step form, password strength indicator, email verification
- **/competitors** - Competitor Management: UI Elements: Competitor list table, add competitor button, search/filter bar, competitor cards with status indicators, bulk action controls. Navigation: Accessible from main navigation, individual competitor detail pages. Components: Data table, modal dialogs, status badges, action dropdowns
- **/competitors/[id]** - Competitor Detail: UI Elements: Competitor profile header, activity timeline, insights panel, monitoring settings, historical data charts. Navigation: Accessed from competitor list, back navigation to competitors page. Components: Timeline component, chart widgets, settings panels, export buttons
- **/insights** - Intelligence Reports: UI Elements: Report list with filters, search functionality, report preview cards, date range selector, export options. Navigation: Main navigation access, individual report detail views. Components: Filter sidebar, pagination, report cards, preview modals
- **/insights/[id]** - Report Detail: UI Elements: Full report view with AI-generated insights, data visualizations, sharing options, related recommendations. Navigation: Accessed from insights list, breadcrumb navigation. Components: Report viewer, sharing modal, annotation tools, print/export options
- **/alerts** - Alert Management: UI Elements: Alert configuration panel, active alerts list, notification history, delivery preferences. Navigation: Accessible from main navigation and notification center. Components: Alert rule builder, toggle switches, notification cards
- **/integrations** - Third-party Connections: UI Elements: Integration cards for Slack/Notion/Email, connection status indicators, configuration forms, test connection buttons. Navigation: Accessible from settings or main navigation. Components: Integration tiles, OAuth flow, configuration forms, status indicators
- **/settings** - Account Settings: UI Elements: User profile form, subscription details, team management, notification preferences, API keys section. Navigation: Accessible from user menu in header. Components: Tabbed interface, form sections, team invite modal, billing information

## App Menu and Navigation Structure
- **Navigation System**: Horizontal navigation bar with sidebar for secondary navigation
- **Primary Navigation Bar (Top)**: Logo/Brand (left), Main menu items: Dashboard, Competitors, Insights, Alerts, User menu (right): Settings, Profile, Logout, Notification center icon
- **Secondary Navigation (Left Sidebar - contextual)**: Quick filters and search, Recent items, Favorite competitors, Integration shortcuts
- **Navigation Hierarchy**:
  - Dashboard (Home)
    - Competitors
      - All Competitors
      - Add New Competitor
      - Individual Competitor Pages
    - Insights
      - All Reports
      - Scheduled Reports
      - Individual Report Views
    - Alerts
      - Active Alerts
      - Alert History
      - Alert Configuration
    - Integrations
      - Slack Setup
      - Notion Setup
      - Email Configuration
    - Settings
      - Profile
      - Team Management
      - Billing
      - API Keys

## User Flow
- **Registration/Login**: User accesses the platform → Creates account or logs in → Email verification if new user
- **Onboarding (New Users)**: Welcome screen → Add first competitors (minimum 2-3) → Configure monitoring preferences → Set up preferred delivery method (Slack/Notion/Email) → Choose report frequency
- **Daily Usage**: User logs into dashboard → Reviews competitor activity feed → Clicks on interesting insights for detailed analysis → Navigates to specific competitor profiles for deeper investigation
- **Competitor Management**: User goes to Competitors section → Adds new competitor by entering company name/URL → System automatically discovers relevant data sources → User customizes tracking parameters and keywords
- **Report Access**: User receives automated report via chosen channel → Clicks through to platform for detailed view → Filters and searches historical reports → Exports relevant data for presentations
- **Alert Management**: User configures custom alerts for specific competitor activities → Receives real-time notifications → Reviews alert history and adjusts sensitivity settings
- **Team Collaboration**: Admin user invites team members → Sets role-based permissions → Team members access shared competitor insights → Collaborate on analysis and action items
- **Integration Setup**: User navigates to Integrations → Connects Slack workspace/Notion workspace → Tests delivery channels → Configures notification preferences
- **Ongoing Optimization**: User reviews insight quality → Adjusts monitoring parameters → Adds/removes competitors based on business needs → Upgrades plan as company grows

## Quick Start
1. Follow the [Setup Instructions](./docs/setup.md) to install dependencies and configure the environment.
2. Refer to the [Usage Guide](./docs/usage.md) for detailed user flows and features.

## Contributing
Contributions are welcome! Please read our contributing guidelines (to be added).

## License
This project is licensed under the MIT License.
#   A I n s i g h t  
 