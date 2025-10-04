# Setup Instructions

This guide will help you set up the AInsight development environment.

## Prerequisites
- Node.js (version 18 or higher)
- npm or yarn
- Supabase account (for database and authentication)
- API keys for integrations:
  - OpenAI GPT-4o
  - ScrapingBee or Apify
  - NewsAPI or Google News
  - Twitter API
  - LinkedIn API
  - Slack API
  - Notion API
  - SendGrid or Resend for email

## Installation
1. Clone the repository (if applicable) or navigate to the project directory.
2. Install front-end dependencies:
   ```
   cd frontend
   npm install
   ```
3. Set up back-end (Supabase):
   - Create a new Supabase project.
   - Configure authentication, database tables, and storage.
   - Set up Edge Functions for background processing.

## Configuration
1. Create a `.env` file in the root directory with the following variables:
   ```
   SUPABASE_URL=your_supabase_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   OPENAI_API_KEY=your_openai_api_key
   SCRAPINGBEE_API_KEY=your_scrapingbee_key
   NEWSAPI_KEY=your_newsapi_key
   TWITTER_API_KEY=your_twitter_key
   LINKEDIN_API_KEY=your_linkedin_key
   SLACK_API_KEY=your_slack_key
   NOTION_API_KEY=your_notion_key
   SENDGRID_API_KEY=your_sendgrid_key
   ```
2. Configure Supabase:
   - Set up tables for competitors, insights, alerts, users, etc.
   - Enable real-time subscriptions.
   - Configure Edge Functions for scraping and scheduling.

## Running the Application
1. Start the front-end development server:
   ```
   cd frontend
   npm run dev
   ```
2. The app should be running at `http://localhost:3000`.

## Integrations Setup
- **Slack**: Follow OAuth flow in `/integrations` to connect your workspace.
- **Notion**: Authorize the app to access your Notion pages.
- **Email**: Configure SendGrid/Resend API keys for email delivery.

## Background Jobs
- Supabase Edge Functions handle continuous scraping and scheduling.
- Ensure functions are deployed and configured for rate-limiting and caching.

## Troubleshooting
- Check console logs for errors.
- Verify API keys and quotas.
- Ensure Supabase project is properly configured.

For more details, refer to the [Usage Guide](./usage.md).
