# Bot for Syncing Event Information from FurryEventsChina to WikiFur Chinese

An automation tool for scraping event data from FurryEventsChina (furrycons.cn / FEC), converting it to MediaWiki text, and pushing it to the corresponding template (Template:Events) on WikiFur Chinese.

For change history, please see CHANGELOG.

## Features

- Fetch event data from FurryEventsChina and generate WikiText event list
- Support local preview (dry-run) and direct push to WikiFur (push)
- Can be combined with cron, systemd.timer, or Windows Task Scheduler for scheduled synchronization

## Dependencies and Requirements

- Node.js (LTS version recommended)
- npm
- FEC API Key (FEC_API_KEY)
- WikiFur login credentials (WIKIFUR_USERNAME / WIKIFUR_PASSWORD)

## Installation

1. Clone the repository and enter the project root directory:

    ```bash
    git clone <repo-url>
    cd wikifur-zh-events-update
    ```

2. Install dependencies:

    ```bash
    npm install
    ```

## Configuration (.env)

Create an `.env` file in the project root directory, example:

```env
# API key for FurryEventsChina (furrycons.cn)
FEC_API_KEY=your_fec_api_key_here

# WikiFur login credentials
WIKIFUR_USERNAME=your_wikifur_username
WIKIFUR_PASSWORD=your_wikifur_password
```

Notes:
- Replace example values with real credentials, do not add quotes around values.
- Never commit `.env` to version control (must be ignored in .gitignore).

## Usage

Common npm commands:

- npm run test-conn  # Test connectivity and API credentials with FEC
- npm run dry-run    # Generate WikiText and output to console (no push)
- npm run test-mw    # Test connectivity and login credentials with WikiFur
- npm run push       # Push generated WikiText to WikiFur

## Scheduled Running

The project can be added as a script to system scheduled tasks:

- cron (Linux) or systemd.timer: Execute npm run push in scheduled tasks
- Windows Task Scheduler: Create a scheduled task that runs npm run push with the project root as working directory

Ensure `.env` is available in the runtime environment, or configure credentials in system-level environment variables.

## Notes and Security

- All credentials are considered sensitive information, never push them to public repositories.
- Recommended to create a Wiki bot account with minimal permissions for running this tool.
- Use key management or CI/CD secrets storage in production environments for better security.

## Copyright Notice

© 2025 Xie Youtian. All rights reserved.

**Warning:** This computer program is protected by copyright law and international treaties. Unauthorized reproduction or distribution of this program, or any portion of it, may result in severe civil and criminal penalties, and will be prosecuted to the maximum extent possible under the law.

## Other

For more information or questions, please refer to other documentation in the project (such as CHANGELOG, source code