# A bot for syncing event information from FurryConsChina to the Chinese version of WikiFur

An automated tool for scraping event data from [FurryConsChina (furrycons.cn / FCC)](https://www.furrycons.cn/) and converting it into MediaWiki text, then pushing it to the corresponding template ([Template:Events](https://zh.wikifur.com/wiki/Template:Events)) on the Chinese version of WikiFur.

For change records, please see [CHANGELOG](CHANGELOG).

## Features

*   Fetch event data from FurryConsChina and generate a WikiText event list
*   Supports local preview (get-wt) and direct push to WikiFur (push)
*   Can be integrated with tools like cron, systemd.timer, or Windows Task Scheduler for scheduled synchronization

## Dependencies and Requirements

*   Node.js (LTS version recommended)
*   npm
*   FCC API key (FEC\_API\_KEY)
*   WikiFur login credentials (WIKIFUR\_USERNAME / WIKIFUR\_PASSWORD)

## Installation

1.  Clone the repository and navigate to the project root directory:
    
    ```bash
    git clone <repo-url>
    cd wikifur-zh-events-update
    ```
    
2.  Install dependencies:
    
    ```bash
    npm install
    ```
    

## Configuration (.env)

Create a `.env` file in the project root directory, example:

```env
# FurryConsChina (furrycons.cn) API keys
FEC_API_KEY=your_fec_api_key_here

# WikiFur login credentials
WIKIFUR_USERNAME=your_wikifur_username
WIKIFUR_PASSWORD=your_wikifur_password
```

Note:

*   Replace the example values with actual credentials, do not add quotes around the values.
*   Never commit `.env` to version control (must be ignored in .gitignore).

## Usage

`npm` command:

*   `npm run test-fcc` to test connectivity with FCC and API credentials
*   `npm run get-wt` generates WikiText and outputs to console (no push)
*   `npm run dry` tests connectivity with WikiFur and login credentials (only "`Error: In dry-run mode`" will be shown on success)
*   `npm run push` pushes generated WikiText to WikiFur (no output on success)

## Run on schedule

The project can be added to the system's scheduled tasks as a script:

*   cron or systemd.timer (Linux): Execute npm run push in the scheduled task
*   Windows Task Scheduler: Create a scheduled task with the project root as the working directory and execute npm run push

Ensure the `.env` file in the runtime environment is available, or configure the corresponding credentials in the system-level environment variables.

## Precautions and Safety

*   All credentials are considered sensitive information and should never be pushed to public repositories.
*   It is recommended to create a minimal-permission Wiki bot account for the user running this tool.
*   Use key management or CI/CD secret storage in production environments to enhance security.

## Copyright Notice

© 2025 Xie Youtian. All rights reserved.

**Warning:** This computer program is protected by copyright law and international treaties. Unauthorized reproduction or distribution of this program, or any portion of it, may result in severe civil and criminal penalties, and will be prosecuted to the maximum extent possible under the law.

## Other

For more information or questions, please refer to other documentation in the project (such as CHANGELOG, source code comments).